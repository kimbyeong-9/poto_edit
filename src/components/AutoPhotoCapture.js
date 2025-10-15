import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import useWebcam from '../hooks/useWebcam';
import autoImageProcessor from '../utils/autoImageProcessor';
import CanvasImageEditor from '../utils/canvasImageEditor';
import Button from './Button';
import ReactLoading from 'react-loading';

const CameraContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const VideoSection = styled.div`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const Video = styled.video`
  width: 100%;
  max-width: 640px;
  height: auto;
  display: block;
`;

const Canvas = styled.canvas`
  display: none;
`;

const Controls = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
`;

const StatusMessage = styled.div`
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
  margin: 1rem 0;
  
  ${props => {
    switch (props.type) {
      case 'success':
        return `
          background-color: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        `;
      case 'error':
        return `
          background-color: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        `;
      case 'info':
        return `
          background-color: #d1ecf1;
          color: #0c5460;
          border: 1px solid #bee5eb;
        `;
      default:
        return `
          background-color: #f8f9fa;
          color: #495057;
          border: 1px solid #dee2e6;
        `;
    }
  }}
`;

const PreviewSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  width: 100%;
  max-width: 800px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PreviewBox = styled.div`
  border: 2px solid ${props => props.theme.colors.gray}30;
  border-radius: 12px;
  padding: 1rem;
  text-align: center;
  background: white;
`;

const PreviewImage = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  gap: 1rem;
`;

const AutoPhotoCapture = ({ format, onPhotoProcessed, onClose }) => {
  const {
    isStreaming,
    error: webcamError,
    capturedImage,
    isCapturing,
    videoRef,
    canvasRef,
    startCamera,
    stopCamera,
    takePhoto,
    clearCapturedPhoto
  } = useWebcam();

  const [isProcessing, setIsProcessing] = useState(false);
  const [processedImage, setProcessedImage] = useState(null);
  const [processingError, setProcessingError] = useState(null);
  const [statusMessage, setStatusMessage] = useState('카메라를 시작하려면 버튼을 클릭하세요.');

  // 컴포넌트 마운트 시 카메라 자동 시작
  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  // 웹캠 에러 처리
  useEffect(() => {
    if (webcamError) {
      setStatusMessage(`카메라 오류: ${webcamError}`);
    }
  }, [webcamError]);

  // 사진 촬영 및 자동 편집
  const handleCaptureAndProcess = async () => {
    try {
      setStatusMessage('사진을 촬영하고 있습니다...');
      
      // 1. 사진 촬영
      const photoResult = await takePhoto();
      if (!photoResult) {
        throw new Error('사진 촬영에 실패했습니다.');
      }

      setStatusMessage('사진을 자동으로 편집하고 있습니다...');
      setIsProcessing(true);
      setProcessingError(null);

      // 2. 이미지 요소 생성
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = photoResult.url;
      });

      // 3. 자동 편집 처리
      const editResult = await autoImageProcessor.processImage(img, {
        width: format.width || 400,
        height: format.height || 400,
        aspectRatio: format.aspectRatio || 1
      }, {
        removeBackground: true,
        improveQuality: true,
        backgroundOptions: {
          backgroundColor: { r: 255, g: 255, b: 255 },
          tolerance: 30
        }
      });

      // 4. 결과 이미지 생성
      const resultCanvas = editResult.canvas;
      const resultBlob = await new Promise(resolve => {
        resultCanvas.toBlob(resolve, 'image/jpeg', 0.9);
      });
      const resultUrl = URL.createObjectURL(resultBlob);

      setProcessedImage({
        url: resultUrl,
        blob: resultBlob,
        canvas: resultCanvas,
        faceDetected: editResult.faceDetected,
        cropArea: editResult.cropArea
      });

      setStatusMessage(
        editResult.faceDetected 
          ? '얼굴이 감지되어 자동으로 편집되었습니다!' 
          : '자동 편집이 완료되었습니다!'
      );

    } catch (error) {
      console.error('자동 편집 실패:', error);
      setProcessingError(error.message);
      setStatusMessage(`편집 중 오류가 발생했습니다: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // 최종 결과 확인
  const handleConfirm = () => {
    if (processedImage && onPhotoProcessed) {
      onPhotoProcessed({
        originalImage: capturedImage,
        processedImage: processedImage,
        format: format,
        autoProcessed: true
      });
    }
  };

  // 다시 촬영
  const handleRetake = () => {
    clearCapturedPhoto();
    setProcessedImage(null);
    setProcessingError(null);
    setStatusMessage('다시 촬영하세요.');
  };

  return (
    <CameraContainer>
      <h2>자동 사진 촬영 및 편집</h2>
      
      <VideoSection>
        <Video
          ref={videoRef}
          autoPlay
          playsInline
          muted
        />
        <Canvas ref={canvasRef} />
      </VideoSection>

      <StatusMessage type={processingError ? 'error' : 'info'}>
        {statusMessage}
      </StatusMessage>

      <Controls>
        {!isStreaming ? (
          <Button onClick={startCamera} disabled={isCapturing}>
            카메라 시작
          </Button>
        ) : (
          <>
            <Button 
              onClick={handleCaptureAndProcess} 
              disabled={isCapturing || isProcessing}
              primary
            >
              {isCapturing ? '촬영 중...' : '사진 촬영 & 자동 편집'}
            </Button>
            <Button onClick={stopCamera}>
              카메라 중지
            </Button>
          </>
        )}
      </Controls>

      {(isCapturing || isProcessing) && (
        <LoadingContainer>
          <ReactLoading type="spin" color="#007AFF" />
          <p>
            {isCapturing ? '사진을 촬영하고 있습니다...' : '자동으로 편집하고 있습니다...'}
          </p>
        </LoadingContainer>
      )}

      {(capturedImage || processedImage) && (
        <PreviewSection>
          <PreviewBox>
            <h3>촬영된 사진</h3>
            {capturedImage && (
              <PreviewImage src={capturedImage.url} alt="촬영된 사진" />
            )}
          </PreviewBox>
          
          <PreviewBox>
            <h3>자동 편집된 사진</h3>
            {processedImage ? (
              <>
                <PreviewImage src={processedImage.url} alt="편집된 사진" />
                <p>
                  {processedImage.faceDetected 
                    ? '✅ 얼굴이 감지되어 자동 크롭되었습니다' 
                    : '⚠️ 얼굴이 감지되지 않아 중앙 크롭되었습니다'
                  }
                </p>
              </>
            ) : (
              <LoadingContainer>
                <p>편집 중...</p>
              </LoadingContainer>
            )}
          </PreviewBox>
        </PreviewSection>
      )}

      {processedImage && (
        <Controls>
          <Button onClick={handleRetake}>
            다시 촬영
          </Button>
          <Button onClick={handleConfirm} primary>
            이 사진으로 결정
          </Button>
          <Button onClick={onClose}>
            취소
          </Button>
        </Controls>
      )}
    </CameraContainer>
  );
};

export default AutoPhotoCapture;
