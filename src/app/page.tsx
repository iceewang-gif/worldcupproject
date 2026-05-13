import Link from "next/link";
import linksData from "../lib/data/links.json";
import scheduleData from "../lib/data/schedule.json";
import MatchCard, { type Match } from "../components/MatchCard";
import LinkCard, { type Platform } from "../components/LinkCard";

const allMatches = scheduleData.matches as Match[];
const allPlatforms = linksData.platforms as Platform[];

function getUpcomingMatches(limit = 4): Match[] {
  const now = Date.now();
  return allMatches
    .filter((m) => new Date(m.datetime).getTime() >= now - 2 * 60 * 60 * 1000)
    .sort(
      (a, b) =>
        new Date(a.datetime).getTime() - new Date(b.datetime).getTime()
    )
    .slice(0, limit);
}

export default function Home() {
  const upcoming = getUpcomingMatches();
  const featured = allPlatforms.filter((p) => p.tags.includes("免费")).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <section className="text-center py-12 sm:py-16">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-sm">
          ⚡ 2026 年 6 月 11 日 · 2026 世界杯开赛
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-300 bg-clip-text text-transparent">
          面向球迷的非官方观赛信息整理
        </h1>
        <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto mb-10">
          央视未获本届转播权。本站整理公开可查的合法转播平台、赛程与比分信息，仅供球迷个人参考。
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/links"
            className="px-6 py-3 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition-colors gold-glow"
          >
            立即找直播 →
          </Link>
          <Link
            href="/schedule"
            className="px-6 py-3 rounded-lg border border-yellow-400/50 text-yellow-300 hover:bg-yellow-400/10 transition-colors"
          >
            查看赛程
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-12">
        {[
          { icon: "📺", title: "观赛平台", desc: "整理公开转播渠道", href: "/links" },
          { icon: "📅", title: "赛程参考", desc: "104 场比赛信息", href: "/schedule" },
          { icon: "⚡", title: "实时比分", desc: "即时跟踪", href: "/live" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="glass-card p-4 sm:p-6 hover:border-yellow-400/40 transition-colors group"
          >
            <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{item.icon}</div>
            <h3 className="text-base sm:text-lg font-semibold text-yellow-200 group-hover:text-yellow-300">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">{item.desc}</p>
          </Link>
        ))}
      </section>

      {upcoming.length > 0 && (
        <section className="mb-12">
          <div className="flex items-end justify-between mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-yellow-200">
              📅 即将开赛
            </h2>
            <Link
              href="/schedule"
              className="text-sm text-gray-400 hover:text-yellow-300"
            >
              查看全部 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcoming.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      <section className="mb-12">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-yellow-200">
            🆓 免费观赛推荐
          </h2>
          <Link
            href="/links"
            className="text-sm text-gray-400 hover:text-yellow-300"
          >
            更多平台 →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featured.map((p) => (
            <LinkCard key={p.id} platform={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
