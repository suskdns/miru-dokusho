import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "みる読書 | 櫻坂46 プロフィール検索",
  description: "櫻坂46メンバーのプロフィール情報を検索・閲覧できるアプリ",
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
