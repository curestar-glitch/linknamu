import { NextResponse } from "next/server";
import { incrementClick } from "@/lib/clicks";
import { profile } from "@/data/profile";

const validIds = new Set(profile.links.map((l) => l.id));

export async function POST(req: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await req.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청" }, { status: 400 });
  }

  // 등록된 링크만 집계 (임의 키로 DB가 오염되지 않도록)
  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  try {
    await incrementClick(linkId);
  } catch (err) {
    console.error("클릭 수 저장 실패:", err);
    return NextResponse.json({ error: "저장 실패" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
