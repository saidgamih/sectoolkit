import type { Metadata } from "next";
import { CertDecoderClient } from "./client";

export const metadata: Metadata = {
  title: "Certificate Decoder - Decode X.509 Certificates Online",
  description:
    "Decode PEM-encoded X.509 certificates. View subject, issuer, validity, SANs, key usage, and more.",
  keywords: ["certificate decoder", "x509 decoder", "ssl certificate viewer", "decode pem certificate", "cert info"],
  openGraph: {
    title: "Certificate Decoder - SaysuSec Toolkit",
    description: "Decode and inspect X.509 certificates in your browser.",
  },
};

export default function CertDecoderPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Certificate Decoder</h1>
        <p className="text-muted-foreground">
          Decode PEM-encoded X.509 certificates to view subject, issuer, validity dates, SANs, and extensions.
        </p>
      </div>

      <CertDecoderClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About X.509 Certificates</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            X.509 certificates are used in TLS/SSL, code signing, email encryption, and more.
            They bind a public key to an identity and are signed by a Certificate Authority.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">How to get a certificate?</summary>
            <p className="mt-2">
              Use <code className="bg-secondary px-1 rounded">openssl s_client -connect example.com:443</code> to
              download a server's certificate, or check your browser's padlock icon to export it.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">What are SANs?</summary>
            <p className="mt-2">
              Subject Alternative Names (SANs) list all domain names and IPs the certificate is valid for.
              Modern browsers require SANs and ignore the Common Name (CN) field.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
