"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";

interface JWTResult {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  expired: boolean;
  warnings: string[];
}

export function JWTDecoderClient() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState<JWTResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDecode = async () => {
    if (!token.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/jwt/decode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: token.trim() }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to decode token");
    } finally {
      setLoading(false);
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
              onChange={(e) => setToken(e.target.value)}
              className="mt-2 min-h-[100px] font-mono text-xs"
              maxLength={10000}
            />
          </div>
          <Button onClick={handleDecode} disabled={!token.trim() || loading}>
            {loading ? "Decoding..." : "Decode Token"}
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
