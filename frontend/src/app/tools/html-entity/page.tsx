import type { Metadata } from "next";
import { HTMLEntityClient } from "./client";

export const metadata: Metadata = {
  title: "HTML Entity Encoder/Decoder - Escape HTML Online",
  description:
    "Encode and decode HTML entities online. Escape special characters to prevent XSS. Free HTML entity tool for developers.",
  keywords: [
    "html encoder",
    "html entity decoder",
    "escape html",
    "html special characters",
    "xss prevention",
    "html entities",
  ],
  openGraph: {
    title: "HTML Entity Encoder/Decoder - SaysuSec Toolkit",
    description: "Encode and decode HTML entities. Escape special characters to prevent XSS attacks.",
  },
};

export default function HTMLEntityPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">HTML Entity Encoder / Decoder</h1>
        <p className="text-muted-foreground">
          Encode special characters to HTML entities or decode entities back to text. Essential for XSS prevention.
        </p>
      </div>

      <HTMLEntityClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About HTML Entities</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            HTML entities are used to represent reserved characters (&lt;, &gt;, &amp;, &quot;) and
            special symbols in HTML. Encoding prevents browsers from interpreting them as markup.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Why encode HTML entities?</summary>
            <p className="mt-2">
              Encoding prevents XSS (Cross-Site Scripting) attacks by ensuring user input is displayed
              as text rather than executed as HTML or JavaScript. Always encode untrusted input.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Common HTML entities</summary>
            <p className="mt-2">
              &amp;lt; = &lt; | &amp;gt; = &gt; | &amp;amp; = &amp; | &amp;quot; = &quot; | &amp;#39; = &apos; | &amp;nbsp; = non-breaking space
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">When should I use HTML encoding?</summary>
            <p className="mt-2">
              Whenever displaying user-generated content in HTML pages, form values, attributes,
              or anywhere untrusted data could be interpreted as markup.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
