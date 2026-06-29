"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Task,
  Priority,
  CATEGORIES,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
  loadTasks,
  saveTasks,
  createTask,
} from "@/lib/tasks";

type FilterStatus = "all" | "active" | "completed";
type FilterPriority = Priority | "all";

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
}

function isOverdue(dueDate: string, status: Task["status"]): boolean {
  if (!dueDate || status === "completed") return false;
  return new Date(dueDate) < new Date(new Date().toDateString());
}

const EMPTY_FORM = {
  title: "",
  description: "",
  priority: "medium" as Priority,
  category: "仕事",
  dueDate: "",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [filterPriority, setFilterPriority] = useState<FilterPriority>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  const updateTasks = (next: Task[]) => {
    setTasks(next);
    saveTasks(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    if (editingTask) {
      updateTasks(
        tasks.map((t) =>
          t.id === editingTask.id ? { ...editingTask, ...form } : t
        )
      );
      setEditingTask(null);
    } else {
      updateTasks([createTask(form), ...tasks]);
    }
    setForm(EMPTY_FORM);
    setShowForm(false);
  };

  const toggleStatus = (id: string) => {
    updateTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "active" ? "completed" : "active" }
          : t
      )
    );
  };

  const deleteTask = (id: string) => {
    updateTasks(tasks.filter((t) => t.id !== id));
  };

  const startEdit = (task: Task) => {
    setEditingTask(task);
    setForm({
      title: task.title,
      description: task.description,
      priority: task.priority,
      category: task.category,
      dueDate: task.dueDate,
    });
    setShowForm(true);
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
    setForm(EMPTY_FORM);
  };

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      if (filterStatus !== "all" && t.status !== filterStatus) return false;
      if (filterPriority !== "all" && t.priority !== filterPriority) return false;
      if (filterCategory !== "all" && t.category !== filterCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (!t.title.toLowerCase().includes(q) && !t.description.toLowerCase().includes(q))
          return false;
      }
      return true;
    });
  }, [tasks, filterStatus, filterPriority, filterCategory, searchQuery]);

  const activeCnt = tasks.filter((t) => t.status === "active").length;
  const completedCnt = tasks.filter((t) => t.status === "completed").length;

  return (
    <div className="min-h-screen">
      {/* ヘッダー */}
      <header className="bg-white/80 backdrop-blur-md border-b border-sakura-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              <span className="text-sakura-500">✓</span> タスク管理
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              未完了 <span className="text-sakura-600 font-semibold">{activeCnt}</span>
              件 / 完了 <span className="text-gray-500 font-semibold">{completedCnt}</span>件
            </p>
          </div>
          <button
            onClick={() => { setShowForm(true); setEditingTask(null); setForm(EMPTY_FORM); }}
            className="flex items-center gap-1.5 px-4 py-2 bg-sakura-500 hover:bg-sakura-600 text-white text-sm font-medium rounded-xl transition-colors shadow-sm"
          >
            <span className="text-base leading-none">+</span> タスク追加
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-5">
        {/* タスク追加/編集フォーム */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-lg border border-sakura-100 p-5">
            <h2 className="text-base font-semibold text-gray-700 mb-4">
              {editingTask ? "タスクを編集" : "新しいタスク"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="タスク名 *"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-300"
                required
                autoFocus
              />
              <textarea
                placeholder="詳細（任意）"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-300 resize-none"
              />
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">優先度</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}
                    className="w-full px-2 py-1.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-300"
                  >
                    <option value="high">高</option>
                    <option value="medium">中</option>
                    <option value="low">低</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">カテゴリ</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-300"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">期日</label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sakura-300"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-2 bg-sakura-500 hover:bg-sakura-600 text-white text-sm font-medium rounded-xl transition-colors"
                >
                  {editingTask ? "更新" : "追加"}
                </button>
                <button
                  type="button"
                  onClick={cancelForm}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm rounded-xl transition-colors"
                >
                  キャンセル
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 検索・フィルター */}
        <div className="bg-white/70 rounded-2xl border border-sakura-100 p-4 space-y-3">
          <input
            type="text"
            placeholder="タスクを検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sakura-300"
          />
          <div className="flex flex-wrap gap-2">
            {/* ステータスフィルター */}
            {(["all", "active", "completed"] as FilterStatus[]).map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3 py-1 text-xs rounded-full border font-medium transition-colors ${
                  filterStatus === s
                    ? "bg-sakura-500 text-white border-sakura-500"
                    : "bg-white text-gray-500 border-gray-200 hover:border-sakura-300"
                }`}
              >
                {s === "all" ? "すべて" : s === "active" ? "未完了" : "完了済み"}
              </button>
            ))}
            <span className="text-gray-200">|</span>
            {/* 優先度フィルター */}
            {(["all", "high", "medium", "low"] as FilterPriority[]).map((p) => (
              <button
                key={p}
                onClick={() => setFilterPriority(p)}
                className={`px-3 py-1 text-xs rounded-full border font-medium transition-colors ${
                  filterPriority === p
                    ? "bg-sakura-500 text-white border-sakura-500"
                    : "bg-white text-gray-500 border-gray-200 hover:border-sakura-300"
                }`}
              >
                {p === "all" ? "全優先度" : PRIORITY_LABELS[p]}
              </button>
            ))}
            <span className="text-gray-200">|</span>
            {/* カテゴリフィルター */}
            <button
              onClick={() => setFilterCategory("all")}
              className={`px-3 py-1 text-xs rounded-full border font-medium transition-colors ${
                filterCategory === "all"
                  ? "bg-sakura-500 text-white border-sakura-500"
                  : "bg-white text-gray-500 border-gray-200 hover:border-sakura-300"
              }`}
            >
              全カテゴリ
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilterCategory(c)}
                className={`px-3 py-1 text-xs rounded-full border font-medium transition-colors ${
                  filterCategory === c
                    ? "bg-sakura-500 text-white border-sakura-500"
                    : "bg-white text-gray-500 border-gray-200 hover:border-sakura-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* タスク一覧 */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-4xl mb-3">📋</p>
              <p className="text-base font-medium">
                {tasks.length === 0 ? "タスクがありません" : "条件に一致するタスクがありません"}
              </p>
              {tasks.length === 0 && (
                <p className="text-sm mt-1">「タスク追加」ボタンから追加しましょう</p>
              )}
            </div>
          ) : (
            filtered.map((task) => {
              const overdue = isOverdue(task.dueDate, task.status);
              return (
                <div
                  key={task.id}
                  className={`bg-white rounded-2xl border p-4 flex gap-3 items-start transition-all ${
                    task.status === "completed"
                      ? "border-gray-100 opacity-60"
                      : overdue
                      ? "border-red-200"
                      : "border-sakura-100 hover:border-sakura-200 hover:shadow-sm"
                  }`}
                >
                  {/* チェックボックス */}
                  <button
                    onClick={() => toggleStatus(task.id)}
                    className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                      task.status === "completed"
                        ? "bg-sakura-400 border-sakura-400"
                        : "border-gray-300 hover:border-sakura-400"
                    }`}
                  >
                    {task.status === "completed" && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>

                  {/* コンテンツ */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 flex-wrap">
                      <span
                        className={`text-sm font-medium ${
                          task.status === "completed" ? "line-through text-gray-400" : "text-gray-800"
                        }`}
                      >
                        {task.title}
                      </span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs border font-medium ${PRIORITY_COLORS[task.priority]}`}
                      >
                        {PRIORITY_LABELS[task.priority]}
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-500">
                        {task.category}
                      </span>
                    </div>
                    {task.description && (
                      <p className="text-xs text-gray-400 mt-1 truncate">{task.description}</p>
                    )}
                    {task.dueDate && (
                      <p className={`text-xs mt-1 ${overdue ? "text-red-500 font-medium" : "text-gray-400"}`}>
                        {overdue ? "⚠ 期限切れ: " : "期日: "}
                        {formatDate(task.dueDate)}
                      </p>
                    )}
                  </div>

                  {/* アクション */}
                  <div className="flex gap-1 flex-shrink-0">
                    <button
                      onClick={() => startEdit(task)}
                      className="p-1.5 text-gray-400 hover:text-sakura-500 hover:bg-sakura-50 rounded-lg transition-colors"
                      title="編集"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="削除"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {filtered.length > 0 && (
          <p className="text-center text-xs text-gray-400">
            {filtered.length}件表示中
          </p>
        )}
      </main>
    </div>
  );
}
