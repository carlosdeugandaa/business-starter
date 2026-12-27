// app/layout.tsx
// ─────────────────────────────────────────────────────────────
// Root layout for Business Starter.
// Adds Inter font (single font for headings + body, per design rules).
// Will later inject theme CSS variables from config/themes.ts.
// ─────────────────────────────────────────────────────────────
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Business Starter",
  description: "Launch your business in Uganda in 1 day.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
