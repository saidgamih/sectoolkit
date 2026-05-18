import type { Metadata } from "next";
import { Base64Client } from "./client";

export const metadata: Metadata = {
  title: "Base64 Encoder/Decoder - Encode & Decode Base64 Online",
  description:
    "Encode and decode Base64 strings online instantly. Free Base64 tool for developers with error handling.",
  keywords: ["base64 encoder", "base64 decoder", "base64 online", "encode base64", "decode base64"],
  openGraph: {
    title: "Base64 Encoder/Decoder - SaysuSec Toolkit",
    description: "Encode and decode Base64 strings instantly online.",
  },
};

export default function Base64Page() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Base64 Encoder / Decoder</h1>
        <p className="text-muted-foreground">
          Encode text to Base64 or decode Base64 strings back to plain text.
        </p>
      </div>

      <Base64Client />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About Base64</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format.
            It is commonly used for encoding data in URLs, emails, and API payloads.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is Base64 used for?</summary>
            <p className="mt-2">
              Base64 is used to encode binary data (images, files) into text format for transmission
              over text-based protocols like HTTP, email (MIME), and JSON APIs.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Is Base64 encryption?</summary>
            <p className="mt-2">
              No. Base64 is an encoding, not encryption. It provides no security — anyone can decode it.
              Never use Base64 alone to protect sensitive data.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
