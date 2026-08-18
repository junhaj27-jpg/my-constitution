import {bmiStandards} from '../data/healthStandards'; import type {BasicInfo} from '../types';
export const calculateBMI=(height:number,weight:number)=>Math.round(weight/(height/100)**2*10)/10;
export const bmiLabel=(bmi:number)=>bmiStandards.find(x=>bmi<x.max)?.label??'비만 가능 범위';
export function healthFlags(i:BasicInfo){const f:string[]=[];const sys=+i.systolic,dia=+i.diastolic,g=+i.glucose,w=+i.waist;if((sys&&sys>=140)||(dia&&dia>=90))f.push('입력한 혈압이 높은 범위일 수 있습니다. 안정 후 재측정하고 의료 전문가와 상담하세요.');if(g&&g>=126)f.push('입력한 공복혈당이 높은 범위일 수 있습니다. 단일 값으로 판단하지 말고 재검사와 상담을 권합니다.');const limit=i.sex==='female'?85:90;if(w&&i.sex!=='none'&&w>=limit)f.push('허리둘레가 복부비만 위험 기준 이상일 수 있습니다. 전문가와 건강 위험을 확인하세요.');return f}
