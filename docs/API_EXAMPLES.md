# API 사용 예제

## 1. 사상체질 설문지 조회

### 요청
```bash
curl http://localhost:3000/api/questionnaire/sasang
```

### 응답 예제
```json
{
  "success": true,
  "data": {
    "title": "사상체질 자가진단 설문지",
    "description": "사상체질(태양인, 태음인, 소양인, 소음인)을 판별하기 위한 설문 문항입니다.",
    "version": "1.0",
    "constitutionTypes": [
      {
        "code": "TY",
        "name": "태양인",
        "description": "폐는 크고 간은 작은 체질"
      }
    ],
    "questions": [...]
  }
}
```

## 2. 8체질 설문지 조회

### 요청
```bash
curl http://localhost:3000/api/questionnaire/eight-constitution
```

## 3. 사상체질 진단 실행

### 요청
```bash
curl -X POST http://localhost:3000/api/diagnosis/sasang \
  -H "Content-Type: application/json" \
  -d '{
    "answers": [
      {"questionId": 1, "value": 5},
      {"questionId": 2, "value": 4},
      {"questionId": 3, "value": 2},
      {"questionId": 4, "value": 5},
      {"questionId": 5, "value": 3},
      {"questionId": 6, "value": 1},
      {"questionId": 7, "value": 4},
      {"questionId": 8, "value": 5},
      {"questionId": 9, "value": 5},
      {"questionId": 10, "value": 4},
      {"questionId": 11, "value": 2},
      {"questionId": 12, "value": 1},
      {"questionId": 13, "value": 4},
      {"questionId": 14, "value": 4},
      {"questionId": 15, "value": 3},
      {"questionId": 16, "value": 5},
      {"questionId": 17, "value": 2},
      {"questionId": 18, "value": 5},
      {"questionId": 19, "value": 5},
      {"questionId": 20, "value": 2},
      {"questionId": 21, "value": 5},
      {"questionId": 22, "value": 2},
      {"questionId": 23, "value": 4},
      {"questionId": 24, "value": 4},
      {"questionId": 25, "value": 3},
      {"questionId": 26, "value": 5},
      {"questionId": 27, "value": 5},
      {"questionId": 28, "value": 1},
      {"questionId": 29, "value": 4},
      {"questionId": 30, "value": 1},
      {"questionId": 31, "value": 5},
      {"questionId": 32, "value": 1},
      {"questionId": 33, "value": 2},
      {"questionId": 34, "value": 5},
      {"questionId": 35, "value": 1},
      {"questionId": 36, "value": 2},
      {"questionId": 37, "value": 4},
      {"questionId": 38, "value": 3},
      {"questionId": 39, "value": 1},
      {"questionId": 40, "value": 5},
      {"questionId": 41, "value": 3},
      {"questionId": 42, "value": 4},
      {"questionId": 43, "value": 2},
      {"questionId": 44, "value": 3},
      {"questionId": 45, "value": 5}
    ]
  }'
```

### 응답 예제
```json
{
  "success": true,
  "result": {
    "primaryType": "TM",
    "primaryTypeName": "태음인",
    "scores": {
      "TY": 450,
      "TM": 892,
      "SY": 623,
      "SM": 312
    },
    "percentages": {
      "TY": 19.7,
      "TM": 39.1,
      "SY": 27.3,
      "SM": 13.9
    },
    "description": "간은 크고 폐는 작은 체질",
    "recommendations": {
      "goodFoods": ["소고기", "우유", "콩", "뿌리채소", "곡류"],
      "badFoods": ["자극적인 음식", "찬 음식", "밀가루"],
      "lifestyle": [
        "꾸준한 운동",
        "땀 흘리기",
        "체중 관리",
        "규칙적인 식사"
      ]
    }
  }
}
```

## 4. 8체질 진단 실행

### 요청
```bash
curl -X POST http://localhost:3000/api/diagnosis/eight-constitution \
  -H "Content-Type: application/json" \
  -d '{
    "answers": [
      {"questionId": 1, "value": 4},
      {"questionId": 2, "value": 2},
      ...
      {"questionId": 50, "value": 3}
    ]
  }'
```

### 응답 예제
```json
{
  "success": true,
  "result": {
    "primaryType": "TY",
    "primaryTypeName": "토양체질",
    "scores": {
      "MY": 245,
      "MM": 189,
      "TY": 578,
      "TM": 456,
      "GY": 234,
      "GM": 198,
      "SY": 167,
      "SM": 145
    },
    "percentages": {
      "MY": 11.1,
      "MM": 8.6,
      "TY": 26.2,
      "TM": 20.7,
      "GY": 10.6,
      "GM": 9.0,
      "SY": 7.6,
      "SM": 6.6
    },
    "description": "위가 가장 강하고 신장이 가장 약한 체질",
    "characteristics": "사교적이고 낙천적",
    "recommendations": {
      "goodFoods": ["소고기", "돼지고기", "곡류", "야채", "과일"],
      "badFoods": ["자극적인 음식", "매운 음식", "찬 음식"],
      "lifestyle": ["규칙적인 식사", "적절한 운동", "체중 관리"]
    }
  }
}
```

## 5. 응답 유효성 검증

### 요청
```bash
curl -X POST http://localhost:3000/api/diagnosis/validate \
  -H "Content-Type: application/json" \
  -d '{
    "type": "sasang",
    "answers": [
      {"questionId": 1, "value": 5},
      {"questionId": 2, "value": 4}
    ]
  }'
```

### 응답 (유효하지 않은 경우)
```json
{
  "success": false,
  "valid": false,
  "missingQuestions": [3, 4, 5, ...],
  "message": "43개의 문항에 대한 응답이 없습니다."
}
```

### 응답 (유효한 경우)
```json
{
  "success": true,
  "valid": true,
  "message": "모든 응답이 유효합니다."
}
```

## 6. 체질 타입 목록 조회

### 사상체질 타입 목록
```bash
curl http://localhost:3000/api/questionnaire/sasang/constitution-types
```

### 8체질 타입 목록
```bash
curl http://localhost:3000/api/questionnaire/eight-constitution/constitution-types
```

## 7. 카테고리 목록 조회

### 사상체질 카테고리
```bash
curl http://localhost:3000/api/questionnaire/sasang/categories
```

### 8체질 카테고리
```bash
curl http://localhost:3000/api/questionnaire/eight-constitution/categories
```

## 에러 응답

### 400 Bad Request
```json
{
  "success": false,
  "error": "응답이 없습니다."
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "요청한 리소스를 찾을 수 없습니다."
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "서버 내부 오류가 발생했습니다."
}
```
