"use client";

import { BloodType, Generation, BLOOD_TYPES, GENERATIONS } from "@/lib/members";

interface FilterPanelProps {
  selectedGeneration: Generation | "all";
  selectedBloodType: BloodType | "all";
  selectedHometown: string | "all";
  showActiveOnly: boolean;
  hometowns: string[];
  onGenerationChange: (gen: Generation | "all") => void;
  onBloodTypeChange: (type: BloodType | "all") => void;
  onHometownChange: (hometown: string | "all") => void;
  onActiveOnlyChange: (active: boolean) => void;
  totalCount: number;
  filteredCount: number;
}

export default function FilterPanel({
  selectedGeneration,
  selectedBloodType,
  selectedHometown,
  showActiveOnly,
  hometowns,
  onGenerationChange,
  onBloodTypeChange,
  onHometownChange,
  onActiveOnlyChange,
  totalCount,
  filteredCount,
}: FilterPanelProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-700 text-sm">絞り込み</h2>
        <span className="text-xs text-gray-500">
          {filteredCount} / {totalCount} 人
        </span>
      </div>

      {/* 期生フィルター */}
      <div>
        <p className="text-xs font-medium text-gray-500 mb-2">期生</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onGenerationChange("all")}
            className={`filter-chip ${selectedGeneration === "all" ? "filter-chip-active" : "filter-chip-inactive"}`}
          >
            全員
          </button>
          {GENERATIONS.map((gen) => (
            <button
              key={gen}
              onClick={() => onGenerationChange(gen)}
              className={`filter-chip ${selectedGeneration === gen ? "filter-chip-active" : "filter-chip-inactive"}`}
            >
              {gen}
            </button>
          ))}
        </div>
      </div>

      {/* 血液型フィルター */}
      <div>
        <p className="text-xs font-medium text-gray-500 mb-2">血液型</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onBloodTypeChange("all")}
            className={`filter-chip ${selectedBloodType === "all" ? "filter-chip-active" : "filter-chip-inactive"}`}
          >
            全て
          </button>
          {BLOOD_TYPES.filter((t) => t !== "不明").map((type) => (
            <button
              key={type}
              onClick={() => onBloodTypeChange(type)}
              className={`filter-chip ${selectedBloodType === type ? "filter-chip-active" : "filter-chip-inactive"}`}
            >
              {type}型
            </button>
          ))}
        </div>
      </div>

      {/* 出身地フィルター */}
      <div>
        <p className="text-xs font-medium text-gray-500 mb-2">出身地</p>
        <select
          value={selectedHometown}
          onChange={(e) => onHometownChange(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-sakura-400 focus:border-transparent"
        >
          <option value="all">全ての都道府県</option>
          {hometowns.map((hometown) => (
            <option key={hometown} value={hometown}>
              {hometown}
            </option>
          ))}
        </select>
      </div>

      {/* 在籍フィルター */}
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 cursor-pointer">
          <div
            onClick={() => onActiveOnlyChange(!showActiveOnly)}
            className={`w-10 h-6 rounded-full transition-colors duration-200 relative ${
              showActiveOnly ? "bg-sakura-500" : "bg-gray-200"
            }`}
          >
            <div
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                showActiveOnly ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </div>
          <span className="text-sm text-gray-600">現役メンバーのみ</span>
        </label>
      </div>
    </div>
  );
}
