export type LiveMatch = {
  id: number;
  status: "live" | "finished" | "upcoming";
  minute?: number;
  home: { name: string; score: number; flag?: string };
  away: { name: string; score: number; flag?: string };
  stage: string;
  venue: string;
  kickoff: string;
  events?: Array<{
    minute: number;
    type: "goal" | "yellow" | "red";
    team: "home" | "away";
    player: string;
  }>;
};

const MOCK_LIVE: LiveMatch[] = [
  {
    id: 9001,
    status: "live",
    minute: 67,
    home: { name: "巴西", score: 2 },
    away: { name: "阿根廷", score: 1 },
    stage: "小组赛 · F组",
    venue: "MetLife 体育场 (新泽西)",
    kickoff: new Date(Date.now() - 67 * 60 * 1000).toISOString(),
    events: [
      { minute: 12, type: "goal", team: "home", player: "维尼修斯" },
      { minute: 34, type: "yellow", team: "away", player: "德保罗" },
      { minute: 48, type: "goal", team: "away", player: "梅西" },
      { minute: 61, type: "goal", team: "home", player: "罗德里戈" },
    ],
  },
  {
    id: 9002,
    status: "upcoming",
    home: { name: "法国", score: 0 },
    away: { name: "德国", score: 0 },
    stage: "小组赛 · D组",
    venue: "SoFi 体育场 (洛杉矶)",
    kickoff: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 9003,
    status: "finished",
    home: { name: "西班牙", score: 3 },
    away: { name: "葡萄牙", score: 2 },
    stage: "小组赛 · E组",
    venue: "Mercedes-Benz 体育场 (亚特兰大)",
    kickoff: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
];

export async function fetchLiveMatches(): Promise<LiveMatch[]> {
  const apiKey = process.env.API_FOOTBALL_KEY;
  if (!apiKey) return MOCK_LIVE;

  try {
    const res = await fetch(
      "https://v3.football.api-sports.io/fixtures?live=all&league=1",
      {
        headers: { "x-apisports-key": apiKey },
        next: { revalidate: 30 },
      }
    );
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    return mapApiResponse(data);
  } catch (err) {
    console.error("[football-api] fallback to mock:", err);
    return MOCK_LIVE;
  }
}

function mapApiResponse(data: unknown): LiveMatch[] {
  type ApiFixture = {
    fixture: { id: number; date: string; status: { short: string; elapsed: number } };
    teams: { home: { name: string }; away: { name: string } };
    goals: { home: number | null; away: number | null };
    league: { round: string };
  };
  const raw = data as { response?: ApiFixture[] };
  if (!raw.response) return MOCK_LIVE;
  return raw.response.map((f) => ({
    id: f.fixture.id,
    status: f.fixture.status.short === "FT" ? "finished" : "live",
    minute: f.fixture.status.elapsed,
    home: { name: f.teams.home.name, score: f.goals.home ?? 0 },
    away: { name: f.teams.away.name, score: f.goals.away ?? 0 },
    stage: f.league.round,
    venue: "",
    kickoff: f.fixture.date,
  }));
}
