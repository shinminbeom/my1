import { DiagnosisService } from './DiagnosisService';
import { Questionnaire, DiagnosisRequest } from '../types/questionnaire';

describe('DiagnosisService', () => {
  let service: DiagnosisService;
  let mockQuestionnaire: Questionnaire;

  beforeEach(() => {
    service = new DiagnosisService();

    // 간단한 테스트용 설문지 데이터
    mockQuestionnaire = {
      title: '테스트 설문지',
      description: '테스트용',
      version: '1.0',
      responseScale: {
        type: 'likert',
        options: [
          { value: 1, label: '전혀 아니다' },
          { value: 2, label: '아니다' },
          { value: 3, label: '보통이다' },
          { value: 4, label: '그렇다' },
          { value: 5, label: '매우 그렇다' },
        ],
      },
      constitutionTypes: [
        { code: 'A', name: '타입A', description: '타입A 설명' },
        { code: 'B', name: '타입B', description: '타입B 설명' },
      ],
      categories: [{ id: 'test', name: '테스트', description: '테스트 카테고리' }],
      questions: [
        {
          id: 1,
          category: 'test',
          text: '질문1',
          weights: { A: 5, B: 1 },
        },
        {
          id: 2,
          category: 'test',
          text: '질문2',
          weights: { A: 1, B: 5 },
        },
      ],
    };
  });

  describe('diagnose', () => {
    it('정상적인 진단 결과를 반환해야 함', () => {
      const request: DiagnosisRequest = {
        answers: [
          { questionId: 1, value: 5 },
          { questionId: 2, value: 1 },
        ],
      };

      const result = service.diagnose(mockQuestionnaire, request);

      expect(result).toBeDefined();
      expect(result.primaryType).toBe('A');
      expect(result.scores).toBeDefined();
      expect(result.percentages).toBeDefined();
    });

    it('응답이 없을 경우 에러를 발생시켜야 함', () => {
      const request: DiagnosisRequest = {
        answers: [],
      };

      expect(() => service.diagnose(mockQuestionnaire, request)).toThrow(
        '응답이 없습니다.'
      );
    });

    it('일부 문항에 대한 응답이 없을 경우 에러를 발생시켜야 함', () => {
      const request: DiagnosisRequest = {
        answers: [{ questionId: 1, value: 5 }],
      };

      expect(() => service.diagnose(mockQuestionnaire, request)).toThrow(
        '문항 2에 대한 응답이 없습니다.'
      );
    });

    it('유효하지 않은 응답 값일 경우 에러를 발생시켜야 함', () => {
      const request: DiagnosisRequest = {
        answers: [
          { questionId: 1, value: 10 },
          { questionId: 2, value: 3 },
        ],
      };

      expect(() => service.diagnose(mockQuestionnaire, request)).toThrow(
        '응답 값이 유효하지 않습니다'
      );
    });

    it('점수를 정확하게 계산해야 함', () => {
      const request: DiagnosisRequest = {
        answers: [
          { questionId: 1, value: 5 }, // A: 5*5=25, B: 5*1=5
          { questionId: 2, value: 3 }, // A: 3*1=3,  B: 3*5=15
        ],
      };

      const result = service.diagnose(mockQuestionnaire, request);

      // A: 25+3=28, B: 5+15=20
      expect(result.scores.A).toBe(28);
      expect(result.scores.B).toBe(20);
    });

    it('백분율을 정확하게 계산해야 함', () => {
      const request: DiagnosisRequest = {
        answers: [
          { questionId: 1, value: 5 },
          { questionId: 2, value: 5 },
        ],
      };

      const result = service.diagnose(mockQuestionnaire, request);

      // A: 5*5+5*1=30, B: 5*1+5*5=30, total=60
      // A: 30/60*100=50%, B: 30/60*100=50%
      expect(result.percentages.A).toBe(50);
      expect(result.percentages.B).toBe(50);
    });
  });
});
