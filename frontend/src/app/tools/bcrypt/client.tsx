"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";

export function BcryptClient() {
  const [password, setPassword] = useState("");
  const [rounds, setRounds] = useState(12);
  const [hashResult, setHashResult] = useState("");
  const [hashLoading, setHashLoading] = useState(false);

  const [verifyPassword, setVerifyPassword] = useState("");
  const [verifyHash, setVerifyHash] = useState("");
  const [verifyResult, setVerifyResult] = useState<boolean | null>(null);
  const [verifyLoading, setVerifyLoading] = useState(false);

  const handleHash = async () => {
    if (!password) return;
    setHashLoading(true);
    try {
      const res = await fetch("/api/bcrypt/hash", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, rounds }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setHashResult(data.hash);
    } catch {
      setHashResult("Error generating hash");
    } finally {
      setHashLoading(false);
    }
  };

  const handleVerify = async () => {
    if (!verifyPassword || !verifyHash) return;
    setVerifyLoading(true);
    try {
      const res = await fetch("/api/bcrypt/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: verifyPassword, hash: verifyHash }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setVerifyResult(data.match);
    } catch {
      setVerifyResult(null);
    } finally {
      setVerifyLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Generate Hash</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="hash-password">Password</Label>
            <Input
              id="hash-password"
              type="text"
              placeholder="Enter password to hash..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 font-mono"
              maxLength={72}
            />
          </div>

          <div>
            <Label htmlFor="rounds">Rounds: {rounds}</Label>
            <input
              id="rounds"
              type="range"
              min={4}
              max={16}
              value={rounds}
              onChange={(e) => setRounds(Number(e.target.value))}
              className="w-full mt-2"
            />
          </div>

          <Button onClick={handleHash} disabled={!password || hashLoading}>
            {hashLoading ? "Hashing..." : "Generate Hash"}
          </Button>

          {hashResult && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1">
                <Label>Result</Label>
                <CopyButton text={hashResult} />
              </div>
              <code className="block text-sm font-mono bg-secondary p-3 rounded-md break-all">
                {hashResult}
              </code>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Verify Password</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="verify-password">Password</Label>
            <Input
              id="verify-password"
              type="text"
              placeholder="Enter password..."
              value={verifyPassword}
              onChange={(e) => setVerifyPassword(e.target.value)}
              className="mt-2 font-mono"
              maxLength={72}
            />
          </div>

          <div>
            <Label htmlFor="verify-hash">Bcrypt Hash</Label>
            <Input
              id="verify-hash"
              type="text"
              placeholder="$2b$12$..."
              value={verifyHash}
              onChange={(e) => setVerifyHash(e.target.value)}
              className="mt-2 font-mono"
              maxLength={200}
            />
          </div>

          <Button onClick={handleVerify} disabled={!verifyPassword || !verifyHash || verifyLoading}>
            {verifyLoading ? "Verifying..." : "Verify"}
          </Button>

          {verifyResult !== null && (
            <div
              className={`mt-4 p-3 rounded-md text-sm font-medium ${
                verifyResult
                  ? "bg-green-500/10 text-green-500 border border-green-500/20"
                  : "bg-red-500/10 text-red-500 border border-red-500/20"
              }`}
            >
              {verifyResult ? "✓ Password matches the hash" : "✗ Password does not match the hash"}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
