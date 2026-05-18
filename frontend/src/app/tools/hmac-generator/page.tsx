import type { Metadata } from "next";
import { HMACClient } from "./client";

export const metadata: Metadata = {
  title: "HMAC Generator - SHA256-HMAC for Webhook Signatures",
  description:
    "Generate HMAC signatures using SHA-256, SHA-384, SHA-512 online. Verify webhook signatures, API authentication. Free HMAC tool for developers.",
  keywords: ["hmac generator", "hmac sha256", "webhook signature", "hmac online", "message authentication code"],
  openGraph: {
    title: "HMAC Generator - SaysuSec Toolkit",
    description: "Generate and verify HMAC signatures for webhooks and API authentication.",
  },
};

export default function HMACPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">HMAC Generator</h1>
        <p className="text-muted-foreground">
          Generate HMAC (Hash-based Message Authentication Code) signatures for webhook verification and API authentication.
        </p>
      </div>

      <HMACClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About HMAC</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            HMAC combines a cryptographic hash function with a secret key to produce a message authentication code.
            It verifies both data integrity and authenticity.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is HMAC used for?</summary>
            <p className="mt-2">
              HMAC is used to verify webhook payloads (GitHub, Stripe, Slack), API request signing,
              JWT signatures (HS256), and message integrity verification.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">How do I verify a webhook signature?</summary>
            <p className="mt-2">
              Compute the HMAC of the request body using your secret key, then compare it with the signature
              in the webhook header. Use constant-time comparison to prevent timing attacks.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Which algorithm should I use?</summary>
            <p className="mt-2">
              SHA-256 is the most common choice. It provides strong security and is widely supported.
              SHA-512 offers more security margin but produces longer signatures.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
