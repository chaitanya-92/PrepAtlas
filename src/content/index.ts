import modules from './number-series.json';
import curriculum from './curriculum.json';
import questions from './practice.json';
export {modules,curriculum,questions};
export const concepts=modules.flatMap(m=>m.concepts);
export type Concept=(typeof concepts)[number];
export type Question=(typeof questions)[number];
