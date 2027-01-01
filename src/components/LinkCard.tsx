"use client";

import ServiceIcon from "@/components/ServiceIcon";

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
    <div className="relative pl-7">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={recordClick}
        className="peer flex min-h-16 w-full items-center gap-4 rounded-xl border border-gray-300 bg-white px-4 py-3 font-medium transition-colors hover:border-emerald-700 focus-visible:border-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 active:bg-emerald-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-emerald-400 dark:focus-visible:border-emerald-400 dark:focus-visible:outline-emerald-400 dark:active:bg-gray-700"
      >
        <ServiceIcon id={id} title={title} />
        <span className="min-w-0 flex-1 break-keep break-words">{title}</span>
        {clicks !== undefined && (
          <span className="shrink-0 text-sm font-normal tabular-nums text-gray-600 dark:text-gray-300">
            <span className="sr-only">클릭 </span>
            {clicks.toLocaleString("ko-KR")}회
          </span>
        )}
      </a>
      {/* 줄기에서 카드로 뻗는 가지. 카드의 hover·focus 상태를 따라 색이 바뀜 */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 bottom-1/2 left-0 w-7 rounded-bl-2xl border-b-2 border-l-2 border-emerald-300 transition-colors peer-hover:border-emerald-700 peer-focus-visible:border-emerald-700 dark:border-emerald-800 dark:peer-hover:border-emerald-400 dark:peer-focus-visible:border-emerald-400"
      />
    </div>
  );
}
