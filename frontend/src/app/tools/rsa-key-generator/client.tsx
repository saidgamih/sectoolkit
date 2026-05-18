"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CopyButton } from "@/components/ui/copy-button";
import { Key } from "lucide-react";

type KeySize = 2048 | 4096;

function arrayBufferToPem(buffer: ArrayBuffer, type: "PUBLIC" | "PRIVATE"): string {
  const base64 = btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(buffer))));
  const lines = base64.match(/.{1,64}/g) || [];
  return `-----BEGIN ${type} KEY-----\n${lines.join("\n")}\n-----END ${type} KEY-----`;
}

async function generateRSAKeyPair(keySize: KeySize): Promise<{ publicKey: string; privateKey: string }> {
  const keyPair = await crypto.subtle.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: keySize,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["encrypt", "decrypt"]
  );

  const publicKeyBuffer = await crypto.subtle.exportKey("spki", keyPair.publicKey);
  const privateKeyBuffer = await crypto.subtle.exportKey("pkcs8", keyPair.privateKey);

  return {
    publicKey: arrayBufferToPem(publicKeyBuffer, "PUBLIC"),
    privateKey: arrayBufferToPem(privateKeyBuffer, "PRIVATE"),
  };
}

export function RSAKeyGenClient() {
  const [keySize, setKeySize] = useState<KeySize>(2048);
  const [publicKey, setPublicKey] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const keys = await generateRSAKeyPair(keySize);
      setPublicKey(keys.publicKey);
      setPrivateKey(keys.privateKey);
    } catch {
      setPublicKey("Error generating key pair");
      setPrivateKey("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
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

          <Button onClick={handleGenerate} disabled={loading} className="gap-2">
            <Key className="w-4 h-4" />
            {loading ? "Generating..." : "Generate Key Pair"}
          </Button>

          {loading && (
            <p className="text-xs text-muted-foreground">
              Generating {keySize}-bit RSA key pair... This may take a moment.
            </p>
          )}
        </CardContent>
      </Card>

      {publicKey && (
        <Card>
          <CardContent className="p-6 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Public Key (SPKI PEM)</Label>
                <CopyButton text={publicKey} />
              </div>
              <Textarea
                value={publicKey}
                readOnly
                className="min-h-[120px] font-mono text-xs bg-secondary"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Private Key (PKCS#8 PEM)</Label>
                <CopyButton text={privateKey} />
              </div>
              <Textarea
                value={privateKey}
                readOnly
                className="min-h-[200px] font-mono text-xs bg-secondary"
              />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
