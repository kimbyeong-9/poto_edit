# Photo Edit Server

증명사진, 여권사진 등을 자동으로 편집하는 서버입니다.

## 설치 방법

```bash
# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env
# .env 파일을 열어서 GEMINI_API_KEY 설정
```

## 실행 방법

```bash
# 개발 모드
npm run dev

# 프로덕션 모드
npm start
```

## API 엔드포인트

### POST /api/gemini/process
이미지를 처리하는 엔드포인트

요청:
- Content-Type: multipart/form-data
- Body:
  - image: 이미지 파일
  - format: 사진 형식 (id-photo, passport 등)
  - settings: JSON 문자열 (width, height, requirements 등)

응답:
```json
{
  "status": "done",
  "result": {
    "url": "처리된 이미지 URL"
  }
}
```

## 환경 변수

- PORT: 서버 포트 (기본값: 3001)
- FRONTEND_URL: 프론트엔드 URL
- GEMINI_API_KEY: Gemini API 키
- MAX_FILE_SIZE: 최대 파일 크기 (bytes)