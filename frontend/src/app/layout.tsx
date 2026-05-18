import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "SaysuSec Toolkit - Free Online Developer Security Tools",
    template: "%s | SaysuSec Toolkit",
  },
  description:
    "Free online security and cryptography tools for developers. Password generator, hash generator, bcrypt, JWT decoder, Base64 encoder and more.",
  keywords: [
    "security tools",
    "password generator",
    "hash generator",
    "bcrypt",
    "jwt decoder",
    "base64",
    "developer tools",
    "cryptography",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SaysuSec Toolkit",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 container mx-auto px-4 py-8">
            {children}
          </main>
          <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} SaysuSec Toolkit. All tools run client-side or via secure BFF.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
