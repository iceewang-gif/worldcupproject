export type Platform = {
  id: string;
  name: string;
  url: string;
  region: string;
  language: string;
  quality: string;
  price: string;
  desc: string;
  tags: string[];
};

export default function LinkCard({ platform }: { platform: Platform }) {
  const isFree = platform.tags.includes("免费");
  const isRightsHolder = platform.tags.includes("持权转播");
  return (
    <div className="glass-card p-5 flex flex-col gap-3 hover:border-yellow-400/40 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-yellow-200">{platform.name}</h3>
        <div className="flex gap-1 flex-shrink-0">
          {isRightsHolder && (
            <span className="text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
              持权
            </span>
          )}
          {isFree && (
            <span className="text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-300 border border-green-500/30">
              免费
            </span>
          )}
        </div>
      </div>
      <p className="text-sm text-gray-400 leading-relaxed">{platform.desc}</p>
      <dl className="grid grid-cols-2 gap-2 text-xs text-gray-300">
        <div>
          <dt className="text-gray-500">地区</dt>
          <dd>{platform.region}</dd>
        </div>
        <div>
          <dt className="text-gray-500">语言</dt>
          <dd>{platform.language}</dd>
        </div>
        <div>
          <dt className="text-gray-500">画质</dt>
          <dd>{platform.quality}</dd>
        </div>
        <div>
          <dt className="text-gray-500">资费</dt>
          <dd>{platform.price}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-1.5 mt-1">
        {platform.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10"
          >
            {tag}
          </span>
        ))}
      </div>
      <a
        href={platform.url}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="mt-2 text-center px-4 py-2 rounded-lg bg-yellow-400/90 hover:bg-yellow-300 text-black text-sm font-semibold transition-colors"
      >
        前往观看 →
      </a>
    </div>
  );
}
