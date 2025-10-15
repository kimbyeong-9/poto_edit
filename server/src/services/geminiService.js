const axios = require('axios');
const fs = require('fs');

async function processImage(imagePath, format, settings) {
  try {
    // 이미지를 base64로 변환
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');

    // Gemini API 요청 데이터 구성
    const requestData = {
      contents: [{
        parts: [
          {
            text: `다음 요구사항에 맞게 이미지를 편집해주세요:
            - 크기: ${settings.width}x${settings.height}
            ${settings.requirements.map(req => `- ${req}`).join('\n')}`
          },
          {
            inline_data: {
              mime_type: 'image/jpeg',
              data: base64Image
            }
          }
        ]
      }],
      generationConfig: {
        temperature: 0.4,
        topK: 32,
        topP: 1,
        maxOutputTokens: 2048,
      },
      safety_settings: [
        {
          category: "HARM_CATEGORY_DANGEROUS_CONTENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        }
      ]
    };

    // Gemini API 호출
    const response = await axios.post(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent',
      requestData,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.GEMINI_API_KEY}`
        },
        timeout: 30000 // 30초 타임아웃
      }
    );

    // 응답 검증
    if (!response.data.candidates || !response.data.candidates.length) {
      throw new Error('Gemini API 응답이 유효하지 않습니다.');
    }

    return {
      success: true,
      data: response.data.candidates[0],
      format,
      settings
    };
  } catch (error) {
    console.error('Gemini API 처리 오류:', error);
    throw new Error(error.response?.data?.error?.message || '이미지 처리 중 오류가 발생했습니다.');
  } finally {
    // 임시 파일 정리 시도
    try {
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    } catch (cleanupError) {
      console.error('임시 파일 정리 중 오류:', cleanupError);
    }
  }
}

module.exports = {
  processImage
};