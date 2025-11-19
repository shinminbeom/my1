import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import questionnaireRouter from './routes/questionnaire';
import diagnosisRouter from './routes/diagnosis';

// 환경 변수 로드
dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

// 미들웨어 설정
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 요청 로깅 미들웨어
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// 헬스 체크 엔드포인트
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Body Type Check Service',
  });
});

// API 라우트 등록
app.use('/api/questionnaire', questionnaireRouter);
app.use('/api/diagnosis', diagnosisRouter);

// 루트 경로
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: '체질 진단 서비스 API',
    version: '1.0.0',
    endpoints: {
      questionnaires: {
        sasang: 'GET /api/questionnaire/sasang',
        eightConstitution: 'GET /api/questionnaire/eight-constitution',
      },
      diagnosis: {
        sasang: 'POST /api/diagnosis/sasang',
        eightConstitution: 'POST /api/diagnosis/eight-constitution',
        validate: 'POST /api/diagnosis/validate',
      },
      health: 'GET /health',
    },
  });
});

// 404 핸들러
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: '요청한 리소스를 찾을 수 없습니다.',
  });
});

// 에러 핸들러
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('서버 오류:', err);
  res.status(500).json({
    success: false,
    error: '서버 내부 오류가 발생했습니다.',
  });
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║   체질 진단 서비스 (Body Type Check Service)           ║
╠═══════════════════════════════════════════════════════╣
║   서버 주소: http://localhost:${PORT}                    ║
║   환경: ${process.env.NODE_ENV || 'development'}                      ║
║   시작 시간: ${new Date().toLocaleString('ko-KR')}        ║
╚═══════════════════════════════════════════════════════╝
  `);
});

export default app;
