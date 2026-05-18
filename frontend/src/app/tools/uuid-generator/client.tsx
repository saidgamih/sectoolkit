"use client";

import { useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";

function generateUUIDv4(): string {
  return crypto.randomUUID();
}

function generateUUIDv7(): string {
  const timestamp = Date.now();
  const timestampHex = timestamp.toString(16).padStart(12, "0");

  const randomBytes = new Uint8Array(10);
  crypto.getRandomValues(randomBytes);

  // Set version 7
  randomBytes[0] = (randomBytes[0] & 0x0f) | 0x70;
  // Set variant 10xx
  randomBytes[2] = (randomBytes[2] & 0x3f) | 0x80;

  const hex = Array.from(randomBytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return `${timestampHex.slice(0, 8)}-${timestampHex.slice(8, 12)}-${hex.slice(0, 4)}-${hex.slice(4, 8)}-${hex.slice(8, 20)}`;
}

type Version = "v4" | "v7";

export function UUIDGeneratorClient() {
  const [version, setVersion] = useState<Version>("v4");
  const [count, setCount] = useState(1);
  const [uuids, setUuids] = useState<string[]>(() => [generateUUIDv4()]);

  const generate = useCallback(() => {
    const fn = version === "v4" ? generateUUIDv4 : generateUUIDv7;
    setUuids(Array.from({ length: count }, () => fn()));
  }, [version, count]);

  const handleVersionChange = (v: Version) => {
    setVersion(v);
    const fn = v === "v4" ? generateUUIDv4 : generateUUIDv7;
    setUuids(Array.from({ length: count }, () => fn()));
  };

  const handleCountChange = (c: number) => {
    setCount(c);
    const fn = version === "v4" ? generateUUIDv4 : generateUUIDv7;
    setUuids(Array.from({ length: c }, () => fn()));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div>
              <Label>Version</Label>
              <div className="flex gap-2 mt-2">
                {(["v4", "v7"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => handleVersionChange(v)}
                    className={`px-4 py-1.5 text-sm rounded-md border transition-colors ${
                      version === v
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border hover:bg-accent"
                    }`}
                  >
                    UUID {v}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="count">Count</Label>
              <select
                id="count"
                value={count}
                onChange={(e) => handleCountChange(Number(e.target.value))}
                className="mt-2 block h-9 rounded-md border border-input bg-transparent px-3 text-sm"
              >
                {[1, 5, 10, 25, 50].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div className="ml-auto self-end">
              <Button onClick={generate} className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Generate
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <Label>Results ({uuids.length})</Label>
            <CopyButton text={uuids.join("\n")} />
          </div>
          <div className="bg-secondary rounded-md p-3 space-y-1 max-h-[400px] overflow-y-auto">
            {uuids.map((uuid, i) => (
              <div key={i} className="flex items-center justify-between group">
                <code className="text-sm font-mono">{uuid}</code>
                <CopyButton text={uuid} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
