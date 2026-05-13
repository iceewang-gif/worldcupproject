export default function Footer() {
  return (
    <footer className="mt-16 border-t border-yellow-500/10 bg-black/30 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-sm text-gray-400 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p>⚽ 2026 足球观赛指南 · 个人学习项目</p>
          <p className="text-xs">本站仅做合法转播平台导航，不存储或转发任何赛事内容</p>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed border-t border-white/5 pt-3">
          非官方球迷项目。本网站与 FIFA、FIFA World Cup 26™、各国家队及官方转播方无隶属、赞助、授权或背书关系。赛程、比分及相关信息仅供参考，请以官方发布为准。
        </p>
      </div>
    </footer>
  );
}
