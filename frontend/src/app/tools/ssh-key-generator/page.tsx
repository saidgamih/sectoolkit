import type { Metadata } from "next";
import { SSHKeyGenClient } from "./client";

export const metadata: Metadata = {
  title: "SSH Key Generator - Generate Ed25519 & RSA Keys Online",
  description:
    "Generate SSH key pairs (RSA 2048/4096) in PEM format in your browser. Secure key generation for SSH authentication.",
  keywords: ["ssh key generator", "ssh keygen", "ed25519", "rsa ssh key", "generate ssh key", "ssh public key"],
  openGraph: {
    title: "SSH Key Generator - SaysuSec Toolkit",
    description: "Generate SSH key pairs in your browser for secure authentication.",
  },
};

export default function SSHKeyGenPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">SSH Key Generator</h1>
        <p className="text-muted-foreground">
          Generate SSH-compatible RSA key pairs in PEM format. Keys are created entirely in your browser.
        </p>
      </div>

      <SSHKeyGenClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">About SSH Keys</h2>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            SSH keys provide a more secure authentication method than passwords.
            They use public-key cryptography — you keep the private key and share the public key with servers.
          </p>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">How do I use an SSH key?</summary>
            <p className="mt-2">
              Save the private key to ~/.ssh/id_rsa (set permissions to 600). Add the public key to
              ~/.ssh/authorized_keys on the server or paste it into GitHub/GitLab settings.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">RSA vs Ed25519?</summary>
            <p className="mt-2">
              Ed25519 is faster and produces shorter keys with equivalent security. RSA is more widely
              compatible with older systems. Use Ed25519 unless compatibility requires RSA.
            </p>
          </details>
          <details className="border border-border rounded-md p-4">
            <summary className="cursor-pointer font-medium text-foreground">Is browser generation secure?</summary>
            <p className="mt-2">
              Yes. The Web Crypto API uses the same cryptographic primitives as system tools.
              No keys are transmitted — everything stays in your browser.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
