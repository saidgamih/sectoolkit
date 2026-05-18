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
  type SubjectField,
} from "@/lib/asn1";

interface CSRInfo {
  subject: SubjectField[];
  signatureAlgorithm: string;
  publicKeyAlgorithm: string;
  keyBits: number | null;
  extensions: { name: string; value: string }[];
}

function decodeCSR(pem: string): CSRInfo | string {
  const bytes = pemToBytes(pem);
  if (!bytes) return "Invalid PEM encoding";

  try {
    const nodes = parseASN1(bytes);
    if (nodes.length === 0 || !nodes[0].children) return "Invalid CSR structure";

    const csrSeq = nodes[0];
    const certReqInfo = csrSeq.children![0];
    if (!certReqInfo.children || certReqInfo.children.length < 3) return "Invalid CertificationRequestInfo";

    // Version is index 0, subject is index 1, subjectPKInfo is index 2
    const subjectNode = certReqInfo.children[1];
    const subject = parseSubject(subjectNode);

    const subjectPKInfo = certReqInfo.children[2];
    const publicKeyAlgorithm = subjectPKInfo.children ? parseAlgorithm(subjectPKInfo.children[0]) : "Unknown";
    const keyBits = getKeyBitLength(subjectPKInfo);

    // Signature algorithm is the second child of the outer sequence
    const sigAlgNode = csrSeq.children![1];
    const signatureAlgorithm = parseAlgorithm(sigAlgNode);

    // Extensions (attributes at index 3, context-specific tag 0)
    const extensions: { name: string; value: string }[] = [];
    if (certReqInfo.children.length > 3) {
      const attrs = certReqInfo.children[3];
      if (attrs.children) {
        for (const attr of attrs.children) {
          if (!attr.children || attr.children.length < 2) continue;
          const attrOid = decodeOID(attr.children[0].value);
          if (attrOid === "1.2.840.113549.1.9.14") {
            // extensionRequest
            const extSet = attr.children[1];
            const extSeq = extSet.children?.[0];
            if (extSeq?.children) {
              for (const ext of extSeq.children) {
                if (!ext.children || ext.children.length < 2) continue;
                const extOid = decodeOID(ext.children[0].value);
                const extName = oidToName(extOid);
                const extValueNode = ext.children[ext.children.length - 1];

                if (extOid === "2.5.29.17") {
                  const sans = parseSANs(extValueNode.value);
                  extensions.push({ name: extName, value: sans.join(", ") });
                } else {
                  extensions.push({ name: extName, value: extOid });
                }
              }
            }
          }
        }
      }
    }

    return { subject, signatureAlgorithm, publicKeyAlgorithm, keyBits, extensions };
  } catch {
    return "Failed to parse CSR structure";
  }
}

export function CSRDecoderClient() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<CSRInfo | string | null>(null);

  const handleDecode = () => {
    if (!input.trim()) return;
    setResult(decodeCSR(input));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="csr-input">PEM-encoded CSR</Label>
            <Textarea
              id="csr-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={"-----BEGIN CERTIFICATE REQUEST-----\n...\n-----END CERTIFICATE REQUEST-----"}
              className="mt-2 min-h-[150px] font-mono text-xs"
            />
          </div>

          <Button onClick={handleDecode} className="gap-2">
            <FileSearch className="w-4 h-4" />
            Decode CSR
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
                <div>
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

                <div className="border-t border-border pt-4">
                  <h3 className="font-semibold mb-2">Key Information</h3>
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    <span className="text-muted-foreground">Algorithm</span>
                    <span>{result.publicKeyAlgorithm}</span>
                    {result.keyBits && (
                      <>
                        <span className="text-muted-foreground">Key Size</span>
                        <span>{result.keyBits} bits</span>
                      </>
                    )}
                    <span className="text-muted-foreground">Signature</span>
                    <span>{result.signatureAlgorithm}</span>
                  </div>
                </div>

                {result.extensions.length > 0 && (
                  <div className="border-t border-border pt-4">
                    <h3 className="font-semibold mb-2">Extensions</h3>
                    <div className="space-y-1 text-sm">
                      {result.extensions.map((ext, i) => (
                        <div key={i}>
                          <span className="font-mono text-muted-foreground">{ext.name}:</span>{" "}
                          <span>{ext.value}</span>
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
