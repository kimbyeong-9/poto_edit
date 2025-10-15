import { useState, useCallback } from 'react';
import { processWithGemini, checkProcessStatus, downloadProcessedImage } from '../utils/geminiUtils';

/**
 * GeminiAI 이미지 처리를 위한 커스텀 훅
 * @param {Object} options - 훅 옵션
 * @param {number} options.pollInterval - 상태 확인 간격 (ms)
 * @returns {Object} 훅 반환값
 */
const useGeminiProcess = (options = {}) => {
  const { pollInterval = 2000 } = options;
  
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  // 처리 상태 폴링
  const pollStatus = useCallback(async (processId) => {
    try {
      const status = await checkProcessStatus(processId);
      
      if (status.error) {
        setError(status.error);
        setProcessing(false);
        return;
      }

      setProgress(status.progress || 0);

      if (status.status === 'completed') {
        setResult(status.result);
        setProcessing(false);
      } else if (status.status === 'processing') {
        // 계속 폴링
        setTimeout(() => pollStatus(processId), pollInterval);
      }
    } catch (err) {
      setError(err.message);
      setProcessing(false);
    }
  }, [pollInterval]);

  // 이미지 처리 시작
  const processImage = useCallback(async (imageFile, formatId, processOptions = {}) => {
    try {
      setProcessing(true);
      setError(null);
      setProgress(0);
      setResult(null);

      const response = await processWithGemini(imageFile, formatId, processOptions);

      if (response.status === 'processing') {
        // 비동기 처리 시작
        pollStatus(response.processId);
      } else {
        // 즉시 처리 완료
        setResult(response);
        setProcessing(false);
      }

      return response;
    } catch (err) {
      setError(err.message);
      setProcessing(false);
      throw err;
    }
  }, [pollStatus]);

  // 처리된 이미지 다운로드
  const downloadImage = useCallback(async (processId, format) => {
    try {
      return await downloadProcessedImage(processId, format);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  // 상태 초기화
  const reset = useCallback(() => {
    setProcessing(false);
    setProgress(0);
    setError(null);
    setResult(null);
  }, []);

  return {
    processing,
    progress,
    error,
    result,
    setResult,
    processImage,
    downloadImage,
    reset
  };
};

export default useGeminiProcess;