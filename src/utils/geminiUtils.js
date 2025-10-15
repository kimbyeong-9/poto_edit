import axios from 'axios';

// API 설정
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';

// GeminiAI MCP 연동을 위한 설정
export const GEMINI_CONFIG = {
  // 이미지 크기 설정 (300dpi 기준)
  imageSize: {
    'id-photo': { width: 354, height: 472 }, // 3.5 x 4.5cm
    passport: { width: 354, height: 472 }, // 3.5 x 4.5cm
    visa: { width: 600, height: 600 }, // 2x2 inch
    profile: { width: 800, height: 800 } // 소셜 미디어용
  },
  
  // 크롭 설정
  cropSettings: {
    'id-photo': { aspectRatio: 35/45 },
    passport: { aspectRatio: 35/45 },
    visa: { aspectRatio: 1 },
    profile: { aspectRatio: 1 }
  },
  
  // 형식별 요구사항
  requirements: {
    'id-photo': [
      '흰색 배경',
      '정면 응시',
      '귀와 눈썹 보임',
      '자연스러운 표정'
    ],
    passport: [
      '흰색 배경',
      '정면 응시',
      '입 다문 표정',
      '안경 착용 불가'
    ],
    visa: [
      '흰색 배경',
      '정면 응시',
      '자연스러운 표정',
      '어깨선 포함'
    ],
    profile: [
      '자유로운 배경',
      '자연스러운 포즈',
      '선명한 화질'
    ]
  }
};

/**
 * GeminiAI MCP 이미지 처리 요청 함수
 * @param {File} imageFile - 처리할 이미지 파일
 * @param {string} formatId - 변환할 형식 ID
 * @param {Object} options - 추가 옵션
 * @returns {Promise<Object>} 처리된 이미지 정보
 */
export const processWithGemini = async (imageFile, formatId, options = {}) => {
  try {
    const settings = GEMINI_CONFIG.imageSize[formatId];
    const formData = new FormData();
    
    // 기본 데이터 설정
    formData.append('image', imageFile);
    formData.append('format', formatId);
    formData.append('settings', JSON.stringify({
      ...settings,
      ...GEMINI_CONFIG.cropSettings[formatId],
      requirements: GEMINI_CONFIG.requirements[formatId],
      ...options
    }));

    // 서버 API 호출
    const response = await axios.post(
      `${API_BASE_URL}/api/gemini/process`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    // 이미지 데이터 추출 및 반환
    return {
      status: 'done',
      result: {
        processedImage: response.data.candidates[0].content,
        format: formatId,
        settings
      }
    };
  } catch (error) {
    console.error('GeminiAI 처리 오류:', error);
    throw new Error(error.response?.data?.message || '이미지 처리 중 오류가 발생했습니다.');
  }
};

/**
 * 이미지 처리 상태 확인
 * @param {string} processId - 처리 ID
 * @returns {Promise<Object>} 처리 상태 정보
 */
export const checkProcessStatus = async (processId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/gemini/status/${processId}`);
    return {
      status: response.data.status,
      result: response.data.result,
    };
  } catch (error) {
    console.error('상태 확인 중 오류:', error);
    throw new Error(error.response?.data?.message || '상태 확인 중 오류가 발생했습니다.');
  }
};

/**
 * 처리된 이미지 다운로드
 * @param {string} processId - 처리 ID
 * @param {string} format - 이미지 형식 (예: 'jpeg', 'png')
 * @returns {Promise<Blob>} 이미지 Blob
 */
export const downloadProcessedImage = async (processId, format = 'jpeg') => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/api/gemini/download/${processId}`,
      {
        params: { format },
        responseType: 'blob'
      }
    );
    return response.data;
  } catch (error) {
    console.error('다운로드 중 오류:', error);
    throw new Error(error.response?.data?.message || '이미지 다운로드 중 오류가 발생했습니다.');
  }
};

/**
 * 이미지 크기 및 형식 검증
 * @param {string} formatId - 선택된 사진 형식 ID
 * @param {File} imageFile - 업로드된 이미지 파일
 * @returns {Promise<{isValid: boolean, message?: string}>} 검증 결과
 */
export const validateImageForFormat = async (formatId, imageFile) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const settings = GEMINI_CONFIG.imageSize[formatId];
      
      // 이미지 크기 검증
      const isValidSize = img.width >= settings.width && img.height >= settings.height;
      
      // 파일 크기 검증 (10MB 제한)
      const isValidFileSize = imageFile.size <= 10 * 1024 * 1024;
      
      // 파일 형식 검증
      const isValidType = ['image/jpeg', 'image/png'].includes(imageFile.type);

      if (!isValidType) {
        resolve({
          isValid: false,
          message: 'JPG 또는 PNG 형식의 이미지만 업로드 가능합니다.'
        });
      } else if (!isValidFileSize) {
        resolve({
          isValid: false,
          message: '파일 크기는 10MB를 초과할 수 없습니다.'
        });
      } else if (!isValidSize) {
        resolve({
          isValid: false,
          message: `이미지는 최소 ${settings.width}x${settings.height} 픽셀 이상이어야 합니다.`
        });
      } else {
        resolve({ isValid: true });
      }
    };

    img.onerror = () => {
      resolve({
        isValid: false,
        message: '이미지를 불러오는 중 오류가 발생했습니다.'
      });
    };

    img.src = URL.createObjectURL(imageFile);
  });
};