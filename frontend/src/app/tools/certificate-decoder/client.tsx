"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileSearch } from "lucide-react";
import {
  parseASN1,
  pemToBytes,
  parseSubject,
  parseAlgorithm,
  getKeyBitLength,
  decodeOID,
  oidToName,
  parseSANs,
  parseKeyUsage,
  parseExtKeyUsage,
  bytesToHex,
  type SubjectField,
} from "@/lib/asn1";

interface CertInfo {
  version: number;
  serialNumber: string;
  signatureAlgorithm: string;
  issuer: SubjectField[];
  subject: SubjectField[];
  notBefore: string;
  notAfter: string;
  publicKeyAlgorithm: string;
  keyBits: number | null;
  extensions: { name: string; value: string; critical?: boolean }[];
}

function decodeUTCTime(bytes: Uint8Array): string {
  const s = new TextDecoder().decode(bytes);
  // Format: YYMMDDHHMMSSZ
  const year = parseInt(s.substring(0, 2));
  const fullYear = year >= 50 ? 1900 + year : 2000 + year;
  const month = s.substring(2, 4);
  const day = s.substring(4, 6);
  const hour = s.substring(6, 8);
  const min = s.substring(8, 10);
  const sec = s.substring(10, 12);
  return `${fullYear}-${month}-${day} ${hour}:${min}:${sec} UTC`;
}

function decodeGeneralizedTime(bytes: Uint8Array): string {
  const s = new TextDecoder().decode(bytes);
  // Format: YYYYMMDDHHMMSSZ
  const year = s.substring(0, 4);
  const month = s.substring(4, 6);
  const day = s.substring(6, 8);
  const hour = s.substring(8, 10);
  const min = s.substring(10, 12);
  const sec = s.substring(12, 14);
  return `${year}-${month}-${day} ${hour}:${min}:${sec} UTC`;
}

function decodeTime(node: { tag: number; value: Uint8Array }): string {
  if (node.tag === 23) return decodeUTCTime(node.value); // UTCTime
  if (node.tag === 24) return decodeGeneralizedTime(node.value); // GeneralizedTime
  return "Unknown";
}

function decodeCert(pem: string): CertInfo | string {
  const bytes = pemToBytes(pem);
  if (!bytes) return "Invalid PEM encoding";

  try {
    const nodes = parseASN1(bytes);
    if (nodes.length === 0 || !nodes[0].children) return "Invalid certificate structure";

    const certSeq = nodes[0];
    const tbsCert = certSeq.children![0];
    if (!tbsCert.children || tbsCert.children.length < 7) return "Invalid TBSCertificate";

    let idx = 0;

    // Version (explicit tag [0])
    let version = 1;
    if (tbsCert.children[0].tagClass === 2 && tbsCert.children[0].tag === 0) {
      const versionNode = tbsCert.children[0].children?.[0];
      if (versionNode) version = versionNode.value[0] + 1;
      idx = 1;
    }

    // Serial Number
    const serialNode = tbsCert.children[idx];
    const serialNumber = bytesToHex(serialNode.value);
    idx++;

    // Signature Algorithm (inside TBS)
    idx++; // skip, we use the outer one

    // Issuer
    const issuerNode = tbsCert.children[idx];
    const issuer = parseSubject(issuerNode);
    idx++;

    // Validity
    const validityNode = tbsCert.children[idx];
    let notBefore = "Unknown";
    let notAfter = "Unknown";
    if (validityNode.children && validityNode.children.length >= 2) {
      notBefore = decodeTime(validityNode.children[0]);
      notAfter = decodeTime(validityNode.children[1]);
    }
    idx++;

    // Subject
    const subjectNode = tbsCert.children[idx];
    const subject = parseSubject(subjectNode);
    idx++;

    // SubjectPublicKeyInfo
    const subjectPKInfo = tbsCert.children[idx];
    const publicKeyAlgorithm = subjectPKInfo.children ? parseAlgorithm(subjectPKInfo.children[0]) : "Unknown";
    const keyBits = getKeyBitLength(subjectPKInfo);
    idx++;

    // Extensions (explicit tag [3])
    const extensions: { name: string; value: string; critical?: boolean }[] = [];
    for (let i = idx; i < tbsCert.children.length; i++) {
      const child = tbsCert.children[i];
      if (child.tagClass === 2 && child.tag === 3) {
        const extSeq = child.children?.[0];
        if (extSeq?.children) {
          for (const ext of extSeq.children) {
            if (!ext.children || ext.children.length < 2) continue;
            const extOid = decodeOID(ext.children[0].value);
            const extName = oidToName(extOid);

            let critical = false;
            let valueIdx = 1;
            if (ext.children.length === 3) {
              critical = ext.children[1].value[0] === 0xff;
              valueIdx = 2;
            }

            const extValueNode = ext.children[valueIdx];
            let displayValue = extOid;

            if (extOid === "2.5.29.17") {
              displayValue = parseSANs(extValueNode.value).join(", ");
            } else if (extOid === "2.5.29.15") {
              displayValue = parseKeyUsage(extValueNode.value).join(", ");
            } else if (extOid === "2.5.29.37") {
              displayValue = parseExtKeyUsage(extValueNode.value).join(", ");
            } else if (extOid === "2.5.29.19") {
              const bcNodes = parseASN1(extValueNode.value);
              if (bcNodes.length > 0 && bcNodes[0].children) {
                const isCA = bcNodes[0].children.length > 0 && bcNodes[0].children[0].value[0] === 0xff;
                displayValue = isCA ? "CA: TRUE" : "CA: FALSE";
              } else {
                displayValue = "CA: FALSE";
              }
            }

            extensions.push({ name: extName, value: displayValue, critical });
          }
        }
      }
    }

    // Signature algorithm (outer)
    const sigAlgNode = certSeq.children![1];
    const signatureAlgorithm = parseAlgorithm(sigAlgNode);

    return {
      version,
      serialNumber,
      signatureAlgorithm,
      issuer,
      subject,
      notBefore,
      notAfter,
      publicKeyAlgorithm,
      keyBits,
      extensions,
    };
  } catch {
    return "Failed to parse certificate structure";
  }
}

export function CertDecoderClient() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<CertInfo | string | null>(null);

  const handleDecode = () => {
    if (!input.trim()) return;
    setResult(decodeCert(input));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="cert-input">PEM-encoded Certificate</Label>
            <Textarea
              id="cert-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={"-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----"}
              className="mt-2 min-h-[150px] font-mono text-xs"
            />
          </div>

          <Button onClick={handleDecode} className="gap-2">
            <FileSearch className="w-4 h-4" />
            Decode Certificate
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardContent className="p-6">
            {typeof result === "string" ? (
              <p className="text-destructive">{result}</p>
            ) : (
              <div className="space-y-4">
                {/* Basic Info */}
                <div>
                  <h3 className="font-semibold mb-2">Certificate Details</h3>
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    <span className="text-muted-foreground">Version</span>
                    <span>v{result.version}</span>
                    <span className="text-muted-foreground">Serial Number</span>
                    <span className="font-mono text-xs break-all">{result.serialNumber}</span>
                    <span className="text-muted-foreground">Signature Alg</span>
                    <span>{result.signatureAlgorithm}</span>
                  </div>
                </div>

                {/* Issuer */}
                <div className="border-t border-border pt-4">
                  <h3 className="font-semibold mb-2">Issuer</h3>
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    {result.issuer.map((f, i) => (
                      <div key={i} className="contents">
                        <span className="text-muted-foreground font-mono">{f.name}</span>
                        <span>{f.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subject */}
                <div className="border-t border-border pt-4">
                  <h3 className="font-semibold mb-2">Subject</h3>
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    {result.subject.map((f, i) => (
                      <div key={i} className="contents">
                        <span className="text-muted-foreground font-mono">{f.name}</span>
                        <span>{f.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Validity */}
                <div className="border-t border-border pt-4">
                  <h3 className="font-semibold mb-2">Validity</h3>
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    <span className="text-muted-foreground">Not Before</span>
                    <span>{result.notBefore}</span>
                    <span className="text-muted-foreground">Not After</span>
                    <span>{result.notAfter}</span>
                  </div>
                </div>

                {/* Key Info */}
                <div className="border-t border-border pt-4">
                  <h3 className="font-semibold mb-2">Public Key</h3>
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    <span className="text-muted-foreground">Algorithm</span>
                    <span>{result.publicKeyAlgorithm}</span>
                    {result.keyBits && (
                      <>
                        <span className="text-muted-foreground">Key Size</span>
                        <span>{result.keyBits} bits</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Extensions */}
                {result.extensions.length > 0 && (
                  <div className="border-t border-border pt-4">
                    <h3 className="font-semibold mb-2">Extensions</h3>
                    <div className="space-y-2 text-sm">
                      {result.extensions.map((ext, i) => (
                        <div key={i} className="flex flex-wrap gap-1">
                          <span className="font-mono text-muted-foreground">{ext.name}</span>
                          {ext.critical && (
                            <span className="text-xs bg-destructive/10 text-destructive px-1 rounded">critical</span>
                          )}
                          <span className="break-all">{ext.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
