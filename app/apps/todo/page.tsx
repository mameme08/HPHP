// app/apps/todo/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

const STORAGE_KEY = "three_todo_items_v1";

export default function TodoPage() {
  const [todos, setTodos] = useState<TodoItem[]>([]);

  // ローカルストレージからデータを読み込む
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTodos(parsed);
      } catch (error) {
        console.error("Failed to parse saved todos:", error);
      }
    } else {
      // 初期データ（空の3つ）
      setTodos([
        { id: "1", text: "", done: false },
        { id: "2", text: "", done: false },
        { id: "3", text: "", done: false },
      ]);
    }
  }, []);

  // ローカルストレージに保存する
  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
  }, [todos]);

  const handleTextChange = (id: string, text: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    );
  };

  const toggleDone = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    );
  };

  const resetChecks = () => {
    setTodos((prev) => prev.map((todo) => ({ ...todo, done: false })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 text-slate-100 relative">
      {/* 背景装飾 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="relative z-10">
        {/* ヘッダー */}
        <header className="sticky top-0 z-50 bg-slate-950/60 backdrop-blur-xl border-b border-purple-900/30 shadow-lg shadow-purple-900/10">
          <div className="container mx-auto px-4 py-5">
            <Link
              href="/"
              className="text-slate-300 hover:text-amber-300 transition-colors inline-block mb-3 text-sm font-medium"
            >
              ← ホームに戻る
            </Link>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              今日やることは3つだけ
            </h1>
          </div>
        </header>

        {/* メインコンテンツ */}
        <main className="container mx-auto px-4 py-12 max-w-3xl">
          <div className="bg-gradient-to-br from-slate-800/40 via-indigo-900/20 to-purple-900/20 rounded-2xl p-8 border border-purple-900/30 backdrop-blur-sm shadow-2xl relative overflow-hidden">
            {/* 内側のグロー効果 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="space-y-4 mb-8">
                {todos.map((todo, index) => (
                  <div
                    key={todo.id}
                    className="flex items-center gap-4 p-5 bg-slate-800/30 hover:bg-slate-800/50 rounded-lg border border-purple-900/30 hover:border-purple-700/50 shadow-lg hover:shadow-xl transition-all backdrop-blur-sm"
                  >
                    <button
                      onClick={() => toggleDone(todo.id)}
                      className={`w-7 h-7 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        todo.done
                          ? "bg-emerald-500 border-emerald-500 shadow-md shadow-emerald-500/30"
                          : "border-slate-500 hover:border-emerald-400 bg-slate-700/50 hover:bg-emerald-500/20"
                      }`}
                      aria-label={`項目${index + 1}を${todo.done ? "未完了" : "完了"}にする`}
                    >
                      {todo.done && (
                        <svg
                          className="w-5 h-5 text-white"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M5 13l4 4L19 7"></path>
                        </svg>
                      )}
                    </button>
                    <input
                      type="text"
                      value={todo.text}
                      onChange={(e) => handleTextChange(todo.id, e.target.value)}
                      placeholder={`やること ${index + 1}`}
                      className={`flex-1 bg-transparent text-slate-200 placeholder-slate-500 text-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-800 rounded px-3 py-2 ${
                        todo.done ? "line-through text-slate-500" : ""
                      }`}
                      disabled={todo.done}
                    />
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mb-6">
                <button
                  onClick={resetChecks}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white rounded-lg font-medium transition-all shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/40 hover:scale-105"
                >
                  今日のチェックをリセット
                </button>
              </div>

              <div className="border-t border-purple-900/30 pt-6">
                <p className="text-sm text-slate-400 leading-relaxed">
                  ⚠️ この端末のブラウザ内だけに保存されます。
                  <br />
                  他の端末やブラウザでは表示されません。ブラウザのデータを削除すると内容も消えます。
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
