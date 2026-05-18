import Link from "next/link";
import { Shield, Key, Hash, Lock, FileCode, Binary } from "lucide-react";

const tools = [
  {
    name: "Password Generator",
    description: "Generate secure random passwords and passphrases with configurable options.",
    href: "/tools/password-generator",
    icon: Key,
  },
  {
    name: "Hash Generator",
    description: "Generate MD5, SHA1, SHA256, SHA512 hashes from any text instantly.",
    href: "/tools/hash-generator",
    icon: Hash,
  },
  {
    name: "Bcrypt Generator",
    description: "Generate and verify bcrypt password hashes with configurable rounds.",
    href: "/tools/bcrypt",
    icon: Lock,
  },
  {
    name: "JWT Decoder",
    description: "Decode and inspect JSON Web Tokens safely with expiration detection.",
    href: "/tools/jwt-decoder",
    icon: FileCode,
  },
  {
    name: "Base64 Encoder/Decoder",
    description: "Encode and decode Base64 strings with instant results.",
    href: "/tools/base64",
    icon: Binary,
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="text-center py-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Shield className="w-10 h-10 text-primary" />
          <h1 className="text-4xl font-bold">SaysuSec Toolkit</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Free online security and cryptography tools for developers. Fast, private, and easy to use.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group block p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <tool.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <h2 className="text-lg font-semibold">{tool.name}</h2>
            </div>
            <p className="text-sm text-muted-foreground">{tool.description}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
