export type Category =
  | "衣類"
  | "電子機器"
  | "本・漫画"
  | "スポーツ用品"
  | "キッチン用品"
  | "家具・インテリア"
  | "趣味・コレクション"
  | "その他";

export type ItemStatus = "所有中" | "貸出中" | "紛失" | "処分済";

export interface Item {
  id: string;
  name: string;
  category: Category;
  location: string;
  description: string;
  purchaseDate: string;
  purchasePrice: number | null;
  status: ItemStatus;
  lentTo: string;
  lentDate: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export const CATEGORIES: Category[] = [
  "衣類",
  "電子機器",
  "本・漫画",
  "スポーツ用品",
  "キッチン用品",
  "家具・インテリア",
  "趣味・コレクション",
  "その他",
];

export const STATUSES: ItemStatus[] = ["所有中", "貸出中", "紛失", "処分済"];

export const STATUS_COLORS: Record<ItemStatus, string> = {
  所有中: "bg-emerald-100 text-emerald-700",
  貸出中: "bg-amber-100 text-amber-700",
  紛失: "bg-red-100 text-red-700",
  処分済: "bg-gray-100 text-gray-500",
};

export const CATEGORY_ICONS: Record<Category, string> = {
  衣類: "👗",
  電子機器: "💻",
  "本・漫画": "📚",
  スポーツ用品: "⚽",
  キッチン用品: "🍳",
  "家具・インテリア": "🛋️",
  "趣味・コレクション": "🎨",
  その他: "📦",
};
