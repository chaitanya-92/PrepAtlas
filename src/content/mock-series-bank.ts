import { practiceBanks, questionSets, concepts } from './index';
import { auditBank } from './global-integrity.mjs';
import { actualLRAudit } from './lr-quality';
import { buildMockSeries, type MockCatalog, type MockPaper } from './mock-series.mjs';
import pattern from './cet-pattern.json';
type PaperIndex = Omit<MockCatalog, 'papers'> & {
  papers: (Omit<MockPaper, 'questions'> & { questions: string[] })[];
};
declare const __PA_CATALOG__: PaperIndex;
let cache: MockCatalog | undefined;
export function getMockCatalog() {
  if (cache) return cache;
  const bank = practiceBanks.flatMap((b) =>
    b.questions.map((q) => ({ ...q, subject: b.subject, chapter: q.chapter || b.title })),
  );
  if (typeof __PA_CATALOG__ !== 'undefined') {
    const index = __PA_CATALOG__;
    const byId = new Map(bank.map((q) => [q.id, q]));
    cache = {
      ...index,
      papers: index.papers.map((p) => ({ ...p, questions: p.questions.map((id) => byId.get(id)!) })),
    };
  } else {
    const audit = auditBank(practiceBanks, concepts, questionSets);
    const blocked = [
      ...new Set([...actualLRAudit.blockedIds, ...audit.issues.filter((i) => i.blocking).map((i) => i.id)]),
    ];
    cache = buildMockSeries(bank, questionSets, pattern, blocked);
  }
  return cache;
}
let reserved: Set<string> | undefined;
export function reservedMockIds() {
  return (reserved ??= new Set(getMockCatalog().papers.flatMap((p) => p.questions.map((q) => q.id))));
}
export function ordinaryQuestions<T extends { id: string }>(rows: readonly T[]): T[] {
  const held = reservedMockIds();
  return rows.filter((q) => !held.has(q.id));
}
