"use client";

import { useState, useEffect } from "react";
import { Item, Category, ItemStatus, CATEGORIES, STATUSES } from "@/lib/types";
import { generateId } from "@/lib/storage";

interface ItemFormProps {
  item?: Item | null;
  onSave: (item: Item) => void;
  onClose: () => void;
}

const EMPTY_FORM = {
  name: "",
  category: "その他" as Category,
  location: "",
  description: "",
  purchaseDate: "",
  purchasePrice: "",
  status: "所有中" as ItemStatus,
  lentTo: "",
  lentDate: "",
  tags: "",
};

export default function ItemForm({ item, onSave, onClose }: ItemFormProps) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (item) {
      setForm({
        name: item.name,
        category: item.category,
        location: item.location,
        description: item.description,
        purchaseDate: item.purchaseDate,
        purchasePrice: item.purchasePrice !== null ? String(item.purchasePrice) : "",
        status: item.status,
        lentTo: item.lentTo,
        lentDate: item.lentDate,
        tags: item.tags.join(", "),
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [item]);

  const set = (key: keyof typeof EMPTY_FORM) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const now = new Date().toISOString();
    const parsed: Item = {
      id: item?.id ?? generateId(),
      name: form.name.trim(),
      category: form.category,
      location: form.location.trim(),
      description: form.description.trim(),
      purchaseDate: form.purchaseDate,
      purchasePrice: form.purchasePrice ? Number(form.purchasePrice) : null,
      status: form.status,
      lentTo: form.lentTo.trim(),
      lentDate: form.lentDate,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      createdAt: item?.createdAt ?? now,
      updatedAt: now,
    };
    onSave(parsed);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white rounded-t-2xl">
          <h2 className="font-bold text-gray-800">{item ? "アイテムを編集" : "アイテムを追加"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
          <div>
            <label className="form-label">アイテム名 <span className="text-red-500">*</span></label>
            <input type="text" value={form.name} onChange={set("name")} className="form-input" placeholder="例: MacBook Pro" required />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">カテゴリー</label>
              <select value={form.category} onChange={set("category")} className="form-input">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">ステータス</label>
              <select value={form.status} onChange={set("status")} className="form-input">
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="form-label">保管場所</label>
            <input type="text" value={form.location} onChange={set("location")} className="form-input" placeholder="例: クローゼット、本棚1段目" />
          </div>

          <div>
            <label className="form-label">説明</label>
            <textarea value={form.description} onChange={set("description")} className="form-input resize-none" rows={2} placeholder="メモや特記事項など" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">購入日</label>
              <input type="date" value={form.purchaseDate} onChange={set("purchaseDate")} className="form-input" />
            </div>
            <div>
              <label className="form-label">購入価格 (円)</label>
              <input type="number" value={form.purchasePrice} onChange={set("purchasePrice")} className="form-input" placeholder="0" min="0" />
            </div>
          </div>

          {form.status === "貸出中" && (
            <div className="grid grid-cols-2 gap-3 p-3 bg-amber-50 rounded-xl">
              <div>
                <label className="form-label">貸出先</label>
                <input type="text" value={form.lentTo} onChange={set("lentTo")} className="form-input" placeholder="名前" />
              </div>
              <div>
                <label className="form-label">貸出日</label>
                <input type="date" value={form.lentDate} onChange={set("lentDate")} className="form-input" />
              </div>
            </div>
          )}

          <div>
            <label className="form-label">タグ (カンマ区切り)</label>
            <input type="text" value={form.tags} onChange={set("tags")} className="form-input" placeholder="例: お気に入り, 重要, 季節もの" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">キャンセル</button>
            <button type="submit" className="btn-primary flex-1">{item ? "保存" : "追加"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
