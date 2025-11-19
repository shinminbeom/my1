import { Router, Request, Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import { Questionnaire } from '../types/questionnaire';

const router = Router();

/**
 * 설문지 데이터를 파일에서 읽어오는 유틸리티 함수
 */
function loadQuestionnaire(filename: string): Questionnaire {
  const filePath = path.join(__dirname, '../../data', filename);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

/**
 * GET /api/questionnaire/sasang
 * 사상체질 설문지 조회
 */
router.get('/sasang', (req: Request, res: Response) => {
  try {
    const questionnaire = loadQuestionnaire('sasang-questionnaire.json');
    res.json({
      success: true,
      data: questionnaire,
    });
  } catch (error) {
    console.error('사상체질 설문지 조회 실패:', error);
    res.status(500).json({
      success: false,
      error: '설문지를 불러오는 중 오류가 발생했습니다.',
    });
  }
});

/**
 * GET /api/questionnaire/eight-constitution
 * 8체질 설문지 조회
 */
router.get('/eight-constitution', (req: Request, res: Response) => {
  try {
    const questionnaire = loadQuestionnaire('eight-constitution-questionnaire.json');
    res.json({
      success: true,
      data: questionnaire,
    });
  } catch (error) {
    console.error('8체질 설문지 조회 실패:', error);
    res.status(500).json({
      success: false,
      error: '설문지를 불러오는 중 오류가 발생했습니다.',
    });
  }
});

/**
 * GET /api/questionnaire/sasang/categories
 * 사상체질 카테고리 목록 조회
 */
router.get('/sasang/categories', (req: Request, res: Response) => {
  try {
    const questionnaire = loadQuestionnaire('sasang-questionnaire.json');
    res.json({
      success: true,
      data: questionnaire.categories,
    });
  } catch (error) {
    console.error('카테고리 조회 실패:', error);
    res.status(500).json({
      success: false,
      error: '카테고리를 불러오는 중 오류가 발생했습니다.',
    });
  }
});

/**
 * GET /api/questionnaire/eight-constitution/categories
 * 8체질 카테고리 목록 조회
 */
router.get('/eight-constitution/categories', (req: Request, res: Response) => {
  try {
    const questionnaire = loadQuestionnaire('eight-constitution-questionnaire.json');
    res.json({
      success: true,
      data: questionnaire.categories,
    });
  } catch (error) {
    console.error('카테고리 조회 실패:', error);
    res.status(500).json({
      success: false,
      error: '카테고리를 불러오는 중 오류가 발생했습니다.',
    });
  }
});

/**
 * GET /api/questionnaire/sasang/constitution-types
 * 사상체질 타입 목록 조회
 */
router.get('/sasang/constitution-types', (req: Request, res: Response) => {
  try {
    const questionnaire = loadQuestionnaire('sasang-questionnaire.json');
    res.json({
      success: true,
      data: questionnaire.constitutionTypes,
    });
  } catch (error) {
    console.error('체질 타입 조회 실패:', error);
    res.status(500).json({
      success: false,
      error: '체질 타입을 불러오는 중 오류가 발생했습니다.',
    });
  }
});

/**
 * GET /api/questionnaire/eight-constitution/constitution-types
 * 8체질 타입 목록 조회
 */
router.get('/eight-constitution/constitution-types', (req: Request, res: Response) => {
  try {
    const questionnaire = loadQuestionnaire('eight-constitution-questionnaire.json');
    res.json({
      success: true,
      data: questionnaire.constitutionTypes,
    });
  } catch (error) {
    console.error('체질 타입 조회 실패:', error);
    res.status(500).json({
      success: false,
      error: '체질 타입을 불러오는 중 오류가 발생했습니다.',
    });
  }
});

export default router;
