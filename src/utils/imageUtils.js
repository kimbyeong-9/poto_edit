/**
 * 이미지 파일 처리 및 변환을 위한 유틸리티 함수
 */

/**
 * 이미지 파일 크기 조정
 * @param {File} file - 원본 이미지 파일
 * @param {Object} options - 크기 조정 옵션
 * @param {number} options.maxWidth - 최대 너비
 * @param {number} options.maxHeight - 최대 높이
 * @param {number} options.quality - 이미지 품질 (0-1)
 * @returns {Promise<Blob>} 크기가 조정된 이미지 Blob
 */
/**
 * 이미지 리사이징 유틸리티 함수
 * @param {File} file - 리사이징할 이미지 파일
 * @param {Object} options - 리사이징 옵션
 * @returns {Promise<Blob>} 리사이징된 이미지 Blob
 */
export const resizeImage = (file, options = {}) => {
  const { maxWidth = 1920, maxHeight = 1080, quality = 0.8 } = options;

  return new Promise((resolve, reject) => {
    // 이미지 로드를 위한 URL 생성
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      // URL 해제
      URL.revokeObjectURL(url);

      // 리사이징 비율 계산
      let width = img.width;
      let height = img.height;
      
      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }
      
      if (height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
      }

      // 캔버스 생성 및 이미지 그리기
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      // Blob으로 변환
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('이미지 변환 실패'));
          }
        },
        'image/jpeg',
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('이미지 로드 실패'));
    };

    img.src = url;
  });
};

/**
 * 파일명 생성 함수
 * @param {string} prefix - 파일명 접두사 (기본값: 'photo')
 * @param {string} format - 사진 형식 (예: 'passport', 'id', etc.)
 * @param {boolean} useRandomSuffix - 랜덤 문자열 사용 여부
 * @returns {string} 생성된 파일명
 */
export const generateFileName = (prefix = 'photo', format = '', useRandomSuffix = true) => {
  const date = new Date();
  const timestamp = date.toISOString()
    .replace(/[^0-9]/g, '')
    .slice(0, 14);
  
  const random = useRandomSuffix 
    ? '_' + Math.random().toString(36).substring(2, 8) 
    : '';
    
  const formatSuffix = format ? `_${format}` : '';
  
  return `${prefix}${formatSuffix}_${timestamp}${random}.jpg`;
};

/**
 * 이미지를 Base64 문자열로 변환
 * @param {File} file - 이미지 파일
 * @returns {Promise<string>} Base64 문자열
 */
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Base64 문자열을 Blob으로 변환
 * @param {string} base64 - Base64 문자열
 * @param {string} type - MIME 타입
 * @returns {Blob} Blob 객체
 */
export const base64ToBlob = (base64, type = 'image/jpeg') => {
  const byteString = atob(base64.split(',')[1]);
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  
  return new Blob([ab], { type });
};

/**
 * 이미지 메타데이터 추출
 * @param {File} file - 이미지 파일
 * @returns {Promise<Object>} 이미지 메타데이터
 */
export const getImageMetadata = (file) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    
    img.onload = () => {
      URL.revokeObjectURL(img.src);
      resolve({
        width: img.width,
        height: img.height,
        aspectRatio: img.width / img.height,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
      });
    };
  });
};