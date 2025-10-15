// 에러 처리 미들웨어
function errorHandler(err, req, res, next) {
  console.error('Error:', err);
  
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      error: '파일 업로드 중 오류가 발생했습니다.',
      details: err.message
    });
  }

  if (err.response?.data) {
    // Gemini API 에러
    return res.status(err.response.status || 500).json({
      error: '이미지 처리 중 오류가 발생했습니다.',
      details: err.response.data.error?.message || err.message
    });
  }

  res.status(500).json({
    error: '서버 오류가 발생했습니다.',
    details: err.message
  });
}

module.exports = errorHandler;