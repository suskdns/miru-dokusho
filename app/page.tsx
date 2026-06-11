"use client";

import { useState, useMemo, useEffect } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import FilterPanel from "@/components/FilterPanel";
import ItemCard from "@/components/MemberCard";
import ItemForm from "@/components/ItemForm";
import { Item, Category, ItemStatus } from "@/lib/types";
import { loadItems, saveItems } from "@/lib/storage";

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [selectedStatus, setSelectedStatus] = useState<ItemStatus | "all">("all");
  const [selectedLocation, setSelectedLocation] = useState<string | "all">("all");
  const [sortBy, setSortBy] = useState<"name" | "date" | "category" | "price">("date");
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    setItems(loadItems());
  }, []);

  const locations = useMemo(() => {
    const set = new Set(items.map((i) => i.location).filter(Boolean));
    return Array.from(set).sort();
  }, [items]);

  const filtered = useMemo(() => {
    let result = [...items];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.tags.some((t) => t.toLowerCase().includes(q)) ||
          i.location.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== "all") result = result.filter((i) => i.category === selectedCategory);
    if (selectedStatus !== "all") result = result.filter((i) => i.status === selectedStatus);
    if (selectedLocation !== "all") result = result.filter((i) => i.location === selectedLocation);

    result.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name, "ja");
        case "category":
          return a.category.localeCompare(b.category, "ja");
        case "price":
          return (b.purchasePrice ?? 0) - (a.purchasePrice ?? 0);
        case "date":
        default:
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
    });

    return result;
  }, [items, searchQuery, selectedCategory, selectedStatus, selectedLocation, sortBy]);

  const saveAndUpdate = (newItems: Item[]) => {
    setItems(newItems);
    saveItems(newItems);
  };

  const handleSave = (item: Item) => {
    const exists = items.some((i) => i.id === item.id);
    const updated = exists
      ? items.map((i) => (i.id === item.id ? item : i))
      : [item, ...items];
    saveAndUpdate(updated);
    setFormOpen(false);
    setEditingItem(null);
  };

  const handleEdit = (item: Item) => {
    setEditingItem(item);
    setFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (deleteConfirmId === id) {
      saveAndUpdate(items.filter((i) => i.id !== id));
      setDeleteConfirmId(null);
    } else {
      setDeleteConfirmId(id);
      setTimeout(() => setDeleteConfirmId(null), 3000);
    }
  };

  const ownedCount = items.filter((i) => i.status === "所有中").length;
  const lentCount = items.filter((i) => i.status === "貸出中").length;

  return (
    <div className="min-h-screen">
      <Header
        totalCount={items.length}
        ownedCount={ownedCount}
        lentCount={lentCount}
        onAddClick={() => { setEditingItem(null); setFormOpen(true); }}
      />

      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="mb-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div className="flex flex-col lg:flex-row gap-5">
          <aside className="lg:w-60 flex-shrink-0">
            <FilterPanel
              selectedCategory={selectedCategory}
              selectedStatus={selectedStatus}
              selectedLocation={selectedLocation}
              locations={locations}
              onCategoryChange={setSelectedCategory}
              onStatusChange={setSelectedStatus}
              onLocationChange={setSelectedLocation}
              onReset={() => { setSelectedCategory("all"); setSelectedStatus("all"); setSelectedLocation("all"); }}
              filteredCount={filtered.length}
              totalCount={items.length}
            />
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-gray-700">{filtered.length}</span>件
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">並び替え:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="text-sm px-2 py-1 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-400 text-gray-600"
                >
                  <option value="date">更新日順</option>
                  <option value="name">名前順</option>
                  <option value="category">カテゴリー順</option>
                  <option value="price">価格順</option>
                </select>
              </div>
            </div>

            {items.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-5xl mb-4">📦</p>
                <p className="text-lg font-medium">アイテムがありません</p>
                <p className="text-sm mt-1">「アイテム追加」ボタンから登録しましょう</p>
                <button
                  onClick={() => { setEditingItem(null); setFormOpen(true); }}
                  className="btn-primary mt-4 inline-flex"
                >
                  最初のアイテムを追加
                </button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-5xl mb-4">🔍</p>
                <p className="text-lg font-medium">該当するアイテムがありません</p>
                <p className="text-sm mt-1">条件を変えて検索してみてください</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {filtered.map((item) => (
                  <div key={item.id} className="relative">
                    {deleteConfirmId === item.id && (
                      <div className="absolute inset-0 bg-red-50 border-2 border-red-300 rounded-2xl z-10 flex flex-col items-center justify-center gap-2 p-4">
                        <p className="text-sm font-medium text-red-700 text-center">本当に削除しますか？</p>
                        <div className="flex gap-2">
                          <button onClick={() => handleDelete(item.id)} className="btn-danger text-xs px-3 py-1.5">削除する</button>
                          <button onClick={() => setDeleteConfirmId(null)} className="btn-secondary text-xs px-3 py-1.5">キャンセル</button>
                        </div>
                      </div>
                    )}
                    <ItemCard
                      item={item}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {formOpen && (
        <ItemForm
          item={editingItem}
          onSave={handleSave}
          onClose={() => { setFormOpen(false); setEditingItem(null); }}
        />
      )}
    </div>
  );
}
