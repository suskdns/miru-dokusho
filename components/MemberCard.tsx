"use client";

import { Item, STATUS_COLORS, CATEGORY_ICONS } from "@/lib/types";

interface ItemCardProps {
  item: Item;
  onEdit: (item: Item) => void;
  onDelete: (id: string) => void;
}

export default function ItemCard({ item, onEdit, onDelete }: ItemCardProps) {
  return (
    <div className="item-card group">
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-2xl flex-shrink-0">{CATEGORY_ICONS[item.category]}</span>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-800 text-sm truncate">{item.name}</h3>
              <p className="text-xs text-gray-400">{item.category}</p>
            </div>
          </div>
          <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[item.status]}`}>
            {item.status}
          </span>
        </div>

        {item.description && (
          <p className="text-xs text-gray-500 mb-2 line-clamp-2">{item.description}</p>
        )}

        <div className="space-y-1 mb-3">
          {item.location && (
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="truncate">{item.location}</span>
            </div>
          )}
          {item.status === "貸出中" && item.lentTo && (
            <div className="flex items-center gap-1.5 text-xs text-amber-600">
              <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="truncate">{item.lentTo}に貸出中</span>
            </div>
          )}
          {item.purchasePrice !== null && (
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>¥{item.purchasePrice.toLocaleString()}</span>
            </div>
          )}
        </div>

        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {item.tags.map((tag) => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-md">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2 pt-2 border-t border-gray-50">
          <button
            onClick={() => onEdit(item)}
            className="flex-1 text-xs text-brand-600 hover:text-brand-700 font-medium py-1 hover:bg-brand-50 rounded-lg transition-colors"
          >
            編集
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="flex-1 text-xs text-red-500 hover:text-red-600 font-medium py-1 hover:bg-red-50 rounded-lg transition-colors"
          >
            削除
          </button>
        </div>
      </div>
    </div>
  );
}
