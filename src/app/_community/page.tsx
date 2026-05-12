"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type PostSummary = {
  id: number;
  nickname: string;
  title: string;
  content: string;
  createdAt: string;
  _count: { comments: number };
};

function formatTime(iso: string) {
  const d = new Date(iso);
  const now = Date.now();
  const diff = (now - d.getTime()) / 1000;
  if (diff < 60) return "刚刚";
  if (diff < 3600) return `${Math.floor(diff / 60)}分钟前`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}小时前`;
  return d.toLocaleDateString("zh-CN");
}

export default function CommunityPage() {
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ nickname: "", title: "", content: "" });
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/posts", { cache: "no-store" });
      const data = (await res.json()) as { posts: PostSummary[] };
      setPosts(data.posts);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "发帖失败");
        return;
      }
      setForm({ nickname: "", title: "", content: "" });
      setShowForm(false);
      load();
    } catch {
      setError("网络错误，请重试");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <header className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-yellow-200 mb-2">
            💬 球迷社区
          </h1>
          <p className="text-gray-400 text-sm">聊球、预测、互动</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="px-4 py-2 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition-colors"
        >
          {showForm ? "取消" : "发布新帖"}
        </button>
      </header>

      {showForm && (
        <form
          onSubmit={submit}
          className="glass-card p-5 mb-6 space-y-3"
        >
          <input
            type="text"
            placeholder="昵称"
            value={form.nickname}
            onChange={(e) => setForm({ ...form, nickname: e.target.value })}
            maxLength={30}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-yellow-400/50"
          />
          <input
            type="text"
            placeholder="标题"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            maxLength={100}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-yellow-400/50"
          />
          <textarea
            placeholder="说点什么..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            maxLength={5000}
            rows={5}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-yellow-400/50 resize-y"
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300 disabled:opacity-50"
            >
              {submitting ? "发布中..." : "发布"}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-center text-gray-400 py-12">加载中...</p>
      ) : posts.length === 0 ? (
        <div className="glass-card p-10 text-center text-gray-400">
          还没有人发帖，做第一个吧 ⚽
        </div>
      ) : (
        <ul className="space-y-3">
          {posts.map((p) => (
            <li key={p.id}>
              <Link
                href={`/community/${p.id}`}
                className="block glass-card p-4 hover:border-yellow-400/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="text-lg font-semibold text-yellow-200">
                    {p.title}
                  </h3>
                  <span className="text-xs text-gray-500 flex-shrink-0">
                    💬 {p._count.comments}
                  </span>
                </div>
                <p className="text-sm text-gray-400 line-clamp-2 mb-2">
                  {p.content}
                </p>
                <div className="text-xs text-gray-500 flex items-center gap-2">
                  <span>{p.nickname}</span>
                  <span>·</span>
                  <span>{formatTime(p.createdAt)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
