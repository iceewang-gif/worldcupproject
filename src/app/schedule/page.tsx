"use client";

import { useMemo, useState } from "react";
import scheduleData from "../../lib/data/schedule.json";
import MatchCard, { type Match } from "../../components/MatchCard";

const matches = scheduleData.matches as Match[];

const stages = ["全部", "小组赛", "32强淘汰赛", "16强", "1/4决赛", "半决赛", "三四名决赛", "决赛"];

function groupByDate(items: Match[]) {
  const map = new Map<string, Match[]>();
  items.forEach((m) => {
    const d = new Date(m.datetime);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(m);
  });
  return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
}

function formatDateHeader(key: string) {
  const d = new Date(key);
  const weekday = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][d.getDay()];
  return `${d.getMonth() + 1}月${d.getDate()}日 ${weekday}`;
}

function isTodayKey(key: string) {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return key === today;
}

export default function SchedulePage() {
  const [activeStage, setActiveStage] = useState("全部");

  const filtered = useMemo(() => {
    return activeStage === "全部"
      ? matches
      : matches.filter((m) => m.stage === activeStage);
  }, [activeStage]);

  const grouped = useMemo(() => groupByDate(filtered), [filtered]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-yellow-200 mb-3">
          📅 2026世界杯完整赛程
        </h1>
        <p className="text-gray-400">
          2026年6月11日 - 7月19日 · 美国/加拿大/墨西哥 · 共104场比赛 · 时间为北京时间
        </p>
      </header>

      <div className="glass-card p-3 mb-6 flex flex-wrap gap-2">
        {stages.map((s) => (
          <button
            key={s}
            onClick={() => setActiveStage(s)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              activeStage === s
                ? "bg-yellow-400 text-black font-medium"
                : "bg-white/5 text-gray-300 hover:bg-white/10"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <p className="text-center text-gray-500 py-12">该阶段暂无比赛数据</p>
      ) : (
        <div className="space-y-8">
          {grouped.map(([dateKey, list]) => (
            <section key={dateKey}>
              <div className="flex items-center gap-3 mb-4">
                <h2
                  className={`text-xl font-semibold ${
                    isTodayKey(dateKey) ? "text-yellow-300" : "text-gray-200"
                  }`}
                >
                  {formatDateHeader(dateKey)}
                </h2>
                {isTodayKey(dateKey) && (
                  <span className="text-xs px-2 py-0.5 rounded bg-yellow-400/20 text-yellow-300 border border-yellow-400/40">
                    今日
                  </span>
                )}
                <span className="text-xs text-gray-500">· {list.length}场</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {list.map((m) => (
                  <MatchCard key={m.id} match={m} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500 mt-10 text-center">
        ⚠️ 赛程以 FIFA 官方公告为准，本页面数据可能滞后于官方调整。
      </p>
    </div>
  );
}
