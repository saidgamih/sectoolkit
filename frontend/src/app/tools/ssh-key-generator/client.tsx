"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CopyButton } from "@/components/ui/copy-button";
import { Key } from "lucide-react";

type KeySize = 2048 | 4096;

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  return btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(buffer))));
}

function arrayBufferToPem(buffer: ArrayBuffer, type: string): string {
  const base64 = arrayBufferToBase64(buffer);
  const lines = base64.match(/.{1,64}/g) || [];
  return `-----BEGIN ${type}-----\n${lines.join("\n")}\n-----END ${type}-----`;
}

// Encode an RSA public key in OpenSSH format (ssh-rsa)
function encodeOpenSSHPublicKey(jwk: JsonWebKey): string {
  function encodeLength(len: number): number[] {
    const bytes: number[] = [];
    bytes.push((len >> 24) & 0xff);
    bytes.push((len >> 16) & 0xff);
    bytes.push((len >> 8) & 0xff);
    bytes.push(len & 0xff);
    return bytes;
  }

  function encodeString(str: string): number[] {
    const bytes = new TextEncoder().encode(str);
    return [...encodeLength(bytes.length), ...Array.from(bytes)];
  }

  function encodeMPInt(b64url: string): number[] {
    let bytes = Array.from(
      Uint8Array.from(atob(b64url.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))
    );
    // Prepend 0x00 if high bit is set (to indicate positive number)
    if (bytes[0] & 0x80) bytes = [0, ...Array.from(bytes)];
    return [...encodeLength(bytes.length), ...Array.from(bytes)];
  }

  const keyType = "ssh-rsa";
  const encoded = [
    ...encodeString(keyType),
    ...encodeMPInt(jwk.e!),
    ...encodeMPInt(jwk.n!),
  ];

  return `ssh-rsa ${arrayBufferToBase64(new Uint8Array(encoded).buffer)}`;
}

async function generateSSHKeyPair(keySize: KeySize, comment: string): Promise<{
  publicKey: string;
  privateKey: string;
  openSSHPublic: string;
}> {
  const keyPair = await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: keySize,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["sign", "verify"]
  );

  const privateKeyBuffer = await crypto.subtle.exportKey("pkcs8", keyPair.privateKey);
  const publicKeyBuffer = await crypto.subtle.exportKey("spki", keyPair.publicKey);
  const jwk = await crypto.subtle.exportKey("jwk", keyPair.publicKey);

  const openSSHPublic = `${encodeOpenSSHPublicKey(jwk)}${comment ? ` ${comment}` : ""}`;

  return {
    publicKey: arrayBufferToPem(publicKeyBuffer, "PUBLIC KEY"),
    privateKey: arrayBufferToPem(privateKeyBuffer, "PRIVATE KEY"),
    openSSHPublic,
  };
}

export function SSHKeyGenClient() {
  const [keySize, setKeySize] = useState<KeySize>(4096);
  const [comment, setComment] = useState("user@host");
  const [publicKey, setPublicKey] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [openSSHPublic, setOpenSSHPublic] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const keys = await generateSSHKeyPair(keySize, comment);
      setPublicKey(keys.publicKey);
      setPrivateKey(keys.privateKey);
      setOpenSSHPublic(keys.openSSHPublic);
    } catch {
      setPublicKey("Error generating key pair");
      setPrivateKey("");
      setOpenSSHPublic("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex gap-4">
            <div>
              <Label>Key Size</Label>
              <div className="flex gap-2 mt-2">
                {([2048, 4096] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => setKeySize(size)}
                    className={`px-4 py-1.5 text-sm rounded-md border transition-colors ${
                      keySize === size
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border hover:bg-accent"
                    }`}
                  >
                    {size} bit
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <Label htmlFor="ssh-comment">Comment</Label>
              <Input
                id="ssh-comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="user@host"
                className="mt-2"
              />
            </div>
          </div>

          <Button onClick={handleGenerate} disabled={loading} className="gap-2">
            <Key className="w-4 h-4" />
            {loading ? "Generating..." : "Generate SSH Key Pair"}
          </Button>

          {loading && (
            <p className="text-xs text-muted-foreground">
              Generating {keySize}-bit RSA key pair...
            </p>
          )}
        </CardContent>
      </Card>

      {openSSHPublic && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Public Key (OpenSSH format)</Label>
                <CopyButton text={openSSHPublic} />
              </div>
              <Textarea
                value={openSSHPublic}
                readOnly
                className="min-h-[60px] font-mono text-xs bg-secondary"
              />
              <p className="text-xs text-muted-foreground mt-1">Add this to ~/.ssh/authorized_keys or GitHub/GitLab</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Private Key (PEM)</Label>
                <CopyButton text={privateKey} />
              </div>
              <Textarea
                value={privateKey}
                readOnly
                className="min-h-[200px] font-mono text-xs bg-secondary"
              />
              <p className="text-xs text-muted-foreground mt-1">Save as ~/.ssh/id_rsa (chmod 600)</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
