import {
  Questionnaire,
  DiagnosisRequest,
  DiagnosisResult,
  ConstitutionScores,
} from '../types/questionnaire';

/**
 * 체질 진단 서비스
 */
export class DiagnosisService {
  /**
   * 설문 응답을 기반으로 체질 진단
   */
  diagnose(questionnaire: Questionnaire, request: DiagnosisRequest): DiagnosisResult {
    // 1. 응답 유효성 검증
    this.validateAnswers(questionnaire, request);

    // 2. 각 체질별 점수 계산
    const scores = this.calculateScores(questionnaire, request);

    // 3. 백분율 계산
    const percentages = this.calculatePercentages(scores);

    // 4. 주 체질 결정
    const primaryTypeCode = this.determinePrimaryType(scores);
    const primaryType = questionnaire.constitutionTypes.find(
      (t) => t.code === primaryTypeCode
    );

    if (!primaryType) {
      throw new Error(`체질 정보를 찾을 수 없습니다: ${primaryTypeCode}`);
    }

    // 5. 결과 반환
    return {
      primaryType: primaryType.code,
      primaryTypeName: primaryType.name,
      scores,
      percentages,
      description: primaryType.description,
      characteristics: primaryType.characteristics,
      recommendations: this.getRecommendations(primaryType.code),
    };
  }

  /**
   * 응답 유효성 검증
   */
  private validateAnswers(questionnaire: Questionnaire, request: DiagnosisRequest): void {
    const { answers } = request;

    if (!answers || answers.length === 0) {
      throw new Error('응답이 없습니다.');
    }

    // 모든 문항에 대한 응답이 있는지 확인
    const questionIds = new Set(questionnaire.questions.map((q) => q.id));
    const answeredIds = new Set(answers.map((a) => a.questionId));

    for (const qid of questionIds) {
      if (!answeredIds.has(qid)) {
        throw new Error(`문항 ${qid}에 대한 응답이 없습니다.`);
      }
    }

    // 응답 값이 유효한 범위 내인지 확인
    const validValues = questionnaire.responseScale.options.map((o) => o.value);
    for (const answer of answers) {
      if (!validValues.includes(answer.value)) {
        throw new Error(
          `문항 ${answer.questionId}의 응답 값이 유효하지 않습니다: ${answer.value}`
        );
      }
    }
  }

  /**
   * 각 체질별 점수 계산
   */
  private calculateScores(
    questionnaire: Questionnaire,
    request: DiagnosisRequest
  ): ConstitutionScores {
    const scores: ConstitutionScores = {};

    // 모든 체질 타입 초기화
    for (const type of questionnaire.constitutionTypes) {
      scores[type.code] = 0;
    }

    // 각 응답에 대해 가중치 적용하여 점수 계산
    for (const answer of request.answers) {
      const question = questionnaire.questions.find((q) => q.id === answer.questionId);
      if (!question) {
        continue;
      }

      // 응답 값(1-5)에 체질별 가중치를 곱하여 점수 누적
      for (const [constitutionCode, weight] of Object.entries(question.weights)) {
        scores[constitutionCode] += answer.value * weight;
      }
    }

    return scores;
  }

  /**
   * 백분율 계산
   */
  private calculatePercentages(scores: ConstitutionScores): ConstitutionScores {
    const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
    const percentages: ConstitutionScores = {};

    for (const [code, score] of Object.entries(scores)) {
      percentages[code] = total > 0 ? Math.round((score / total) * 100 * 10) / 10 : 0;
    }

    return percentages;
  }

  /**
   * 주 체질 결정
   */
  private determinePrimaryType(scores: ConstitutionScores): string {
    let maxScore = -1;
    let primaryType = '';

    for (const [code, score] of Object.entries(scores)) {
      if (score > maxScore) {
        maxScore = score;
        primaryType = code;
      }
    }

    return primaryType;
  }

  /**
   * 체질별 권장사항 조회
   */
  private getRecommendations(
    constitutionCode: string
  ): DiagnosisResult['recommendations'] {
    // 사상체질 권장사항
    const sasangRecommendations: Record<string, DiagnosisResult['recommendations']> = {
      TY: {
        goodFoods: ['해산물', '채소', '포도', '자두', '메밀'],
        badFoods: ['기름진 음식', '육류', '따뜻한 음식'],
        lifestyle: [
          '과격한 운동 피하기',
          '스트레스 관리',
          '규칙적인 생활',
          '충분한 휴식',
        ],
      },
      TM: {
        goodFoods: ['소고기', '우유', '콩', '뿌리채소', '곡류'],
        badFoods: ['자극적인 음식', '찬 음식', '밀가루'],
        lifestyle: [
          '꾸준한 운동',
          '땀 흘리기',
          '체중 관리',
          '규칙적인 식사',
        ],
      },
      SY: {
        goodFoods: ['돼지고기', '해산물', '보리', '오이', '수박'],
        badFoods: ['기름진 음식', '매운 음식', '닭고기', '염소고기'],
        lifestyle: [
          '과식 피하기',
          '충분한 수분 섭취',
          '화 조절',
          '적당한 운동',
        ],
      },
      SM: {
        goodFoods: ['닭고기', '염소고기', '찹쌀', '사과', '따뜻한 음식'],
        badFoods: ['찬 음식', '생선회', '냉면', '팥'],
        lifestyle: [
          '몸 따뜻하게 하기',
          '과로 피하기',
          '소화에 신경 쓰기',
          '스트레스 관리',
        ],
      },
    };

    // 8체질 권장사항
    const eightConstitutionRecommendations: Record<
      string,
      DiagnosisResult['recommendations']
    > = {
      MY: {
        goodFoods: ['해산물', '채소', '과일', '잡곡', '현미'],
        badFoods: ['육류', '기름진 음식', '밀가루', '커피'],
        lifestyle: ['규칙적인 운동', '충분한 수면', '스트레스 관리'],
      },
      MM: {
        goodFoods: ['생선', '해산물', '채소', '과일', '견과류'],
        badFoods: ['소고기', '돼지고기', '닭고기', '밀가루'],
        lifestyle: ['명상', '요가', '가벼운 운동', '충분한 휴식'],
      },
      TY: {
        goodFoods: ['소고기', '돼지고기', '곡류', '야채', '과일'],
        badFoods: ['자극적인 음식', '매운 음식', '찬 음식'],
        lifestyle: ['규칙적인 식사', '적절한 운동', '체중 관리'],
      },
      TM: {
        goodFoods: ['육류', '곡류', '채소', '과일', '우유'],
        badFoods: ['생선', '해산물', '찬 음식', '자극적인 음식'],
        lifestyle: ['꾸준한 운동', '규칙적인 생활', '스트레스 관리'],
      },
      GY: {
        goodFoods: ['돼지고기', '생선', '해산물', '채소', '과일'],
        badFoods: ['닭고기', '염소고기', '매운 음식', '기름진 음식'],
        lifestyle: ['충분한 수분 섭취', '규칙적인 운동', '화 조절'],
      },
      GM: {
        goodFoods: ['생선', '해산물', '채소', '과일', '잡곡'],
        badFoods: ['육류', '기름진 음식', '자극적인 음식', '밀가루'],
        lifestyle: ['가벼운 운동', '충분한 휴식', '명상'],
      },
      SY: {
        goodFoods: ['닭고기', '육류', '곡류', '채소', '따뜻한 음식'],
        badFoods: ['생선', '해산물', '찬 음식', '빙과류'],
        lifestyle: ['몸 따뜻하게 하기', '규칙적인 운동', '충분한 수면'],
      },
      SM: {
        goodFoods: ['따뜻한 음식', '육류', '곡류', '채소', '과일'],
        badFoods: ['찬 음식', '생선회', '빙과류', '냉면'],
        lifestyle: ['보온', '적절한 운동', '스트레스 관리', '충분한 휴식'],
      },
    };

    return {
      ...sasangRecommendations[constitutionCode],
      ...eightConstitutionRecommendations[constitutionCode],
    };
  }
}
