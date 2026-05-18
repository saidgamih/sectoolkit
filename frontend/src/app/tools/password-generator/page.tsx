import type { Metadata } from "next";
import { PasswordGeneratorClient } from "./client";

export const metadata: Metadata = {
  title: "Password Generator - Generate Secure Random Passwords",
  description:
    "Generate strong, secure random passwords and passphrases online. Configurable length, character sets, and strength meter. Free developer tool.",
  keywords: ["password generator", "secure password", "random password", "passphrase generator", "strong password"],
  openGraph: {
    title: "Password Generator - SaysuSec Toolkit",
    description: "Generate strong, secure random passwords and passphrases with configurable options.",
  },
};

export default function PasswordGeneratorPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Password Generator</h1>
        <p className="text-muted-foreground">
          Generate secure random passwords and passphrases with configurable options.
        </p>
      </div>

      <PasswordGeneratorClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About Password Security</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            A strong password should be at least 12 characters long and include a mix of uppercase letters,
            lowercase letters, numbers, and special characters.
          </p>
          <h3 className="text-base font-medium text-foreground">FAQ</h3>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What makes a password strong?</summary>
            <p className="mt-2">
              Password strength depends on length and character variety. A 16+ character password with mixed
              character types provides excellent security against brute-force attacks.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Are passphrases more secure?</summary>
            <p className="mt-2">
              Passphrases (multiple random words) can be both secure and memorable. A 4+ word passphrase
              provides strong entropy while being easier to remember than random characters.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Is this generator safe to use?</summary>
            <p className="mt-2">
              Yes. Passwords are generated using cryptographically secure random number generators.
              No passwords are stored or logged on our servers.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
