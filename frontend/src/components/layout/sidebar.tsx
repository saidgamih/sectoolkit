"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  Key,
  Hash,
  Lock,
  FileCode,
  Binary,
  Fingerprint,
  Link2,
  Clock,
  Code,
  Shuffle,
  Menu,
  X,
  KeyRound,
  Terminal,
  FileSearch,
  FileBadge,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navTools = [
  { name: "Password Generator", href: "/tools/password-generator", icon: Key },
  { name: "Hash Generator", href: "/tools/hash-generator", icon: Hash },
  { name: "Bcrypt", href: "/tools/bcrypt", icon: Lock },
  { name: "HMAC Generator", href: "/tools/hmac-generator", icon: Hash },
  { name: "JWT Decoder", href: "/tools/jwt-decoder", icon: FileCode },
  { name: "Base64", href: "/tools/base64", icon: Binary },
  { name: "UUID Generator", href: "/tools/uuid-generator", icon: Fingerprint },
  { name: "URL Encoder", href: "/tools/url-encoder", icon: Link2 },
  { name: "Timestamp", href: "/tools/timestamp-converter", icon: Clock },
  { name: "HTML Entity", href: "/tools/html-entity", icon: Code },
  { name: "Random String", href: "/tools/random-string", icon: Shuffle },
  { name: "RSA Key Generator", href: "/tools/rsa-key-generator", icon: KeyRound },
  { name: "SSH Key Generator", href: "/tools/ssh-key-generator", icon: Terminal },
  { name: "CSR Decoder", href: "/tools/csr-decoder", icon: FileSearch },
  { name: "Certificate Decoder", href: "/tools/certificate-decoder", icon: FileBadge },
  { name: "Hash Identifier", href: "/tools/hash-identifier", icon: Search },
  { name: "Password Strength", href: "/tools/password-strength", icon: ShieldCheck },
];

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 h-14 border-b border-border bg-background flex items-center px-4 justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Shield className="w-5 h-5" />
          <span>SaysuSec</span>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-md hover:bg-accent"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-full w-64 bg-background border-r border-border flex flex-col transition-transform duration-200",
          "md:translate-x-0 md:static md:z-auto",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-14 flex items-center px-4 border-b border-border shrink-0">
          <Link href="/" className="flex items-center gap-2 font-semibold" onClick={() => setMobileOpen(false)}>
            <Shield className="w-5 h-5" />
            <span>SaysuSec Toolkit</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2">
          <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Tools
          </p>
          {navTools.map((tool) => {
            const isActive = pathname === tool.href;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors",
                  isActive
                    ? "bg-accent text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}
              >
                <tool.icon className="w-4 h-4 shrink-0" />
                <span>{tool.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
