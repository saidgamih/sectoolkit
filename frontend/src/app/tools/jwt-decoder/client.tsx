"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";

const WEAK_ALGORITHMS = new Set(["none", "hs256"]);

interface JWTResult {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  expired: boolean;
  warnings: string[];
}

function decodeBase64Url(str: string): string {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const padding = 4 - (base64.length % 4);
  if (padding !== 4) base64 += "=".repeat(padding);
  return atob(base64);
}

function decodeJWT(token: string): JWTResult {
  const parts = token.trim().split(".");
  if (parts.length !== 3) {
    throw new Error("Invalid JWT format: must have 3 parts separated by dots");
  }

  const header = JSON.parse(decodeBase64Url(parts[0]));
  const payload = JSON.parse(decodeBase64Url(parts[1]));
  const warnings: string[] = [];

  // Check expiration
  let expired = false;
  const exp = payload.exp;
  if (exp !== undefined) {
    expired = Number(exp) < Date.now() / 1000;
    if (expired) warnings.push("Token is expired");
  }

  // Check algorithm
  const alg = String(header.alg || "").toLowerCase();
  if (WEAK_ALGORITHMS.has(alg)) {
    warnings.push(`Weak algorithm detected: ${header.alg}`);
  }

  return { header, payload, expired, warnings };
}

export function JWTDecoderClient() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState<JWTResult | null>(null);
  const [error, setError] = useState("");

  const handleDecode = () => {
    if (!token.trim()) return;
    setError("");
    setResult(null);

    try {
      const decoded = decodeJWT(token);
      setResult(decoded);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to decode token");
    }
  };

  const handleInputChange = (value: string) => {
    setToken(value);
    setError("");
    setResult(null);
    // Auto-decode on paste
    if (value.trim() && value.trim().split(".").length === 3) {
      try {
        setResult(decodeJWT(value));
      } catch {
        // Wait for manual decode
      }
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="jwt-input">JWT Token</Label>
            <Textarea
              id="jwt-input"
              placeholder="Paste your JWT token here (eyJhbG...)"
              value={token}
              onChange={(e) => handleInputChange(e.target.value)}
              className="mt-2 min-h-[100px] font-mono text-xs"
            />
          </div>
          <Button onClick={handleDecode} disabled={!token.trim()}>
            Decode Token
          </Button>
        </CardContent>
      </Card>

      {error && (
        <div className="p-4 rounded-md bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
          {error}
        </div>
      )}

      {result && (
        <>
          {result.warnings.length > 0 && (
            <div className="p-4 rounded-md bg-yellow-500/10 border border-yellow-500/20 space-y-1">
              {result.warnings.map((warning, i) => (
                <div key={i} className="flex items-center gap-2 text-yellow-500 text-sm">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{warning}</span>
                </div>
              ))}
            </div>
          )}

          {result.expired && (
            <div className="p-4 rounded-md bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>This token is expired</span>
            </div>
          )}

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Header</CardTitle>
                <CopyButton text={JSON.stringify(result.header, null, 2)} />
              </div>
            </CardHeader>
            <CardContent>
              <pre className="text-xs font-mono bg-secondary p-3 rounded-md overflow-x-auto">
                {JSON.stringify(result.header, null, 2)}
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Payload</CardTitle>
                <CopyButton text={JSON.stringify(result.payload, null, 2)} />
              </div>
            </CardHeader>
            <CardContent>
              <pre className="text-xs font-mono bg-secondary p-3 rounded-md overflow-x-auto">
                {JSON.stringify(result.payload, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
