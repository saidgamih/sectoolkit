import type { Metadata } from "next";
import { URLEncoderClient } from "./client";

export const metadata: Metadata = {
  title: "URL Encoder/Decoder - Encode & Decode URLs Online",
  description:
    "Encode and decode URLs and query strings online. Handles special characters, spaces, and Unicode. Free URL encoding tool for developers.",
  keywords: ["url encoder", "url decoder", "percent encoding", "urlencode", "urldecode", "encode url online"],
  openGraph: {
    title: "URL Encoder/Decoder - SaysuSec Toolkit",
    description: "Encode and decode URLs and query parameters instantly online.",
  },
};

export default function URLEncoderPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">URL Encoder / Decoder</h1>
        <p className="text-muted-foreground">
          Encode special characters in URLs or decode percent-encoded strings back to readable text.
        </p>
      </div>

      <URLEncoderClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About URL Encoding</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            URL encoding (percent-encoding) replaces unsafe characters with a % followed by their hex value.
            This ensures URLs are transmitted correctly over the internet.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Why do URLs need encoding?</summary>
            <p className="mt-2">
              URLs can only contain ASCII characters. Special characters like spaces, &amp;, =, and Unicode
              must be percent-encoded to be safely included in URLs and query strings.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What characters are encoded?</summary>
            <p className="mt-2">
              Characters like spaces (→ %20 or +), &amp; (→ %26), = (→ %3D), ? (→ %3F),
              and all non-ASCII characters are encoded. Letters, digits, and -_.~ are left as-is.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">encodeURI vs encodeURIComponent?</summary>
            <p className="mt-2">
              encodeURI encodes a full URL but preserves :, /, ?, #, etc. encodeURIComponent encodes
              everything except letters, digits, and -_.!~*'() — use it for query parameter values.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
