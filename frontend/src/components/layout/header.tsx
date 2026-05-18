import Link from "next/link";
import { Shield } from "lucide-react";

const navTools = [
  { name: "Password", href: "/tools/password-generator" },
  { name: "Hash", href: "/tools/hash-generator" },
  { name: "Bcrypt", href: "/tools/bcrypt" },
  { name: "JWT", href: "/tools/jwt-decoder" },
  { name: "Base64", href: "/tools/base64" },
];

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Shield className="w-5 h-5" />
          <span>SaysuSec Toolkit</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {navTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent"
            >
              {tool.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
