import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern Entrepreneur",
  description: "AI-powered market intelligence for entrepreneurs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}