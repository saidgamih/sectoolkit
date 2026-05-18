import type { Metadata } from "next";
import { HashIdentifierClient } from "./client";

export const metadata: Metadata = {
  title: "Hash Identifier - Identify Hash Types Online",
  description:
    "Identify the type of a hash by analyzing its length, character set, and format. Supports MD5, SHA-1, SHA-256, SHA-512, bcrypt, and more.",
  keywords: ["hash identifier", "identify hash", "hash type", "what hash is this", "hash analyzer", "hash detector"],
  openGraph: {
    title: "Hash Identifier - SaysuSec Toolkit",
    description: "Identify hash types by format, length, and character analysis.",
  },
};

export default function HashIdentifierPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Hash Identifier</h1>
        <p className="text-muted-foreground">
          Paste a hash to identify its type based on length, format, and character analysis.
        </p>
      </div>

      <HashIdentifierClient />

      <section className="mt-12 space-y-6">
        <h2 className="text-xl font-semibold">Supported Hash Types</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm text-muted-foreground">
          <span>MD5 (32 hex)</span>
          <span>SHA-1 (40 hex)</span>
          <span>SHA-224 (56 hex)</span>
          <span>SHA-256 (64 hex)</span>
          <span>SHA-384 (96 hex)</span>
          <span>SHA-512 (128 hex)</span>
          <span>bcrypt ($2a$/$2b$)</span>
          <span>Argon2 ($argon2id$)</span>
          <span>scrypt ($scrypt$)</span>
          <span>NTLM (32 hex)</span>
          <span>MySQL 4.1+ (40 hex *)</span>
          <span>CRC32 (8 hex)</span>
        </div>
      </section>
    </div>
  );
}
