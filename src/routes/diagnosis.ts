import { Router, Request, Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import { DiagnosisService } from '../services/DiagnosisService';
import { Questionnaire, DiagnosisRequest } from '../types/questionnaire';

const router = Router();
const diagnosisService = new DiagnosisService();

/**
 * 설문지 데이터를 파일에서 읽어오는 유틸리티 함수
 */
function loadQuestionnaire(filename: string): Questionnaire {
  const filePath = path.join(__dirname, '../../data', filename);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

/**
 * POST /api/diagnosis/sasang
 * 사상체질 진단
 */
router.post('/sasang', (req: Request, res: Response) => {
  try {
    const request: DiagnosisRequest = req.body;

    // 설문지 로드
    const questionnaire = loadQuestionnaire('sasang-questionnaire.json');

    // 진단 수행
    const result = diagnosisService.diagnose(questionnaire, request);

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error('사상체질 진단 실패:', error);
    const errorMessage =
      error instanceof Error ? error.message : '진단 중 오류가 발생했습니다.';
    res.status(400).json({
      success: false,
      error: errorMessage,
    });
  }
});

/**
 * POST /api/diagnosis/eight-constitution
 * 8체질 진단
 */
router.post('/eight-constitution', (req: Request, res: Response) => {
  try {
    const request: DiagnosisRequest = req.body;

    // 설문지 로드
    const questionnaire = loadQuestionnaire('eight-constitution-questionnaire.json');

    // 진단 수행
    const result = diagnosisService.diagnose(questionnaire, request);

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error('8체질 진단 실패:', error);
    const errorMessage =
      error instanceof Error ? error.message : '진단 중 오류가 발생했습니다.';
    res.status(400).json({
      success: false,
      error: errorMessage,
    });
  }
});

/**
 * POST /api/diagnosis/validate
 * 응답 유효성 검증
 */
router.post('/validate', (req: Request, res: Response) => {
  try {
    const { type, answers } = req.body;

    if (!type || !['sasang', 'eight-constitution'].includes(type)) {
      return res.status(400).json({
        success: false,
        error: '유효하지 않은 체질 타입입니다.',
      });
    }

    const filename =
      type === 'sasang'
        ? 'sasang-questionnaire.json'
        : 'eight-constitution-questionnaire.json';

    const questionnaire = loadQuestionnaire(filename);

    // 간단한 유효성 검증
    const questionIds = new Set(questionnaire.questions.map((q) => q.id));
    const answeredIds = new Set(answers.map((a: any) => a.questionId));

    const missingQuestions = Array.from(questionIds).filter(
      (id) => !answeredIds.has(id)
    );

    if (missingQuestions.length > 0) {
      return res.json({
        success: false,
        valid: false,
        missingQuestions,
        message: `${missingQuestions.length}개의 문항에 대한 응답이 없습니다.`,
      });
    }

    res.json({
      success: true,
      valid: true,
      message: '모든 응답이 유효합니다.',
    });
  } catch (error) {
    console.error('응답 검증 실패:', error);
    res.status(400).json({
      success: false,
      error: '응답 검증 중 오류가 발생했습니다.',
    });
  }
});

export default router;
