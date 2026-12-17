import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { getMockCatalog } from './src/content/mock-series-bank';
import { series } from './src/content/subject-sectionals';

// Choose the reserved forms once per production build. Browsers only need
// their ordered references, not a second copy of the question bank.
function createPaperIndex() {
  const mocks = getMockCatalog();
  if (mocks.reason || mocks.papers.length !== 40) throw Error(mocks.reason || 'Incomplete mock series');
  const reserved = new Set(mocks.papers.flatMap((p) => p.questions.map((q) => q.id)));
  for (const papers of [series.VARC, series.Quant]) {
    const seen = new Set<string>();
    for (const paper of papers) {
      if (paper.questions.length !== 40) throw Error('Incomplete ' + paper.mode);
      for (const q of paper.questions) {
        if (
          seen.has(q.id) ||
          reserved.has(q.id) ||
          new Set(q.options).size !== 5 ||
          !q.options.includes(q.answer) ||
          !q.solution
        ) {
          throw Error('Invalid or repeated reference in ' + paper.mode + ': ' + q.id);
        }
        seen.add(q.id);
      }
    }
    if (seen.size !== 1600) throw Error('Incomplete sectional bank');
  }
  return { ...mocks, papers: mocks.papers.map((p) => ({ ...p, questions: p.questions.map((q) => q.id) })) };
}

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  clearScreen: false,
  define: command === 'build' && !isPreview ? { __PA_CATALOG__: JSON.stringify(createPaperIndex()) } : {},
}));
