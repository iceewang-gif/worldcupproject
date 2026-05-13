import Link from "next/link";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/links", label: "观赛平台" },
  { href: "/schedule", label: "赛程表" },
  { href: "/live", label: "实时比分" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-black/40 border-b border-yellow-500/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">⚽</span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">
              2026 足球观赛指南
            </span>
            <span className="text-[10px] sm:text-xs text-gray-400 font-normal">
              2026 Football Viewing Guide
            </span>
          </span>
        </Link>
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="px-3 py-2 text-sm text-gray-200 hover:text-yellow-400 hover:bg-white/5 rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <details className="md:hidden relative">
          <summary className="list-none cursor-pointer p-2 text-gray-200 hover:text-yellow-400">
            <span className="block w-6 h-0.5 bg-current mb-1.5" />
            <span className="block w-6 h-0.5 bg-current mb-1.5" />
            <span className="block w-6 h-0.5 bg-current" />
          </summary>
          <ul className="absolute right-0 mt-2 w-44 glass-card p-2 space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block px-3 py-2 text-sm text-gray-200 hover:text-yellow-400 hover:bg-white/5 rounded-md"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </nav>
    </header>
  );
}
