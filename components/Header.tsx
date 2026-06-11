"use client";

export default function Header() {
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
        <div className="ml-auto text-xs text-gray-400">
          メンバー情報一覧
        </div>
      </div>
    </header>
  );
}
