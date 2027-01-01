import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

// 클릭 수가 요청마다 최신이 되도록 동적 렌더링
export const dynamic = "force-dynamic";

export default async function Home() {
  const counts = await getClickCounts();
  const hasDb = Boolean(process.env.MONGODB_URI);

  return (
    <main className="mx-auto flex w-full max-w-md flex-col items-center px-5 pb-16 pt-16 sm:pt-20">
      <ThemeToggle />
      <ProfileHeader name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />
      <ul className="mt-8 flex w-full flex-col gap-3">
        {profile.links.map((link) => (
          <li key={link.id} className="group relative">
            {/* 다음 카드로 이어지는 줄기. 마지막 카드에서 끝남 */}
            <span
              aria-hidden="true"
              className="absolute -bottom-3 -top-3 left-0 w-0.5 bg-emerald-300 group-last:hidden dark:bg-emerald-800"
            />
            <LinkCard
              id={link.id}
              title={link.title}
              url={link.url}
              clicks={hasDb ? (counts[link.id] ?? 0) : undefined}
            />
          </li>
        ))}
      </ul>
      <footer className="mt-12 text-xs text-gray-400 dark:text-gray-500">🌳 링크나무</footer>
    </main>
  );
}
