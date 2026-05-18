"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface StrengthResult {
  score: number; // 0-4
  label: string;
  entropy: number;
  crackTime: string;
  charClasses: string[];
  warnings: string[];
  suggestions: string[];
}

const COMMON_PASSWORDS = [
  "password", "123456", "12345678", "qwerty", "abc123", "monkey", "1234567",
  "letmein", "trustno1", "dragon", "baseball", "master", "admin", "login",
  "welcome", "shadow", "sunshine", "princess", "football", "superman",
  "iloveyou", "password1", "123456789", "12345", "1234567890",
];

const KEYBOARD_PATTERNS = [
  "qwerty", "qwertz", "azerty", "asdf", "zxcv", "1234", "0987",
  "qazwsx", "!@#$%", "abcdef", "mnbvcx",
];

function analyzePassword(password: string): StrengthResult {
  if (!password) {
    return { score: 0, label: "None", entropy: 0, crackTime: "—", charClasses: [], warnings: [], suggestions: [] };
  }

  const charClasses: string[] = [];
  let poolSize = 0;
  const warnings: string[] = [];
  const suggestions: string[] = [];

  // Character class detection
  if (/[a-z]/.test(password)) { charClasses.push("Lowercase"); poolSize += 26; }
  if (/[A-Z]/.test(password)) { charClasses.push("Uppercase"); poolSize += 26; }
  if (/[0-9]/.test(password)) { charClasses.push("Digits"); poolSize += 10; }
  if (/[^a-zA-Z0-9]/.test(password)) { charClasses.push("Symbols"); poolSize += 33; }

  // Entropy calculation
  const entropy = password.length * Math.log2(poolSize || 1);

  // Pattern detection
  const lower = password.toLowerCase();

  if (COMMON_PASSWORDS.includes(lower)) {
    warnings.push("This is a commonly used password");
  }

  for (const pattern of KEYBOARD_PATTERNS) {
    if (lower.includes(pattern)) {
      warnings.push(`Contains keyboard pattern: "${pattern}"`);
      break;
    }
  }

  if (/(.)\1{2,}/.test(password)) {
    warnings.push("Contains repeated characters (e.g., aaa)");
  }

  if (/^[0-9]+$/.test(password)) {
    warnings.push("Contains only numbers");
  }

  if (/^[a-zA-Z]+$/.test(password)) {
    warnings.push("Contains only letters");
  }

  // Sequential chars
  let sequential = 0;
  for (let i = 0; i < password.length - 1; i++) {
    if (password.charCodeAt(i + 1) - password.charCodeAt(i) === 1) sequential++;
  }
  if (sequential >= 3) {
    warnings.push("Contains sequential characters (e.g., abcd, 1234)");
  }

  // Suggestions
  if (password.length < 8) suggestions.push("Use at least 8 characters");
  if (password.length < 12) suggestions.push("Consider using 12+ characters for better security");
  if (charClasses.length < 3) suggestions.push("Mix uppercase, lowercase, digits, and symbols");
  if (!charClasses.includes("Symbols")) suggestions.push("Add special characters (!@#$%^&*)");
  if (warnings.length > 0) suggestions.push("Avoid common words and patterns");

  // Score calculation
  let score = 0;
  if (entropy >= 25) score = 1;
  if (entropy >= 40) score = 2;
  if (entropy >= 60) score = 3;
  if (entropy >= 80) score = 4;

  // Penalize for warnings
  if (warnings.length > 0 && score > 1) score = Math.max(1, score - 1);
  if (COMMON_PASSWORDS.includes(lower)) score = 0;

  const labels = ["Very Weak", "Weak", "Fair", "Strong", "Very Strong"];
  const label = labels[score];

  // Crack time estimate (assuming 10 billion guesses/second)
  const guesses = Math.pow(2, entropy);
  const seconds = guesses / 10_000_000_000;
  let crackTime: string;
  if (seconds < 0.001) crackTime = "Instant";
  else if (seconds < 1) crackTime = "< 1 second";
  else if (seconds < 60) crackTime = `${Math.round(seconds)} seconds`;
  else if (seconds < 3600) crackTime = `${Math.round(seconds / 60)} minutes`;
  else if (seconds < 86400) crackTime = `${Math.round(seconds / 3600)} hours`;
  else if (seconds < 31536000) crackTime = `${Math.round(seconds / 86400)} days`;
  else if (seconds < 31536000 * 100) crackTime = `${Math.round(seconds / 31536000)} years`;
  else if (seconds < 31536000 * 1_000_000) crackTime = `${Math.round(seconds / (31536000 * 1000))}k years`;
  else crackTime = "Centuries+";

  return { score, label, entropy, crackTime, charClasses, warnings, suggestions };
}

const strengthColors = [
  "bg-red-500",
  "bg-orange-500",
  "bg-yellow-500",
  "bg-green-500",
  "bg-emerald-500",
];

const strengthTextColors = [
  "text-red-500",
  "text-orange-500",
  "text-yellow-500",
  "text-green-500",
  "text-emerald-500",
];

export function PasswordStrengthClient() {
  const [password, setPassword] = useState("");

  const result = useMemo(() => analyzePassword(password), [password]);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="pw-input">Password</Label>
            <Input
              id="pw-input"
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Type a password to check..."
              className="mt-2 font-mono"
              autoComplete="off"
            />
          </div>

          {password && (
            <>
              {/* Strength bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`font-semibold ${strengthTextColors[result.score]}`}>
                    {result.label}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {result.entropy.toFixed(1)} bits of entropy
                  </span>
                </div>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded-full transition-colors ${
                        i <= result.score ? strengthColors[result.score] : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Crack Time (10B/s)</span>
                  <p className="font-medium">{result.crackTime}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Length</span>
                  <p className="font-medium">{password.length} characters</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Character Classes</span>
                  <p className="font-medium">{result.charClasses.join(", ") || "None"}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Pool Size</span>
                  <p className="font-medium">
                    {result.charClasses.length > 0
                      ? `${[
                          result.charClasses.includes("Lowercase") ? 26 : 0,
                          result.charClasses.includes("Uppercase") ? 26 : 0,
                          result.charClasses.includes("Digits") ? 10 : 0,
                          result.charClasses.includes("Symbols") ? 33 : 0,
                        ].reduce((a, b) => a + b, 0)} characters`
                      : "—"}
                  </p>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {password && (result.warnings.length > 0 || result.suggestions.length > 0) && (
        <Card>
          <CardContent className="p-6 space-y-4">
            {result.warnings.length > 0 && (
              <div>
                <h3 className="font-semibold text-destructive mb-2">Warnings</h3>
                <ul className="space-y-1 text-sm">
                  {result.warnings.map((w, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-destructive shrink-0">⚠</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.suggestions.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Suggestions</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="shrink-0">→</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
