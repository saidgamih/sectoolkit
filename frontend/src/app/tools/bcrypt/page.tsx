import type { Metadata } from "next";
import { BcryptClient } from "./client";

export const metadata: Metadata = {
  title: "Bcrypt Generator & Verifier - Hash Passwords Online",
  description:
    "Generate and verify bcrypt password hashes online. Configurable cost rounds. Free bcrypt tool for developers.",
  keywords: ["bcrypt generator", "bcrypt hash", "bcrypt verify", "password hashing", "bcrypt online"],
  openGraph: {
    title: "Bcrypt Generator & Verifier - SaysuSec Toolkit",
    description: "Generate and verify bcrypt password hashes with configurable rounds.",
  },
};

export default function BcryptPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Bcrypt Generator & Verifier</h1>
        <p className="text-muted-foreground">
          Generate bcrypt hashes from passwords or verify a password against an existing hash.
        </p>
      </div>

      <BcryptClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About Bcrypt</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            Bcrypt is a password hashing function designed to be slow and resistant to brute-force attacks.
            It incorporates a salt and a configurable work factor (rounds).
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is bcrypt?</summary>
            <p className="mt-2">
              Bcrypt is an adaptive hash function based on the Blowfish cipher. It was designed specifically
              for password hashing and includes built-in salt generation.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Why is bcrypt secure?</summary>
            <p className="mt-2">
              Bcrypt is intentionally slow. The cost factor can be increased over time as hardware improves,
              making brute-force attacks impractical. Each hash includes a unique salt.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">How many rounds should I use?</summary>
            <p className="mt-2">
              12 rounds is a good default. Higher rounds are more secure but slower. For most applications,
              10-14 rounds provide a good balance between security and performance.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
