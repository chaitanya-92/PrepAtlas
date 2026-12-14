type Counts=Record<string,Record<string,number>>;
type Shares=Record<string,string>;
export function primaryCounts(items:ReadonlyArray<{chapter:string;topic?:string|null}>):Counts;
export function practiceWeightage(curriculum:ReadonlyArray<{title:string;chapters:readonly string[]}>,counts:Counts):{
 sections:Shares;
 categories:Shares;
 chapterShares(category:string,topics:ReadonlyArray<{value:string;part?:string}>):{shares:Shares;unassigned:string|null};
 inSection(section:string,category:string,part:string):string;
};
