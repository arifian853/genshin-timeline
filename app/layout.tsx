import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kronik Teyvat — Arsip Kearsipan",
  description: "Sebuah katalog sejarah interaktif dan kronologi editorial dunia Teyvat dari Genshin Impact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
