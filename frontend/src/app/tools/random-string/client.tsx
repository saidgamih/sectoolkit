"use client";

import { useState, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";

const PRESETS = {
  hex: "0123456789abcdef",
  alphanumeric: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  alpha_lower: "abcdefghijklmnopqrstuvwxyz",
  numeric: "0123456789",
  url_safe: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_",
} as const;

type Preset = keyof typeof PRESETS;

function generateRandom(charset: string, length: number): string {
  const array = new Uint32Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, (n) => charset[n % charset.length]).join("");
}

export function RandomStringClient() {
  const [preset, setPreset] = useState<Preset>("hex");
  const [length, setLength] = useState(32);
  const [count, setCount] = useState(1);
  const [results, setResults] = useState<string[]>(() => [
    generateRandom(PRESETS.hex, 32),
  ]);

  const generate = useCallback(() => {
    const charset = PRESETS[preset];
    setResults(Array.from({ length: count }, () => generateRandom(charset, length)));
  }, [preset, length, count]);

  const handlePresetChange = (p: Preset) => {
    setPreset(p);
    setResults(Array.from({ length: count }, () => generateRandom(PRESETS[p], length)));
  };

  const handleLengthChange = (l: number) => {
    const clamped = Math.min(Math.max(l, 1), 512);
    setLength(clamped);
    setResults(Array.from({ length: count }, () => generateRandom(PRESETS[preset], clamped)));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label>Character Set</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {(Object.keys(PRESETS) as Preset[]).map((p) => (
                <button
                  key={p}
                  onClick={() => handlePresetChange(p)}
                  className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                    preset === p
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:bg-accent"
                  }`}
                >
                  {p.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="str-length">Length</Label>
              <Input
                id="str-length"
                type="number"
                min={1}
                max={512}
                value={length}
                onChange={(e) => handleLengthChange(Number(e.target.value))}
                className="mt-2 font-mono"
              />
            </div>
            <div>
              <Label htmlFor="str-count">Count</Label>
              <select
                id="str-count"
                value={count}
                onChange={(e) => {
                  const c = Number(e.target.value);
                  setCount(c);
                  setResults(Array.from({ length: c }, () => generateRandom(PRESETS[preset], length)));
                }}
                className="mt-2 block h-9 rounded-md border border-input bg-transparent px-3 text-sm"
              >
                {[1, 5, 10, 25].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div className="self-end">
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
            <Label>Results</Label>
            <CopyButton text={results.join("\n")} />
          </div>
          <div className="bg-secondary rounded-md p-3 space-y-1 max-h-[400px] overflow-y-auto">
            {results.map((str, i) => (
              <div key={i} className="flex items-center justify-between group">
                <code className="text-sm font-mono break-all">{str}</code>
                <CopyButton text={str} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
