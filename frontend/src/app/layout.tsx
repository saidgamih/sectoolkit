import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";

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
      <body className={`${inter.className} overflow-hidden`}>
        <div className="h-screen flex">
          <Sidebar />
          <div className="flex-1 flex flex-col h-screen overflow-y-auto">
            <main className="flex-1 px-4 md:px-8 py-8 pt-20 md:pt-8 max-w-5xl mx-auto w-full">
              {children}
            </main>
            <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground shrink-0">
              <p>&copy; {new Date().getFullYear()} SaysuSec Toolkit. All tools run client-side or via secure BFF.</p>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
