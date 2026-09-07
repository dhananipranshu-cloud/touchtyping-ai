import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypingMagic — Interactive Touch Typing Mastery Course",
  description: "Learn touch typing with structured lessons, real-time finger guidance, arcade games, and certified speed tests.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
