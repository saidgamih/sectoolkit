"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CopyButton } from "@/components/ui/copy-button";

const algorithms = ["SHA-256", "SHA-384", "SHA-512"] as const;
type Algorithm = (typeof algorithms)[number];

async function computeHMAC(message: string, secret: string, algorithm: Algorithm): Promise<string> {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(secret);
  const msgData = encoder.encode(message);

  const key = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "HMAC", hash: algorithm },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign("HMAC", key, msgData);
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function HMACClient() {
  const [message, setMessage] = useState("");
  const [secret, setSecret] = useState("");
  const [algorithm, setAlgorithm] = useState<Algorithm>("SHA-256");
  const [result, setResult] = useState("");

  useEffect(() => {
    if (!message || !secret) {
      setResult("");
      return;
    }

    let cancelled = false;
    computeHMAC(message, secret, algorithm).then((hmac) => {
      if (!cancelled) setResult(hmac);
    });

    return () => { cancelled = true; };
  }, [message, secret, algorithm]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="hmac-message">Message</Label>
            <Textarea
              id="hmac-message"
              placeholder="Enter the message or payload to sign..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 min-h-[80px] font-mono"
            />
          </div>

          <div>
            <Label htmlFor="hmac-secret">Secret Key</Label>
            <Input
              id="hmac-secret"
              type="text"
              placeholder="Enter your secret key..."
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              className="mt-2 font-mono"
            />
          </div>

          <div>
            <Label>Algorithm</Label>
            <div className="flex gap-2 mt-2">
              {algorithms.map((alg) => (
                <button
                  key={alg}
                  onClick={() => setAlgorithm(alg)}
                  className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                    algorithm === alg
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:bg-accent"
                  }`}
                >
                  {alg}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Label>HMAC Signature</Label>
              <CopyButton text={result} />
            </div>
            <code className="block text-sm font-mono bg-secondary p-3 rounded-md break-all">
              {result}
            </code>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
