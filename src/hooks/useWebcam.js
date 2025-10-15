import { useState, useRef, useCallback, useEffect } from 'react';

/**
 * 웹캠을 사용한 실시간 사진 촬영을 위한 커스텀 훅
 */
const useWebcam = () => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  /**
   * 웹캠 스트림 시작
   */
  const startCamera = useCallback(async () => {
    try {
      setError(null);
      
      const constraints = {
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user' // 전면 카메라
        },
        audio: false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsStreaming(true);
      }
    } catch (err) {
      console.error('웹캠 시작 실패:', err);
      setError('카메라에 접근할 수 없습니다. 권한을 확인해주세요.');
    }
  }, []);

  /**
   * 웹캠 스트림 중지
   */
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsStreaming(false);
    setCapturedImage(null);
  }, []);

  /**
   * 사진 촬영
   */
  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return null;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Canvas 크기를 비디오 크기에 맞춤
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // 비디오 프레임을 Canvas에 그리기
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Canvas를 Blob으로 변환
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        const imageUrl = URL.createObjectURL(blob);
        setCapturedImage({
          blob,
          url: imageUrl,
          width: canvas.width,
          height: canvas.height
        });
        resolve({ blob, url: imageUrl, width: canvas.width, height: canvas.height });
      }, 'image/jpeg', 0.9);
    });
  }, []);

  /**
   * 사진 촬영 (비동기)
   */
  const takePhoto = useCallback(async () => {
    if (!isStreaming) return null;

    setIsCapturing(true);
    try {
      const result = await capturePhoto();
      return result;
    } finally {
      setIsCapturing(false);
    }
  }, [isStreaming, capturePhoto]);

  /**
   * 촬영된 사진 초기화
   */
  const clearCapturedPhoto = useCallback(() => {
    if (capturedImage?.url) {
      URL.revokeObjectURL(capturedImage.url);
    }
    setCapturedImage(null);
  }, [capturedImage]);

  /**
   * 컴포넌트 언마운트 시 정리
   */
  useEffect(() => {
    return () => {
      stopCamera();
      clearCapturedPhoto();
    };
  }, [stopCamera, clearCapturedPhoto]);

  return {
    // 상태
    isStreaming,
    error,
    capturedImage,
    isCapturing,
    
    // Refs
    videoRef,
    canvasRef,
    
    // 함수
    startCamera,
    stopCamera,
    takePhoto,
    clearCapturedPhoto
  };
};

export default useWebcam;
