import { getDb } from "./mongodb";

type ClickDoc = { _id: string; count: number };

async function collection() {
  const db = await getDb();
  return db ? db.collection<ClickDoc>("clicks") : null;
}

export async function incrementClick(linkId: string) {
  const col = await collection();
  if (!col) return;
  await col.updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
}

/** 링크 id → 클릭 수. DB가 없거나 오류가 나면 빈 객체 */
export async function getClickCounts(): Promise<Record<string, number>> {
  try {
    const col = await collection();
    if (!col) return {};
    const docs = await col.find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (err) {
    console.error("클릭 수 조회 실패:", err);
    return {};
  }
}
