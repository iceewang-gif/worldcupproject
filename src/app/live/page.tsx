import ScoreBoard from "../../components/ScoreBoard";

export default function LivePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-yellow-200 mb-3">
          ⚡ 实时比分（参考）
        </h1>
        <p className="text-gray-400">
          足球赛事比分跟踪 · 进球、红黄牌、比赛时间更新（数据来自第三方）
        </p>
      </header>
      <ScoreBoard />
      <p className="text-xs text-gray-500 mt-10 text-center">
        ⚠️ 当前为示例数据。配置 API_FOOTBALL_KEY 后将自动切换为真实接口。
      </p>
    </div>
  );
}
