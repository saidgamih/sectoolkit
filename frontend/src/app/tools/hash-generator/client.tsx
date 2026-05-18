"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CopyButton } from "@/components/ui/copy-button";

const algorithms = ["md5", "sha1", "sha256", "sha512"] as const;

export function HashGeneratorClient() {
  const [text, setText] = useState("");
  const [algorithm, setAlgorithm] = useState<string>("sha256");
  const [hash, setHash] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!text) {
      setHash("");
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/hash/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, algorithm }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        setHash(data.hash);
      } catch {
        setHash("Error generating hash");
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [text, algorithm]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="input-text">Input Text</Label>
            <Textarea
              id="input-text"
              placeholder="Enter text to hash..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="mt-2 min-h-[100px] font-mono"
              maxLength={10000}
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
                  {alg.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {hash && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Label>Result ({algorithm.toUpperCase()})</Label>
              <CopyButton text={hash} />
            </div>
            <code className="block text-sm font-mono bg-secondary p-3 rounded-md break-all">
              {loading ? "Computing..." : hash}
            </code>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
