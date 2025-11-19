# 체질 진단 서비스 (Body Type Check Service)

사상체질과 8체질 자가진단을 위한 서비스입니다.

## 개요

이 프로젝트는 한의학의 체질 이론을 기반으로 사용자가 자신의 체질을 파악할 수 있도록 돕는 설문 기반 진단 서비스입니다.

### 지원 체질 시스템

1. **사상체질** (Four Constitutional Types)
   - 태양인 (Taeyangin)
   - 태음인 (Taeumin)
   - 소양인 (Soyangin)
   - 소음인 (Soeumin)

2. **8체질** (Eight Constitutional Types)
   - 금양체질 (Metal Yang)
   - 금음체질 (Metal Yin)
   - 토양체질 (Earth Yang)
   - 토음체질 (Earth Yin)
   - 목양체질 (Wood Yang)
   - 목음체질 (Wood Yin)
   - 수양체질 (Water Yang)
   - 수음체질 (Water Yin)

## 프로젝트 구조

```
.
├── data/                           # 설문지 데이터
│   ├── sasang-questionnaire.json  # 사상체질 설문
│   └── eight-constitution-questionnaire.json  # 8체질 설문
├── src/
│   ├── types/                     # TypeScript 타입 정의
│   ├── services/                  # 비즈니스 로직
│   ├── routes/                    # API 라우트
│   ├── utils/                     # 유틸리티 함수
│   └── index.ts                   # 진입점
├── package.json
├── tsconfig.json
└── README.md
```

## 설치 및 실행

### 필수 요구사항

- Node.js 18 이상
- npm 또는 yarn

### 설치

```bash
npm install
```

### 개발 모드 실행

```bash
npm run dev
```

### 빌드

```bash
npm run build
```

### 프로덕션 실행

```bash
npm start
```

## API 엔드포인트

### 1. 설문지 조회

```
GET /api/questionnaire/sasang
GET /api/questionnaire/eight-constitution
```

설문지 데이터를 반환합니다.

### 2. 체질 진단

```
POST /api/diagnosis/sasang
POST /api/diagnosis/eight-constitution
```

**요청 본문:**
```json
{
  "answers": [
    { "questionId": 1, "value": 5 },
    { "questionId": 2, "value": 3 },
    ...
  ]
}
```

**응답:**
```json
{
  "result": {
    "primaryType": "TM",
    "scores": {
      "TY": 45,
      "TM": 78,
      "SY": 52,
      "SM": 38
    },
    "description": "태음인",
    "characteristics": "..."
  }
}
```

## 설문지 데이터 구조

### 응답 척도

모든 설문은 5점 리커트 척도를 사용합니다:
- 1: 전혀 아니다
- 2: 아니다
- 3: 보통이다
- 4: 그렇다
- 5: 매우 그렇다

### 카테고리

- **체형 및 외모**: 신체적 특징
- **성격 및 기질**: 성격적 특성
- **소화 기능**: 소화 및 식욕
- **생리 기능**: 수면, 배변, 땀 등
- **건강 상태**: 일반적인 건강 증상

## 면책 조항

⚠️ **중요**: 이 서비스는 자가 진단 목적으로만 사용되며, 전문적인 의료 진단을 대체할 수 없습니다. 정확한 체질 진단을 위해서는 한의사의 전문적인 상담이 필요합니다.

## 라이선스

MIT
