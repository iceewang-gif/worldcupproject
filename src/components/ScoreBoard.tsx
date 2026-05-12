"use client";

import { useEffect, useState } from "react";
import type { LiveMatch } from "../lib/football-api";

function statusBadge(status: LiveMatch["status"], minute?: number) {
  if (status === "live") {
    return (
      <span className="pulse-live flex items-center gap-1.5 text-red-400 text-sm font-medium">
        <span className="w-2 h-2 rounded-full bg-red-400" />
        {minute ? `${minute}'` : "LIVE"}
      </span>
    );
  }
  if (status === "finished") {
    return <span className="text-sm text-gray-500">完场</span>;
  }
  return <span className="text-sm text-yellow-300">即将开始</span>;
}

function eventIcon(type: "goal" | "yellow" | "red") {
  if (type === "goal") return "⚽";
  if (type === "yellow") return "🟨";
  return "🟥";
}

function MatchRow({ match }: { match: LiveMatch }) {
  const isLive = match.status === "live";
  return (
    <div
      className={`glass-card p-5 ${isLive ? "border-red-500/40 gold-glow" : ""}`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-gray-400">{match.stage}</span>
        {statusBadge(match.status, match.minute)}
      </div>
      <div className="grid grid-cols-3 items-center gap-2">
        <div className="text-right">
          <div className="text-lg font-semibold text-gray-100">
            {match.home.name}
          </div>
        </div>
        <div className="text-center">
          {match.status === "upcoming" ? (
            <div className="text-sm text-gray-300">
              {new Date(match.kickoff).toLocaleString("zh-CN", {
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          ) : (
            <div className="text-3xl font-bold text-yellow-300">
              {match.home.score} <span className="text-gray-500 mx-1">-</span>{" "}
              {match.away.score}
            </div>
          )}
        </div>
        <div className="text-left">
          <div className="text-lg font-semibold text-gray-100">
            {match.away.name}
          </div>
        </div>
      </div>
      {match.events && match.events.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/5 space-y-1.5">
          {match.events.map((e, i) => (
            <div
              key={i}
              className={`flex items-center gap-2 text-xs ${
                e.team === "home" ? "justify-start" : "justify-end"
              }`}
            >
              <span className="text-gray-400">{e.minute}'</span>
              <span>{eventIcon(e.type)}</span>
              <span className="text-gray-300">{e.player}</span>
            </div>
          ))}
        </div>
      )}
      {match.venue && (
        <p className="text-xs text-gray-500 mt-3">📍 {match.venue}</p>
      )}
    </div>
  );
}

export default function ScoreBoard() {
  const [matches, setMatches] = useState<LiveMatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/scores", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { matches: LiveMatch[] };
      setMatches(data.matches);
      setLastUpdate(new Date());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "加载失败");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const timer = setInterval(load, 60_000);
    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return <p className="text-center text-gray-400 py-12">加载中...</p>;
  }

  const live = matches.filter((m) => m.status === "live");
  const upcoming = matches.filter((m) => m.status === "upcoming");
  const finished = matches.filter((m) => m.status === "finished");

  return (
    <div className="space-y-8">
      {error && (
        <div className="glass-card p-3 text-sm text-orange-300 border-orange-500/30">
          ⚠️ {error}（已显示缓存数据）
        </div>
      )}

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {lastUpdate
            ? `最后更新 ${lastUpdate.toLocaleTimeString("zh-CN")}`
            : ""}
          {" · 每60秒自动刷新"}
        </p>
        <button
          onClick={load}
          className="text-sm text-yellow-300 hover:text-yellow-200"
        >
          ↻ 立即刷新
        </button>
      </div>

      {live.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-red-300 mb-4 flex items-center gap-2">
            <span className="pulse-live w-2 h-2 rounded-full bg-red-400" />
            进行中 ({live.length})
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {live.map((m) => (
              <MatchRow key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      {upcoming.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-yellow-300 mb-4">
            即将开始 ({upcoming.length})
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {upcoming.map((m) => (
              <MatchRow key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      {finished.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-gray-300 mb-4">
            最近完场 ({finished.length})
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {finished.map((m) => (
              <MatchRow key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      {matches.length === 0 && (
        <p className="text-center text-gray-500 py-12">暂无比赛数据</p>
      )}
    </div>
  );
}
