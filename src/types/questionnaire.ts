/**
 * 응답 척도 옵션
 */
export interface ResponseOption {
  value: number;
  label: string;
}

/**
 * 응답 척도 정의
 */
export interface ResponseScale {
  type: 'likert';
  options: ResponseOption[];
}

/**
 * 체질 타입 정의
 */
export interface ConstitutionType {
  code: string;
  name: string;
  description: string;
  characteristics?: string;
}

/**
 * 설문 카테고리
 */
export interface QuestionCategory {
  id: string;
  name: string;
  description: string;
}

/**
 * 설문 문항
 */
export interface Question {
  id: number;
  category: string;
  text: string;
  weights: Record<string, number>;
}

/**
 * 설문지 전체 구조
 */
export interface Questionnaire {
  title: string;
  description: string;
  version: string;
  responseScale: ResponseScale;
  constitutionTypes: ConstitutionType[];
  categories: QuestionCategory[];
  questions: Question[];
}

/**
 * 사용자 응답
 */
export interface Answer {
  questionId: number;
  value: number;
}

/**
 * 진단 요청
 */
export interface DiagnosisRequest {
  answers: Answer[];
}

/**
 * 체질별 점수
 */
export type ConstitutionScores = Record<string, number>;

/**
 * 진단 결과
 */
export interface DiagnosisResult {
  primaryType: string;
  primaryTypeName: string;
  scores: ConstitutionScores;
  percentages: ConstitutionScores;
  description: string;
  characteristics?: string;
  recommendations?: {
    goodFoods?: string[];
    badFoods?: string[];
    lifestyle?: string[];
  };
}

/**
 * 진단 응답
 */
export interface DiagnosisResponse {
  success: boolean;
  result?: DiagnosisResult;
  error?: string;
}
