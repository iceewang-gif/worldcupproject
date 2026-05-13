"use client";

import { useMemo, useState } from "react";
import linksData from "../../lib/data/links.json";
import LinkCard, { type Platform } from "../../components/LinkCard";

const platforms = linksData.platforms as Platform[];

const filterTags = ["全部", "免费", "持权转播", "中国大陆", "英语", "西班牙语", "中文"];

export default function LinksPage() {
  const [activeTag, setActiveTag] = useState("全部");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return platforms.filter((p) => {
      const matchTag = activeTag === "全部" || p.tags.includes(activeTag);
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.desc.toLowerCase().includes(search.toLowerCase()) ||
        p.region.toLowerCase().includes(search.toLowerCase());
      return matchTag && matchSearch;
    });
  }, [activeTag, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-yellow-200 mb-3">
          📺 观赛平台一览
        </h1>
        <p className="text-gray-400">
          各国家/地区合法转播平台一览，部分平台需对应地区IP访问。
        </p>
      </header>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜索平台/地区..."
          className="flex-1 px-4 py-2 rounded-lg bg-black/40 border border-white/10 text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-yellow-400/50"
        />
        <div className="flex flex-wrap gap-2">
          {filterTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                activeTag === tag
                  ? "bg-yellow-400 text-black font-medium"
                  : "bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-12">未找到匹配的平台</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <LinkCard key={p.id} platform={p} />
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500 mt-8 text-center">
        ⚠️ 本站仅整理公开可查的转播平台信息，请通过合法渠道观看赛事内容。
      </p>
    </div>
  );
}
