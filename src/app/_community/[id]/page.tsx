"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";

type Comment = {
  id: number;
  nickname: string;
  content: string;
  createdAt: string;
};

type Post = {
  id: number;
  nickname: string;
  title: string;
  content: string;
  createdAt: string;
  comments: Comment[];
};

function formatTime(iso: string) {
  return new Date(iso).toLocaleString("zh-CN");
}

export default function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ nickname: "", content: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);

  async function load() {
    const res = await fetch(`/api/posts/${id}`, { cache: "no-store" });
    if (res.status === 404) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    const data = (await res.json()) as { post: Post };
    setPost(data.post);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [id]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, postId: Number(id) }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "评论失败");
        return;
      }
      setForm({ nickname: form.nickname, content: "" });
      load();
    } catch {
      setError("网络错误，请重试");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <p className="text-center text-gray-400 py-20">加载中...</p>;
  }

  if (notFound || !post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-400 mb-4">帖子不存在</p>
        <Link href="/community" className="text-yellow-300 hover:text-yellow-200">
          ← 返回社区
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Link
        href="/community"
        className="text-sm text-gray-400 hover:text-yellow-300 mb-4 inline-block"
      >
        ← 返回社区
      </Link>

      <article className="glass-card p-6 mb-6">
        <h1 className="text-2xl font-bold text-yellow-200 mb-3">{post.title}</h1>
        <div className="text-xs text-gray-500 mb-4 flex items-center gap-2">
          <span>{post.nickname}</span>
          <span>·</span>
          <span>{formatTime(post.createdAt)}</span>
        </div>
        <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </p>
      </article>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-200">
          评论 ({post.comments.length})
        </h2>

        <form onSubmit={submit} className="glass-card p-4 space-y-3">
          <input
            type="text"
            placeholder="昵称"
            value={form.nickname}
            onChange={(e) => setForm({ ...form, nickname: e.target.value })}
            maxLength={30}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-yellow-400/50"
          />
          <textarea
            placeholder="说点什么..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            maxLength={1000}
            rows={3}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-yellow-400/50 resize-y"
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-1.5 rounded-lg bg-yellow-400 text-black text-sm font-semibold hover:bg-yellow-300 disabled:opacity-50"
            >
              {submitting ? "发送中..." : "评论"}
            </button>
          </div>
        </form>

        {post.comments.length === 0 ? (
          <p className="text-center text-gray-500 py-6">还没有评论，来抢沙发</p>
        ) : (
          <ul className="space-y-3">
            {post.comments.map((c) => (
              <li key={c.id} className="glass-card p-4">
                <div className="text-xs text-gray-500 mb-1.5 flex items-center gap-2">
                  <span className="text-yellow-300">{c.nickname}</span>
                  <span>·</span>
                  <span>{formatTime(c.createdAt)}</span>
                </div>
                <p className="text-sm text-gray-200 whitespace-pre-wrap">
                  {c.content}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
