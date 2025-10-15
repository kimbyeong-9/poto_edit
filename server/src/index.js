require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const { processImage } = require('./services/geminiService');

const app = express();
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB 제한
});

// CORS 설정
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000'
}));

app.use(express.json());

// 이미지 처리 엔드포인트
app.post('/api/gemini/process', upload.single('image'), async (req, res) => {
  try {
    const { file } = req;
    const { format, settings } = req.body;

    if (!file) {
      return res.status(400).json({ error: '이미지 파일이 필요합니다.' });
    }

    const result = await processImage(file.path, format, JSON.parse(settings));
    res.json(result);
  } catch (error) {
    console.error('이미지 처리 오류:', error);
    res.status(500).json({ error: '이미지 처리 중 오류가 발생했습니다.' });
  }
});

// 서버 상태 확인
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
});