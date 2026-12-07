import data from './lr-shortcuts.json';
import {concepts,curriculum} from './index';
import type {RecallCard} from './daily-revision.mjs';
export const lrShortcuts=data;
export const lrChapters=curriculum.find(s=>s.title==='Logical Reasoning')!.chapters;
export const lrLessonShortcuts=concepts.filter(c=>c.subject==='Logical Reasoning');
export type LRShortcut=(typeof lrShortcuts)[number];
export const lrShortcutCards:RecallCard[]=lrShortcuts.map(s=>({id:'lr-shortcut:'+s.id,title:s.question,answer:s.answer,detail:s.rule+' · '+s.trap,block:'reasoning'}));
