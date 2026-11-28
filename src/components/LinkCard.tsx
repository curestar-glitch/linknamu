"use client";

type Props = {
  id: string;
  title: string;
  url: string;
  clicks?: number;
};

export default function LinkCard({ id, title, url, clicks }: Props) {
  const recordClick = () => {
    // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon 사용
    const body = new Blob([JSON.stringify({ linkId: id })], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/clicks", body)) {
      fetch("/api/clicks", { method: "POST", body, keepalive: true }).catch(() => {});
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      className="relative block w-full rounded-2xl border border-gray-200 bg-white px-12 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
    >
      {title}
      {clicks !== undefined && (
        <span
          aria-label={`클릭 ${clicks}회`}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 dark:text-gray-500"
        >
          {clicks.toLocaleString()}
        </span>
      )}
    </a>
  );
}
