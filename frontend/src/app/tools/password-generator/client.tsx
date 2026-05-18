"use client";

import { useState, useEffect, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";

const WORDLIST = [
  "correct", "horse", "battery", "staple", "cloud", "dragon", "monkey",
  "thunder", "castle", "river", "forest", "planet", "shadow", "crystal",
  "garden", "winter", "summit", "bridge", "falcon", "ocean", "silver",
  "marble", "copper", "velvet", "anchor", "breeze", "canyon", "diamond",
  "ember", "frost", "glacier", "harbor", "island", "jungle", "knight",
  "lantern", "meadow", "nebula", "oracle", "phoenix", "quartz", "raven",
  "sapphire", "temple", "umbra", "vortex", "whisper", "zenith", "aurora",
  "beacon", "cipher", "dagger", "eclipse", "flame", "granite", "horizon",
  "ivory", "jasper", "karma", "lotus", "mirror", "nexus", "obsidian",
  "prism", "quantum", "riddle", "storm", "titan", "unity", "voyage",
  "warden", "xenon", "yonder", "zephyr", "amber", "blaze", "comet",
  "drift", "echo", "forge", "glyph", "helix", "ignite", "jade",
];

const CHARS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{}|;:,.<>?",
};

function secureRandom(max: number): number {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

function generatePassword(
  length: number,
  uppercase: boolean,
  lowercase: boolean,
  numbers: boolean,
  symbols: boolean
): string {
  let charset = "";
  if (uppercase) charset += CHARS.uppercase;
  if (lowercase) charset += CHARS.lowercase;
  if (numbers) charset += CHARS.numbers;
  if (symbols) charset += CHARS.symbols;
  if (!charset) charset = CHARS.lowercase;

  return Array.from({ length }, () => charset[secureRandom(charset.length)]).join("");
}

function generatePassphrase(wordCount: number): string {
  return Array.from({ length: wordCount }, () => WORDLIST[secureRandom(WORDLIST.length)]).join("-");
}

function calculateEntropy(length: number, charsetSize: number): number {
  if (charsetSize === 0) return 0;
  return Math.round(length * Math.log2(charsetSize) * 100) / 100;
}

function assessStrength(entropy: number): string {
  if (entropy < 28) return "very_weak";
  if (entropy < 36) return "weak";
  if (entropy < 60) return "moderate";
  if (entropy < 80) return "strong";
  return "very_strong";
}

interface PasswordResult {
  password: string;
  strength: string;
  entropy: number;
}

const strengthColors: Record<string, string> = {
  very_weak: "bg-red-500",
  weak: "bg-orange-500",
  moderate: "bg-yellow-500",
  strong: "bg-green-500",
  very_strong: "bg-emerald-500",
};

const strengthLabels: Record<string, string> = {
  very_weak: "Very Weak",
  weak: "Weak",
  moderate: "Moderate",
  strong: "Strong",
  very_strong: "Very Strong",
};

export function PasswordGeneratorClient() {
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [passphrase, setPassphrase] = useState(false);
  const [wordCount, setWordCount] = useState(4);
  const [result, setResult] = useState<PasswordResult | null>(null);

  const generate = useCallback(() => {
    if (passphrase) {
      const pw = generatePassphrase(wordCount);
      const entropy = Math.round(wordCount * Math.log2(WORDLIST.length) * 100) / 100;
      setResult({ password: pw, strength: assessStrength(entropy), entropy });
    } else {
      let charsetSize = 0;
      if (uppercase) charsetSize += 26;
      if (lowercase) charsetSize += 26;
      if (numbers) charsetSize += 10;
      if (symbols) charsetSize += 27;
      if (charsetSize === 0) charsetSize = 26;

      const pw = generatePassword(length, uppercase, lowercase, numbers, symbols);
      const entropy = calculateEntropy(length, charsetSize);
      setResult({ password: pw, strength: assessStrength(entropy), entropy });
    }
  }, [length, uppercase, lowercase, numbers, symbols, passphrase, wordCount]);

  useEffect(() => {
    generate();
  }, [generate]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <code className="flex-1 text-lg font-mono bg-secondary p-3 rounded-md break-all min-h-[48px] flex items-center">
              {result?.password || "Generating..."}
            </code>
            {result && <CopyButton text={result.password} />}
            <Button variant="ghost" size="icon" onClick={generate}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>

          {result && (
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${strengthColors[result.strength] || "bg-gray-500"}`}
                  style={{ width: `${Math.min((result.entropy / 100) * 100, 100)}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground">
                {strengthLabels[result.strength] || result.strength} ({result.entropy} bits)
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="passphrase-mode">Passphrase Mode</Label>
            <Switch
              id="passphrase-mode"
              checked={passphrase}
              onCheckedChange={setPassphrase}
            />
          </div>

          {passphrase ? (
            <div>
              <Label htmlFor="word-count">Words: {wordCount}</Label>
              <input
                id="word-count"
                type="range"
                min={3}
                max={10}
                value={wordCount}
                onChange={(e) => setWordCount(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          ) : (
            <>
              <div>
                <Label htmlFor="length">Length: {length}</Label>
                <input
                  id="length"
                  type="range"
                  min={4}
                  max={128}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full mt-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="uppercase">Uppercase (A-Z)</Label>
                  <Switch id="uppercase" checked={uppercase} onCheckedChange={setUppercase} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="lowercase">Lowercase (a-z)</Label>
                  <Switch id="lowercase" checked={lowercase} onCheckedChange={setLowercase} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="numbers">Numbers (0-9)</Label>
                  <Switch id="numbers" checked={numbers} onCheckedChange={setNumbers} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="symbols">Symbols (!@#$...)</Label>
                  <Switch id="symbols" checked={symbols} onCheckedChange={setSymbols} />
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
