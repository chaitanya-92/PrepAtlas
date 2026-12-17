import { questionById } from './index';
import { sectionalPapers, type LRSectional } from './lr-sectionals/index.mjs';
import forms from './sectional-forms.json';
import pattern from './cet-pattern.json';

export const subjects = { LR: 'Logical Reasoning', VARC: 'VARC', Quant: 'Quantitative Aptitude' };
export type SubjectKey = keyof typeof subjects;

function build(code: 'Quant' | 'VARC'): LRSectional[] {
  const subject = subjects[code];
  const pace = pattern.sections.find((s) => s.subject === subject)!.trainingMinutes;
  return forms[code].map((ids, i) => {
    const number = i + 1,
      cet = i < 20;
    const questions = ids.map((id) => {
      const q = questionById.get(id);
      if (!q) throw new Error('Missing ' + code + ' question ' + id);
      return { ...q, subject, skill: q.type };
    });
    return {
      number,
      mode: code + ' sectional ' + String(number).padStart(2, '0'),
      cet,
      questions,
      phase: i < 5 ? 'Baseline' : cet ? 'Exam pace' : i < 30 ? 'Challenge' : 'Time pressure',
      minutes: pace + (i < 5 ? 4 : i < 30 ? 0 : -3),
      target: i < 5 ? 30 : cet ? 33 : 35,
      pyqs: 0,
    };
  });
}
export const series = { LR: sectionalPapers(), VARC: build('VARC'), Quant: build('Quant') };
export const allSectionals = Object.values(series).flat();
