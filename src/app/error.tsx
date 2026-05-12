"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
      <div className="text-4xl mb-4">⚠️</div>
      <p className="text-gray-200 mb-3">出错了，球哥稍后再试</p>
      <button
        onClick={reset}
        className="px-4 py-2 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300"
      >
        重新加载
      </button>
    </div>
  );
}
