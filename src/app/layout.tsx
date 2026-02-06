import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HirePulse AI",
  description: "AI-powered talent workflow for students and recruiters"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
