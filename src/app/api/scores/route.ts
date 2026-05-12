import { fetchLiveMatches } from "../../../lib/football-api";

export async function GET() {
  const matches = await fetchLiveMatches();
  return Response.json({ matches });
}
