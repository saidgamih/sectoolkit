import type { Metadata } from "next";
import { TimestampClient } from "./client";

export const metadata: Metadata = {
  title: "Unix Timestamp Converter - Convert Epoch Time Online",
  description:
    "Convert Unix timestamps to human-readable dates and vice versa. Supports seconds and milliseconds. Free epoch converter for developers.",
  keywords: [
    "unix timestamp converter",
    "epoch converter",
    "timestamp to date",
    "date to timestamp",
    "unix time",
    "epoch time",
  ],
  openGraph: {
    title: "Unix Timestamp Converter - SaysuSec Toolkit",
    description: "Convert between Unix timestamps and human-readable dates instantly.",
  },
};

export default function TimestampPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Unix Timestamp Converter</h1>
        <p className="text-muted-foreground">
          Convert Unix epoch timestamps to readable dates and dates to timestamps.
        </p>
      </div>

      <TimestampClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About Unix Timestamps</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            A Unix timestamp is the number of seconds elapsed since January 1, 1970 (UTC).
            It is widely used in programming, databases, APIs, and logging systems.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is epoch time?</summary>
            <p className="mt-2">
              Epoch time (Unix time) counts seconds from 00:00:00 UTC on January 1, 1970.
              It provides a timezone-independent way to represent a point in time.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Seconds vs milliseconds?</summary>
            <p className="mt-2">
              Unix timestamps are traditionally in seconds (10 digits). JavaScript and many APIs
              use milliseconds (13 digits). This tool auto-detects based on the value length.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What is the Year 2038 problem?</summary>
            <p className="mt-2">
              32-bit systems store Unix time as a signed integer, which overflows on January 19, 2038.
              64-bit systems are not affected. Most modern systems have already migrated.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
