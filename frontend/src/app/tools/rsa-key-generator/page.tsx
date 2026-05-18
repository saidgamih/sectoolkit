import type { Metadata } from "next";
import { RSAKeyGenClient } from "./client";

export const metadata: Metadata = {
  title: "RSA Key Pair Generator - Generate PEM Keys Online",
  description:
    "Generate RSA key pairs (2048, 4096 bit) in PEM format directly in your browser. Private and public keys for TLS, APIs, and encryption.",
  keywords: ["rsa key generator", "generate rsa key", "pem key", "public private key", "rsa 2048", "rsa 4096"],
  openGraph: {
    title: "RSA Key Pair Generator - SaysuSec Toolkit",
    description: "Generate RSA key pairs in PEM format directly in your browser.",
  },
};

export default function RSAKeyGenPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">RSA Key Pair Generator</h1>
        <p className="text-muted-foreground">
          Generate RSA public/private key pairs in PEM format. Keys are generated entirely in your browser.
        </p>
      </div>

      <RSAKeyGenClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About RSA Keys</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            RSA is a public-key cryptosystem used for secure data transmission, digital signatures,
            and key exchange. The private key must be kept secret; the public key can be shared freely.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What key size should I use?</summary>
            <p className="mt-2">
              2048-bit is the minimum recommended for security. 4096-bit provides a larger security margin
              but is slower. For most applications, 2048-bit is sufficient until at least 2030.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Is it safe to generate keys in the browser?</summary>
            <p className="mt-2">
              Yes. This tool uses the Web Crypto API which provides cryptographically secure key generation.
              Keys never leave your browser — nothing is sent to any server.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is PEM format?</summary>
            <p className="mt-2">
              PEM (Privacy Enhanced Mail) is a Base64-encoded format wrapped with header/footer lines.
              It is the most common format for storing cryptographic keys and certificates.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
