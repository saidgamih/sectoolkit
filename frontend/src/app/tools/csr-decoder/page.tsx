import type { Metadata } from "next";
import { CSRDecoderClient } from "./client";

export const metadata: Metadata = {
  title: "CSR Decoder - Decode Certificate Signing Requests Online",
  description:
    "Decode and inspect PEM-encoded CSR (Certificate Signing Request) files. View subject, algorithm, key size, and extensions.",
  keywords: ["csr decoder", "certificate signing request", "decode csr", "csr parser", "openssl csr", "pem csr"],
  openGraph: {
    title: "CSR Decoder - SaysuSec Toolkit",
    description: "Decode and inspect CSR (Certificate Signing Request) files in your browser.",
  },
};

export default function CSRDecoderPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">CSR Decoder</h1>
        <p className="text-muted-foreground">
          Decode PEM-encoded Certificate Signing Requests (CSRs) to view subject, key information, and extensions.
        </p>
      </div>

      <CSRDecoderClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About CSRs</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            A Certificate Signing Request (CSR) is submitted to a Certificate Authority (CA) to request
            a signed digital certificate. It contains the public key and identity information.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">How to generate a CSR?</summary>
            <p className="mt-2">
              Use OpenSSL: <code className="bg-secondary px-1 rounded">openssl req -new -newkey rsa:2048 -nodes -keyout key.pem -out csr.pem</code>
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What information does a CSR contain?</summary>
            <p className="mt-2">
              Subject (CN, O, OU, L, ST, C), public key algorithm and size, requested extensions
              (like Subject Alternative Names), and a signature proving possession of the private key.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
