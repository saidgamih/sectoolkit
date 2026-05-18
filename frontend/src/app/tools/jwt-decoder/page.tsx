import type { Metadata } from "next";
import { JWTDecoderClient } from "./client";

export const metadata: Metadata = {
  title: "JWT Decoder - Decode JSON Web Tokens Online",
  description:
    "Decode and inspect JWT tokens safely online. View header, payload, expiration status, and security warnings. Free developer tool.",
  keywords: ["jwt decoder", "jwt token", "json web token", "decode jwt", "jwt inspector", "jwt online"],
  openGraph: {
    title: "JWT Decoder - SaysuSec Toolkit",
    description: "Decode and inspect JWT tokens with expiration detection and security warnings.",
  },
};

export default function JWTDecoderPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">JWT Decoder</h1>
        <p className="text-muted-foreground">
          Decode and inspect JSON Web Tokens. View header, payload, and detect security issues.
        </p>
      </div>

      <JWTDecoderClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About JWT</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            JSON Web Tokens (JWT) are compact, URL-safe tokens used for securely transmitting
            information between parties as a JSON object.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is a JWT?</summary>
            <p className="mt-2">
              A JWT consists of three parts: header (algorithm & type), payload (claims & data),
              and signature (verification). Parts are Base64URL encoded and separated by dots.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Is it safe to decode JWTs here?</summary>
            <p className="mt-2">
              Decoding a JWT only reveals its contents — it does not validate or modify it.
              Never share JWTs containing sensitive data. This tool does not store or log tokens.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
