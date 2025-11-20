import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Absolvement AI Assistant",
  description: "AI-powered chatbot for Absolvement game questions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
