"use client";

import { CATEGORIES, STATUSES, Category, ItemStatus } from "@/lib/types";

interface FilterPanelProps {
  selectedCategory: Category | "all";
  selectedStatus: ItemStatus | "all";
  selectedLocation: string | "all";
  locations: string[];
  onCategoryChange: (cat: Category | "all") => void;
  onStatusChange: (status: ItemStatus | "all") => void;
  onLocationChange: (loc: string | "all") => void;
  onReset: () => void;
  filteredCount: number;
  totalCount: number;
}

export default function FilterPanel({
  selectedCategory,
  selectedStatus,
  selectedLocation,
  locations,
  onCategoryChange,
  onStatusChange,
  onLocationChange,
  onReset,
  filteredCount,
  totalCount,
}: FilterPanelProps) {
  const hasFilter =
    selectedCategory !== "all" || selectedStatus !== "all" || selectedLocation !== "all";

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-700 text-sm">絞り込み</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">{filteredCount}/{totalCount}</span>
          {hasFilter && (
            <button onClick={onReset} className="text-xs text-brand-600 hover:underline">
              リセット
            </button>
          )}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-gray-500 mb-2">カテゴリー</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onCategoryChange("all")}
            className={`filter-chip ${selectedCategory === "all" ? "filter-chip-active" : "filter-chip-inactive"}`}
          >
            すべて
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`filter-chip ${selectedCategory === cat ? "filter-chip-active" : "filter-chip-inactive"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-gray-500 mb-2">ステータス</p>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onStatusChange("all")}
            className={`filter-chip ${selectedStatus === "all" ? "filter-chip-active" : "filter-chip-inactive"}`}
          >
            すべて
          </button>
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => onStatusChange(s)}
              className={`filter-chip ${selectedStatus === s ? "filter-chip-active" : "filter-chip-inactive"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {locations.length > 0 && (
        <div>
          <p className="text-xs font-medium text-gray-500 mb-2">保管場所</p>
          <select
            value={selectedLocation}
            onChange={(e) => onLocationChange(e.target.value)}
            className="form-input"
          >
            <option value="all">すべての場所</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
