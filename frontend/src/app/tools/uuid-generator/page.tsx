import type { Metadata } from "next";
import { UUIDGeneratorClient } from "./client";

export const metadata: Metadata = {
  title: "UUID Generator - Generate UUID v4 & v7 Online",
  description:
    "Generate random UUIDs (v4) and time-ordered UUIDs (v7) online instantly. Bulk generation, copy support. Free UUID generator for developers.",
  keywords: ["uuid generator", "uuid v4", "uuid v7", "generate uuid", "random uuid", "guid generator", "unique id"],
  openGraph: {
    title: "UUID Generator - SaysuSec Toolkit",
    description: "Generate UUID v4 and v7 online instantly. Bulk generation with one click.",
  },
};

export default function UUIDGeneratorPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">UUID Generator</h1>
        <p className="text-muted-foreground">
          Generate universally unique identifiers (UUID v4 random, v7 time-ordered) instantly.
        </p>
      </div>

      <UUIDGeneratorClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About UUIDs</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            A UUID (Universally Unique Identifier) is a 128-bit identifier that is guaranteed to be unique
            across all space and time. UUIDs are widely used in distributed systems, databases, and APIs.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is UUID v4?</summary>
            <p className="mt-2">
              UUID v4 is generated using random or pseudo-random numbers. It has 122 bits of randomness,
              making collisions virtually impossible. Format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is UUID v7?</summary>
            <p className="mt-2">
              UUID v7 embeds a Unix timestamp in the first 48 bits, making them time-ordered and sortable.
              Ideal for database primary keys where insertion order matters.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">UUID vs GUID — what's the difference?</summary>
            <p className="mt-2">
              They are the same thing. GUID (Globally Unique Identifier) is Microsoft's term for UUID.
              Both follow the same RFC 4122 specification.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">When should I use UUIDs?</summary>
            <p className="mt-2">
              Use UUIDs when you need unique identifiers without central coordination — distributed systems,
              API resource IDs, database primary keys, session tokens, and correlation IDs.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
