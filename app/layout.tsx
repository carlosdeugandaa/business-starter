// app/layout.tsx
// ─────────────────────────────────────────────────────────────
// Root layout for Business Starter (Developer Edition).
// - Single font: Inter (headings + body)
// - Loads global styles (app/globals.css)
// - Sets the default theme via data-theme on <html>
//   (theme switching will update this attribute later)
// - No Clerk, no OpenAI, no extra providers.
// ─────────────────────────────────────────────────────────────
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Inter is the only font used across the template.
// Exposed as a CSS variable (--font-inter) for Tailwind fontFamily.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Public metadata. Change these defaults in config/business.ts later
// once that file exists; for now they are safe fallbacks.
export const metadata: Metadata = {
  title: "Business Starter — Launch your business in Uganda in 1 day",
  description:
    "Shop, School, Salon, Restaurant — with MoMo payments, WhatsApp orders and admin already built.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-theme="default" selects the Navy/Royal Blue/Gold theme.
    // Later, the ThemeProvider will change this attribute.
    <html lang="en" data-theme="default">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
