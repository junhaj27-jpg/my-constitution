import type {Answers,Question} from '../types';
export function missingQuestions<T extends string>(qs:Question<T>[],answers:Answers){return qs.filter(q=>answers[q.id]==null).map(q=>q.id)}
export function scoreQuestions<T extends string>(qs:Question<T>[],answers:Answers,types:readonly T[]){
 const raw=Object.fromEntries(types.map(t=>[t,0])) as Record<T,number>; const max=Object.fromEntries(types.map(t=>[t,0])) as Record<T,number>;
 qs.forEach(q=>{const value=q.reverse?6-answers[q.id]:answers[q.id];types.forEach(t=>{raw[t]+=(value-1)*q.weights[t];max[t]+=4*q.weights[t]})});
 return Object.fromEntries(types.map(t=>[t,max[t]?Math.round(raw[t]/max[t]*1000)/10:0])) as Record<T,number>;
}
export function percentages<T extends string>(scores:Record<T,number>,types:readonly T[]){const sum=types.reduce((a,t)=>a+scores[t],0);return Object.fromEntries(types.map(t=>[t,sum?Math.round(scores[t]/sum*1000)/10:25])) as Record<T,number>}
export function rank<T extends string>(scores:Record<T,number>,threshold:number){const sorted=(Object.entries(scores) as [T,number][]).sort((a,b)=>b[1]-a[1]);return {sorted,mixed:sorted[0][1]-sorted[1][1]<threshold,top:sorted[0][0]}}
export function scoreByCategory<T extends string>(qs:Question<T>[],answers:Answers,types:readonly T[],categories:readonly string[]){
 const categoryScores=Object.fromEntries(categories.map(c=>[c,scoreQuestions(qs.filter(q=>q.category===c),answers,types)])) as Record<string,Record<T,number>>;
 const final=Object.fromEntries(types.map(t=>[t,Math.round(categories.reduce((sum,c)=>sum+categoryScores[c][t],0)/categories.length*10)/10])) as Record<T,number>;
 return {categoryScores,final};
}
