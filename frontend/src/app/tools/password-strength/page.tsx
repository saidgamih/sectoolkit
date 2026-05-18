import type { Metadata } from "next";
import { PasswordStrengthClient } from "./client";

export const metadata: Metadata = {
  title: "Password Strength Checker - Analyze Password Security",
  description:
    "Check password strength with entropy analysis, character class detection, and common pattern warnings. No data leaves your browser.",
  keywords: ["password strength", "password checker", "password security", "entropy", "password analyzer", "how strong is my password"],
  openGraph: {
    title: "Password Strength Checker - SaysuSec Toolkit",
    description: "Analyze password strength with entropy calculation and pattern detection.",
  },
};

export default function PasswordStrengthPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Password Strength Checker</h1>
        <p className="text-muted-foreground">
          Analyze password strength based on entropy, character diversity, length, and common patterns.
          Nothing is sent to any server.
        </p>
      </div>

      <PasswordStrengthClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">How Strength is Measured</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            Password strength is primarily determined by entropy — the number of bits of randomness.
            Higher entropy means more guesses required for a brute-force attack.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is entropy?</summary>
            <p className="mt-2">
              Entropy = log₂(pool_size ^ length). A password using lowercase letters (26) of length 8
              has ~37.6 bits of entropy. Adding uppercase, digits, and symbols increases the pool size.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What makes a strong password?</summary>
            <p className="mt-2">
              Length is the most important factor. A 20-character lowercase passphrase is stronger than
              an 8-character complex password. Avoid dictionary words, keyboard patterns, and personal info.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
