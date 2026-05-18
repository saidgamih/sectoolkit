"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HashMatch {
  type: string;
  confidence: "High" | "Medium" | "Low";
  description: string;
}

function identifyHash(input: string): HashMatch[] {
  const hash = input.trim();
  if (!hash) return [];

  const matches: HashMatch[] = [];

  // Prefix-based detection (highest confidence)
  if (/^\$2[aby]\$\d{2}\$.{53}$/.test(hash)) {
    matches.push({ type: "bcrypt", confidence: "High", description: "Blowfish-based password hash (60 chars, $2a$/$2b$/$2y$ prefix)" });
    return matches;
  }

  if (/^\$argon2(id?|d)\$/.test(hash)) {
    matches.push({ type: "Argon2", confidence: "High", description: "Memory-hard password hash (Argon2i/Argon2id/Argon2d)" });
    return matches;
  }

  if (/^\$scrypt\$/.test(hash)) {
    matches.push({ type: "scrypt", confidence: "High", description: "Memory-hard key derivation function" });
    return matches;
  }

  if (/^\$5\$/.test(hash)) {
    matches.push({ type: "SHA-256 Crypt", confidence: "High", description: "Unix SHA-256 password hash ($5$ prefix)" });
    return matches;
  }

  if (/^\$6\$/.test(hash)) {
    matches.push({ type: "SHA-512 Crypt", confidence: "High", description: "Unix SHA-512 password hash ($6$ prefix)" });
    return matches;
  }

  if (/^\$1\$/.test(hash)) {
    matches.push({ type: "MD5 Crypt", confidence: "High", description: "Unix MD5 password hash ($1$ prefix)" });
    return matches;
  }

  if (/^\$apr1\$/.test(hash)) {
    matches.push({ type: "Apache APR1", confidence: "High", description: "Apache MD5 password hash ($apr1$ prefix)" });
    return matches;
  }

  if (/^\{SHA\}/.test(hash)) {
    matches.push({ type: "LDAP SHA", confidence: "High", description: "LDAP SHA password hash ({SHA} prefix)" });
    return matches;
  }

  if (/^\{SSHA\}/.test(hash)) {
    matches.push({ type: "LDAP SSHA", confidence: "High", description: "LDAP Salted SHA password hash ({SSHA} prefix)" });
    return matches;
  }

  // MySQL 4.1+ (starts with *)
  if (/^\*[A-Fa-f0-9]{40}$/.test(hash)) {
    matches.push({ type: "MySQL 4.1+", confidence: "High", description: "MySQL password hash (SHA1(SHA1(password)), * prefix)" });
    return matches;
  }

  // Hex-based detection by length
  const isHex = /^[A-Fa-f0-9]+$/.test(hash);
  const isBase64Like = /^[A-Za-z0-9+/=]+$/.test(hash);

  if (isHex) {
    const len = hash.length;

    if (len === 8) {
      matches.push({ type: "CRC32", confidence: "Medium", description: "Cyclic Redundancy Check (8 hex chars)" });
      matches.push({ type: "Adler-32", confidence: "Low", description: "Adler-32 checksum (8 hex chars)" });
    }

    if (len === 32) {
      matches.push({ type: "MD5", confidence: "High", description: "Message Digest 5 (128-bit, 32 hex chars)" });
      matches.push({ type: "NTLM", confidence: "Medium", description: "Windows NTLM hash (MD4-based, 32 hex chars)" });
      matches.push({ type: "MD4", confidence: "Low", description: "Message Digest 4 (128-bit, 32 hex chars)" });
    }

    if (len === 40) {
      matches.push({ type: "SHA-1", confidence: "High", description: "Secure Hash Algorithm 1 (160-bit, 40 hex chars)" });
      matches.push({ type: "RIPEMD-160", confidence: "Low", description: "RIPEMD-160 (160-bit, 40 hex chars)" });
    }

    if (len === 56) {
      matches.push({ type: "SHA-224", confidence: "High", description: "SHA-2 variant (224-bit, 56 hex chars)" });
    }

    if (len === 64) {
      matches.push({ type: "SHA-256", confidence: "High", description: "SHA-2 (256-bit, 64 hex chars)" });
      matches.push({ type: "SHA3-256", confidence: "Medium", description: "SHA-3 (256-bit, 64 hex chars)" });
      matches.push({ type: "BLAKE2s", confidence: "Low", description: "BLAKE2s-256 (64 hex chars)" });
    }

    if (len === 96) {
      matches.push({ type: "SHA-384", confidence: "High", description: "SHA-2 (384-bit, 96 hex chars)" });
      matches.push({ type: "SHA3-384", confidence: "Medium", description: "SHA-3 (384-bit, 96 hex chars)" });
    }

    if (len === 128) {
      matches.push({ type: "SHA-512", confidence: "High", description: "SHA-2 (512-bit, 128 hex chars)" });
      matches.push({ type: "SHA3-512", confidence: "Medium", description: "SHA-3 (512-bit, 128 hex chars)" });
      matches.push({ type: "BLAKE2b", confidence: "Low", description: "BLAKE2b-512 (128 hex chars)" });
      matches.push({ type: "Whirlpool", confidence: "Low", description: "Whirlpool hash (512-bit, 128 hex chars)" });
    }
  }

  // Base64-encoded hashes
  if (!isHex && isBase64Like) {
    const len = hash.replace(/=+$/, "").length;
    if (len === 24) {
      matches.push({ type: "MD5 (Base64)", confidence: "Medium", description: "MD5 hash in Base64 encoding (24 chars)" });
    }
    if (len === 28) {
      matches.push({ type: "SHA-1 (Base64)", confidence: "Medium", description: "SHA-1 hash in Base64 encoding (28 chars)" });
    }
    if (len === 44) {
      matches.push({ type: "SHA-256 (Base64)", confidence: "Medium", description: "SHA-256 hash in Base64 encoding (44 chars)" });
    }
  }

  if (matches.length === 0) {
    matches.push({ type: "Unknown", confidence: "Low", description: `Unrecognized hash format (${hash.length} chars)` });
  }

  return matches;
}

const confidenceColors: Record<string, string> = {
  High: "bg-green-500/10 text-green-500 border-green-500/30",
  Medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/30",
  Low: "bg-red-500/10 text-red-500 border-red-500/30",
};

export function HashIdentifierClient() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<HashMatch[]>([]);

  const handleIdentify = () => {
    setResults(identifyHash(input));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="hash-input">Hash to Identify</Label>
            <Textarea
              id="hash-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste a hash here (e.g. 5d41402abc4b2a76b9719d911017c592)"
              className="mt-2 min-h-[80px] font-mono text-sm"
            />
          </div>
          <Button onClick={handleIdentify} className="gap-2">
            <Search className="w-4 h-4" />
            Identify Hash
          </Button>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-3">Possible Hash Types</h3>
            <div className="space-y-3">
              {results.map((match, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
                  <span
                    className={`text-xs px-2 py-0.5 rounded border shrink-0 ${confidenceColors[match.confidence]}`}
                  >
                    {match.confidence}
                  </span>
                  <div>
                    <div className="font-medium">{match.type}</div>
                    <div className="text-sm text-muted-foreground">{match.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
