"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Key, Hash, Lock, FileCode, Binary, Fingerprint, Link2, Clock, Code, Shuffle, KeyRound, Terminal, FileSearch, FileBadge, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";

const categories = ["All", "Security", "Encoding", "Generators", "Converters"] as const;
type Category = (typeof categories)[number];

const tools = [
  {
    name: "Password Generator",
    description: "Generate secure random passwords and passphrases with configurable options.",
    href: "/tools/password-generator",
    icon: Key,
    category: "Generators" as Category,
    keywords: ["password", "passphrase", "random", "secure", "generate"],
  },
  {
    name: "Hash Generator",
    description: "Generate MD5, SHA-1, SHA-256, SHA-512 hashes from any text instantly.",
    href: "/tools/hash-generator",
    icon: Hash,
    category: "Security" as Category,
    keywords: ["hash", "md5", "sha", "sha256", "sha512", "checksum"],
  },
  {
    name: "Bcrypt Generator",
    description: "Generate and verify bcrypt password hashes with configurable rounds.",
    href: "/tools/bcrypt",
    icon: Lock,
    category: "Security" as Category,
    keywords: ["bcrypt", "hash", "password", "verify", "rounds"],
  },
  {
    name: "JWT Decoder",
    description: "Decode and inspect JSON Web Tokens with expiration detection.",
    href: "/tools/jwt-decoder",
    icon: FileCode,
    category: "Security" as Category,
    keywords: ["jwt", "token", "decode", "json", "web token", "bearer"],
  },
  {
    name: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings with instant results.",
    href: "/tools/base64",
    icon: Binary,
    category: "Encoding" as Category,
    keywords: ["base64", "encode", "decode", "binary", "text"],
  },
  {
    name: "UUID Generator",
    description: "Generate UUID v4 (random) and v7 (time-ordered) with bulk support.",
    href: "/tools/uuid-generator",
    icon: Fingerprint,
    category: "Generators" as Category,
    keywords: ["uuid", "guid", "unique", "id", "v4", "v7", "random"],
  },
  {
    name: "URL Encoder/Decoder",
    description: "Encode and decode URLs and query parameters with percent-encoding.",
    href: "/tools/url-encoder",
    icon: Link2,
    category: "Encoding" as Category,
    keywords: ["url", "encode", "decode", "percent", "uri", "query"],
  },
  {
    name: "Timestamp Converter",
    description: "Convert Unix timestamps to dates and dates to timestamps instantly.",
    href: "/tools/timestamp-converter",
    icon: Clock,
    category: "Converters" as Category,
    keywords: ["timestamp", "unix", "epoch", "date", "time", "convert"],
  },
  {
    name: "HTML Entity Encoder",
    description: "Encode and decode HTML entities. Escape characters to prevent XSS.",
    href: "/tools/html-entity",
    icon: Code,
    category: "Encoding" as Category,
    keywords: ["html", "entity", "encode", "escape", "xss", "special characters"],
  },
  {
    name: "Random String Generator",
    description: "Generate secure random strings in hex, alphanumeric, or custom charsets.",
    href: "/tools/random-string",
    icon: Shuffle,
    category: "Generators" as Category,
    keywords: ["random", "string", "hex", "alphanumeric", "token", "key", "secret"],
  },
  {
    name: "HMAC Generator",
    description: "Generate HMAC signatures using SHA-256, SHA-384, or SHA-512 with a secret key.",
    href: "/tools/hmac-generator",
    icon: Hash,
    category: "Security" as Category,
    keywords: ["hmac", "mac", "signature", "sha256", "sha384", "sha512", "authentication"],
  },
  {
    name: "RSA Key Generator",
    description: "Generate RSA public/private key pairs (2048/4096 bit) in PEM format.",
    href: "/tools/rsa-key-generator",
    icon: KeyRound,
    category: "Generators" as Category,
    keywords: ["rsa", "key", "generate", "pem", "public key", "private key", "2048", "4096"],
  },
  {
    name: "SSH Key Generator",
    description: "Generate SSH-compatible RSA key pairs with OpenSSH public key format.",
    href: "/tools/ssh-key-generator",
    icon: Terminal,
    category: "Generators" as Category,
    keywords: ["ssh", "key", "generate", "openssh", "rsa", "authorized_keys", "id_rsa"],
  },
  {
    name: "CSR Decoder",
    description: "Decode PEM-encoded Certificate Signing Requests to view subject and key info.",
    href: "/tools/csr-decoder",
    icon: FileSearch,
    category: "Security" as Category,
    keywords: ["csr", "certificate", "signing request", "decode", "pem", "x509", "openssl"],
  },
  {
    name: "Certificate Decoder",
    description: "Decode X.509 certificates to view subject, issuer, validity, SANs, and extensions.",
    href: "/tools/certificate-decoder",
    icon: FileBadge,
    category: "Security" as Category,
    keywords: ["certificate", "x509", "ssl", "tls", "decode", "pem", "san", "issuer"],
  },
  {
    name: "Hash Identifier",
    description: "Identify hash types by analyzing length, format, and character patterns.",
    href: "/tools/hash-identifier",
    icon: Search,
    category: "Security" as Category,
    keywords: ["hash", "identify", "type", "md5", "sha", "bcrypt", "detect", "analyzer"],
  },
  {
    name: "Password Strength",
    description: "Check password strength with entropy analysis, pattern detection, and crack time estimates.",
    href: "/tools/password-strength",
    icon: ShieldCheck,
    category: "Security" as Category,
    keywords: ["password", "strength", "check", "entropy", "crack time", "security", "analyzer"],
  },
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = tools.filter((tool) => {
    const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
    const matchesSearch =
      !search ||
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase()) ||
      tool.keywords.some((k) => k.includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <section className="mb-8">
        <h1 className="text-3xl font-bold mb-2">SaysuSec Toolkit</h1>
        <p className="text-muted-foreground">
          Free online security and cryptography tools for developers.
        </p>
      </section>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search tools..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Category filter */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground hover:text-foreground hover:bg-accent"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tools grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group block p-5 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center gap-3 mb-2">
              <tool.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <h2 className="text-sm font-semibold">{tool.name}</h2>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{tool.description}</p>
            <span className="inline-block mt-3 text-[10px] uppercase tracking-wider text-muted-foreground/60 border border-border rounded px-1.5 py-0.5">
              {tool.category}
            </span>
          </Link>
        ))}
      </section>

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-12">
          No tools found matching &quot;{search}&quot;
        </p>
      )}
    </div>
  );
}
