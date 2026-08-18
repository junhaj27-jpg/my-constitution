import {render,screen} from '@testing-library/react';
import {describe,expect,it} from 'vitest';
import {sasangQuestions,SASANG_CATEGORIES,SASANG_MIXED_THRESHOLD} from '../data/sasangQuestions';
import {percentages,rank,scoreByCategory} from '../utils/scoring';
import App from '../App';
const types=['태양인','태음인','소양인','소음인'] as const;
describe('사상체질 설문 기능',()=>{
 it('제공된 28개 문항과 7개 영역을 데이터로 관리한다',()=>{expect(sasangQuestions).toHaveLength(28);expect(new Set(SASANG_CATEGORIES).size).toBe(7);expect(sasangQuestions[0].text).toBe('평소 새로운 일을 빠르게 시작하는 편이다.');expect(sasangQuestions[27].text).toBe('조금만 무리해도 쉽게 피로감을 느끼는 편이다.')});
 it('백분율 합계가 100이 된다',()=>{const answers=Object.fromEntries(sasangQuestions.map(q=>[q.id,4]));const scores=scoreByCategory(sasangQuestions,answers,types,SASANG_CATEGORIES).final;const result=percentages(scores,types);expect(Object.values(result).reduce((a,b)=>a+b,0)).toBeCloseTo(100,1)});
 it('7%p 미만 차이를 복합 경향으로 처리한다',()=>expect(rank({'태양인':27,'태음인':25,'소양인':24,'소음인':24},SASANG_MIXED_THRESHOLD).mixed).toBe(true));
 it('첫 화면에 비의료용 면책을 표시한다',()=>{render(<App/>);expect(screen.getByText(/공식 체질검사나 의료 진단을 대체하지 않으며/)).toBeInTheDocument()});
});
