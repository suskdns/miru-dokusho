"use client";

import { useState, useMemo } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import FilterPanel from "@/components/FilterPanel";
import MemberCard from "@/components/MemberCard";
import { members, BloodType, Generation, getUniqueHometowns } from "@/lib/members";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGeneration, setSelectedGeneration] = useState<Generation | "all">("all");
  const [selectedBloodType, setSelectedBloodType] = useState<BloodType | "all">("all");
  const [selectedHometown, setSelectedHometown] = useState<string | "all">("all");
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"generation" | "name" | "birthday" | "height">("generation");

  const hometowns = useMemo(() => getUniqueHometowns(members), []);

  const filteredMembers = useMemo(() => {
    let result = [...members];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.includes(q) ||
          m.nameRomaji.toLowerCase().includes(q) ||
          (m.nickname?.includes(q) ?? false)
      );
    }

    if (selectedGeneration !== "all") {
      result = result.filter((m) => m.generation === selectedGeneration);
    }

    if (selectedBloodType !== "all") {
      result = result.filter((m) => m.bloodType === selectedBloodType);
    }

    if (selectedHometown !== "all") {
      result = result.filter((m) => m.hometown === selectedHometown);
    }

    if (showActiveOnly) {
      result = result.filter((m) => m.isActive);
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "generation": {
          const genOrder = { "1期生": 1, "2期生": 2, "3期生": 3, "4期生": 4 };
          return (genOrder[a.generation] ?? 0) - (genOrder[b.generation] ?? 0);
        }
        case "name":
          return a.name.localeCompare(b.name, "ja");
        case "birthday":
          return new Date(a.birthday).getTime() - new Date(b.birthday).getTime();
        case "height":
          return b.height - a.height;
        default:
          return 0;
      }
    });

    return result;
  }, [searchQuery, selectedGeneration, selectedBloodType, selectedHometown, showActiveOnly, sortBy]);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* 検索バー */}
        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* フィルターパネル */}
          <aside className="lg:w-64 flex-shrink-0">
            <FilterPanel
              selectedGeneration={selectedGeneration}
              selectedBloodType={selectedBloodType}
              selectedHometown={selectedHometown}
              showActiveOnly={showActiveOnly}
              hometowns={hometowns}
              onGenerationChange={setSelectedGeneration}
              onBloodTypeChange={setSelectedBloodType}
              onHometownChange={setSelectedHometown}
              onActiveOnlyChange={setShowActiveOnly}
              totalCount={members.length}
              filteredCount={filteredMembers.length}
            />
          </aside>

          {/* メインコンテンツ */}
          <div className="flex-1 min-w-0">
            {/* ソートバー */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-sakura-600">{filteredMembers.length}</span>
                人のメンバー
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">並び替え:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="text-sm px-2 py-1 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-sakura-400 text-gray-700"
                >
                  <option value="generation">期生順</option>
                  <option value="name">名前順</option>
                  <option value="birthday">誕生日順</option>
                  <option value="height">身長順</option>
                </select>
              </div>
            </div>

            {/* メンバーグリッド */}
            {filteredMembers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredMembers.map((member, index) => (
                  <MemberCard key={member.id} member={member} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400">
                <p className="text-5xl mb-4">🌸</p>
                <p className="text-lg font-medium">メンバーが見つかりませんでした</p>
                <p className="text-sm mt-2">検索条件を変更してみてください</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
