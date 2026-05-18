import type { Metadata } from "next";
import { HashGeneratorClient } from "./client";

export const metadata: Metadata = {
  title: "Hash Generator - MD5, SHA1, SHA256, SHA512 Online",
  description:
    "Generate MD5, SHA1, SHA256, SHA512 hashes from any text instantly. Free online hash generator for developers.",
  keywords: ["hash generator", "md5 hash", "sha256 hash", "sha1", "sha512", "online hash tool"],
  openGraph: {
    title: "Hash Generator - SaysuSec Toolkit",
    description: "Generate MD5, SHA1, SHA256, SHA512 hashes instantly online.",
  },
};

export default function HashGeneratorPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Hash Generator</h1>
        <p className="text-muted-foreground">
          Generate cryptographic hashes from any text using MD5, SHA1, SHA256, or SHA512.
        </p>
      </div>

      <HashGeneratorClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About Hash Functions</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            Cryptographic hash functions produce a fixed-size output from any input.
            They are one-way functions — you cannot reverse a hash back to the original input.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Which algorithm should I use?</summary>
            <p className="mt-2">
              For security purposes, use SHA256 or SHA512. MD5 and SHA1 are considered weak
              for security but still useful for checksums and non-security applications.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Is MD5 still safe?</summary>
            <p className="mt-2">
              MD5 is cryptographically broken and should not be used for security. It is still
              commonly used for file integrity checks and non-security checksums.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
