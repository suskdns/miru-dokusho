interface HeaderProps {
  totalCount: number;
  ownedCount: number;
  lentCount: number;
  onAddClick: () => void;
}

export default function Header({ totalCount, ownedCount, lentCount, onAddClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-base select-none">
            M
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">持ち物管理</h1>
            <p className="text-xs text-gray-500 leading-tight">
              全{totalCount}件 · 所有中{ownedCount}件 · 貸出中{lentCount}件
            </p>
          </div>
        </div>

        <button onClick={onAddClick} className="btn-primary flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          アイテム追加
        </button>
      </div>
    </header>
  );
}
