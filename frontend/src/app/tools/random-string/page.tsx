import type { Metadata } from "next";
import { RandomStringClient } from "./client";

export const metadata: Metadata = {
  title: "Random String Generator - Hex, Alphanumeric, Custom Online",
  description:
    "Generate random strings in hex, alphanumeric, or custom character sets. Configurable length and bulk generation. Free random string tool.",
  keywords: [
    "random string generator",
    "random hex string",
    "random alphanumeric",
    "generate random text",
    "token generator",
    "secret key generator",
  ],
  openGraph: {
    title: "Random String Generator - SaysuSec Toolkit",
    description: "Generate random strings in hex, alphanumeric, or custom charsets instantly.",
  },
};

export default function RandomStringPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Random String Generator</h1>
        <p className="text-muted-foreground">
          Generate cryptographically secure random strings in hex, alphanumeric, or custom character sets.
        </p>
      </div>

      <RandomStringClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About Random Strings</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            Random strings are used for API keys, tokens, session IDs, secrets, and unique identifiers.
            This tool uses the Web Crypto API for cryptographically secure generation.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What makes a string cryptographically secure?</summary>
            <p className="mt-2">
              Cryptographically secure random generation uses entropy sources that are unpredictable.
              Unlike Math.random(), the Web Crypto API produces output suitable for security-sensitive use.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">How long should my API key be?</summary>
            <p className="mt-2">
              For API keys and secrets, 32-64 characters in hex or alphanumeric provides sufficient entropy.
              A 32-character hex string gives 128 bits of randomness.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Hex vs Base62 vs Base64?</summary>
            <p className="mt-2">
              Hex (0-9, a-f): 4 bits per char, URL-safe. Alphanumeric/Base62 (a-z, A-Z, 0-9): ~5.95 bits per char.
              Base64: 6 bits per char but includes +, /, = which may need URL encoding.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
