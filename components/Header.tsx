"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌸</span>
          <div>
            <h1 className="text-xl font-bold text-sakura-700 leading-tight">
              櫻坂46
            </h1>
            <p className="text-xs text-gray-500">プロフィール検索</p>
          </div>
        </div>
        <nav className="ml-auto flex items-center gap-2">
          <Link
            href="/"
            className={`text-sm px-3 py-1.5 rounded-full transition-colors ${
              pathname === "/"
                ? "bg-sakura-100 text-sakura-700 font-medium"
                : "text-gray-500 hover:text-sakura-600"
            }`}
          >
            メンバー検索
          </Link>
          <Link
            href="/datecode"
            className={`text-sm px-3 py-1.5 rounded-full transition-colors ${
              pathname === "/datecode"
                ? "bg-sakura-100 text-sakura-700 font-medium"
                : "text-gray-500 hover:text-sakura-600"
            }`}
          >
            LV刻印検索
          </Link>
        </nav>
      </div>
    </header>
  );
}
