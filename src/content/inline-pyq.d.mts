import type {Question} from './index';
export type InlinePYQ={prompt:string;options:string[];answer:string;context?:string};
export type InlineBank=Record<string,InlinePYQ>;
export function inlinePYQKey(profile:string):string;
export function validateInline(q:Question|undefined,v:unknown):InlinePYQ|null;
export function inlineContent(q:Question,local?:InlineBank):InlinePYQ|null;
export function importInlineData(raw:string,bank:Map<string,Question>,previous?:InlineBank):{next:InlineBank;count:number};
export function readInlineData(storage:Pick<Storage,'getItem'>,profile:string):InlineBank;
