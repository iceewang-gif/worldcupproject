export type Match = {
  id: number;
  stage: string;
  group?: string;
  datetime: string;
  venue: string;
  home: string;
  away: string;
};

function formatTime(iso: string) {
  const d = new Date(iso);
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  return `${hh}:${mm}`;
}

function isToday(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

function isLive(iso: string) {
  const start = new Date(iso).getTime();
  const now = Date.now();
  return now >= start && now <= start + 2 * 60 * 60 * 1000;
}

export default function MatchCard({ match }: { match: Match }) {
  const today = isToday(match.datetime);
  const live = isLive(match.datetime);
  return (
    <div
      className={`glass-card p-4 sm:p-5 transition-colors ${
        today ? "border-yellow-400/60 gold-glow" : ""
      }`}
    >
      <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
          {match.stage}
          {match.group ? ` · ${match.group}组` : ""}
        </span>
        <div className="flex items-center gap-2">
          {live && (
            <span className="pulse-live flex items-center gap-1 text-red-400">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
              LIVE
            </span>
          )}
          <time>{formatTime(match.datetime)}</time>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 text-right">
          <div className="text-base sm:text-lg font-semibold text-gray-100">
            {match.home}
          </div>
        </div>
        <div className="px-3 py-1 rounded bg-black/40 border border-yellow-400/20 text-yellow-300 text-sm font-bold">
          VS
        </div>
        <div className="flex-1 text-left">
          <div className="text-base sm:text-lg font-semibold text-gray-100">
            {match.away}
          </div>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-3 text-center">📍 {match.venue}</p>
    </div>
  );
}
