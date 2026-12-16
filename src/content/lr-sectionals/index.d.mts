import type { ExamQuestion } from '../cet-exam.mjs';
export type SectionalItem = ExamQuestion & { skill: string; sourceId?: string };
export type LRSectional = {
  number: number;
  mode: string;
  cet: boolean;
  phase: string;
  minutes: number;
  target: number;
  questions: SectionalItem[];
  pyqs: number;
};
export function sectionalPapers(): LRSectional[];
