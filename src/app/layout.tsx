import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Skyline",
  description: "Bold and modern web presence",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-gray-900 to-black text-white">
        <header className="bg-black/70 border-b border-gray-800">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-sm">
            <h1 className="font-bold text-xl text-cyan-400">Skyline</h1>
            <div className="flex gap-6">
              <Link href="/" className="hover:text-cyan-400">Home</Link>
              <Link href="/contact" className="hover:text-cyan-400">Contact</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
