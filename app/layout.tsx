import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "みる読書 | 持ち物管理",
  description: "所持品を管理・検索できるアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
