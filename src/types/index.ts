export type SasangType='태양인'|'태음인'|'소양인'|'소음인';
export type SomaType='외배엽형'|'중배엽형'|'내배엽형';
export type Weights<T extends string> = Record<T,number>;
export interface Question<T extends string>{id:string;category:string;text:string;weights:Weights<T>;reverse?:boolean}
export interface BasicInfo{ageGroup:string;sex:string;height:string;weight:string;waist:string;bodyFat:string;muscleMass:string;systolic:string;diastolic:string;glucose:string;wrist:string}
export type Answers=Record<string,number>;
