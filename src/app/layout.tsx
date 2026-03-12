import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "LeadForce - Business Planning Playground",
  description:
    "Map out your business opportunities with our interactive planning playground",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <Link href="/" className="text-xl font-bold text-brand-700">
              LeadForce
            </Link>
            <div className="flex gap-6">
              <Link
                href="/"
                className="text-sm font-medium text-slate-600 hover:text-brand-600"
              >
                Home
              </Link>
              <Link
                href="/playground"
                className="text-sm font-medium text-slate-600 hover:text-brand-600"
              >
                Playground
              </Link>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
