import { useState, useCallback } from 'react';

/**
 * 이미지 업로드 및 미리보기를 관리하는 커스텀 훅
 * @param {Object} options
 * @param {number} options.maxSize - 최대 파일 크기 (bytes)
 * @param {string[]} options.allowedTypes - 허용된 이미지 타입 (e.g., ['image/jpeg', 'image/png'])
 * @returns {Object} 이미지 업로드 관련 상태와 메서드
 */
const useImageUpload = (options = {}) => {
  const {
    maxSize = 5 * 1024 * 1024, // 기본 5MB
    allowedTypes = ['image/jpeg', 'image/png']
  } = options;

  const [image, setImage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // 파일 유효성 검사
  const validateFile = useCallback((file) => {
    if (!file) {
      setError('파일을 선택해주세요.');
      return false;
    }

    if (!allowedTypes.includes(file.type)) {
      setError('지원하지 않는 파일 형식입니다. (JPG, PNG만 가능)');
      return false;
    }

    if (file.size > maxSize) {
      setError(`파일 크기가 너무 큽니다. (최대 ${maxSize / 1024 / 1024}MB)`);
      return false;
    }

    return true;
  }, [allowedTypes, maxSize]);

  // 이미지 파일 처리
  const handleImage = useCallback((file) => {
    if (!validateFile(file)) return null;

    setLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage({
        preview: reader.result,
        file
      });
      setLoading(false);
    };
    reader.onerror = () => {
      setError('파일을 읽는 중 오류가 발생했습니다.');
      setLoading(false);
    };
    reader.readAsDataURL(file);
  }, [validateFile]);

  // 이미지 초기화
  const resetImage = useCallback(() => {
    setImage(null);
    setError(null);
  }, []);

  return {
    image,
    error,
    loading,
    handleImage,
    resetImage,
    // 외부 컴포넌트에서 에러를 직접 설정할 수 있도록 setError 노출
    setError
  };
};

export default useImageUpload;