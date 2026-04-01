import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Location Scouting",
  description: "Find and evaluate filming locations",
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
