import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import ReactLoading from 'react-loading';
import useGeminiProcess from '../hooks/useGeminiProcess';
import { GEMINI_CONFIG } from '../utils/geminiUtils';
import photoFormats from '../data/photoFormats';
import AutoPhotoCapture from '../components/AutoPhotoCapture';

const AIEditWrapper = styled.div`
  padding: 1rem;
  max-width: 768px;
  margin: 0 auto;
  
  ${props => props.theme.device.tablet} {
    padding: 2rem;
  }
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.5rem;
  
  ${props => props.theme.device.tablet} {
    font-size: 2rem;
  }
`;

const ImageContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
  
  ${props => props.theme.device.tablet} {
    grid-template-columns: 1fr 1fr;
  }
`;

const ImageBox = styled.div`
  border: 1px solid ${props => props.theme.colors.gray}30;
  border-radius: 12px;
  padding: 1rem;
  text-align: center;
`;

const Image = styled.img`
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

const ErrorMessage = styled.p`
  color: red;
  text-align: center;
  margin: 1rem 0;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const ModeSelector = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const ModeButton = styled(Button)`
  ${props => props.active && `
    background-color: #007AFF;
    color: white;
  `}
`;

const AIEdit = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { imageData, imageFile, formatId } = location.state || {};
  const format = photoFormats.find(f => f.id === formatId) || null;
  
  // 모드 상태 관리
  const [mode, setMode] = useState('upload'); // 'upload' 또는 'camera'
  
  const {
    processing,
    progress,
    error,
    result,
    setResult,
    processImage,
    reset
  } = useGeminiProcess();

  useEffect(() => {
    if (!imageData || !format) {
      navigate('/');
      return;
    }

    // 페이지 진입 시 자동으로 처리 시작
    const startProcessing = async () => {
      try {
        await processImage(imageFile, format.id, {
          requirements: GEMINI_CONFIG.requirements[format.id],
          ...GEMINI_CONFIG.imageSize[format.id]
        });
      } catch (err) {
        console.error('처리 시작 실패:', err);
      }
    };

    startProcessing();
    return () => reset();
  }, [imageData, format, imageFile, navigate, processImage, reset]);

  const handleRetry = async () => {
    try {
      await processImage(imageFile, format.id, {
        requirements: GEMINI_CONFIG.requirements[format.id],
        ...GEMINI_CONFIG.imageSize[format.id]
      });
    } catch (err) {
      console.error('재시도 실패:', err);
    }
  };

  const handleConfirm = () => {
    if (!result?.imageUrl) return;
    
    navigate('/price', {
      state: {
        originalImage: imageData,
        processedImage: result.imageUrl,
        format,
        processId: result.processId
      }
    });
  };

  // 자동 촬영 완료 처리
  const handlePhotoProcessed = (photoData) => {
    const { originalImage, processedImage } = photoData;
    
    // 자동 편집된 이미지를 결과로 설정
    setResult({
      imageUrl: processedImage.url,
      processId: `auto_${Date.now()}`,
      autoProcessed: true,
      faceDetected: processedImage.faceDetected
    });
    
    // 모드를 업로드 모드로 변경하여 결과 표시
    setMode('upload');
  };

  // 카메라 모드 닫기
  const handleCloseCamera = () => {
    setMode('upload');
  };

  if (!format) return null;

  // 카메라 모드인 경우
  if (mode === 'camera') {
    return (
      <AIEditWrapper>
        <AutoPhotoCapture
          format={format}
          onPhotoProcessed={handlePhotoProcessed}
          onClose={handleCloseCamera}
        />
      </AIEditWrapper>
    );
  }

  return (
    <AIEditWrapper>
      <Title>{format.title} 변환</Title>
      
      {/* 모드 선택 버튼 */}
      <ModeSelector>
        <ModeButton 
          active={mode === 'upload'} 
          onClick={() => setMode('upload')}
        >
          📁 파일 업로드
        </ModeButton>
        <ModeButton 
          active={mode === 'camera'} 
          onClick={() => setMode('camera')}
        >
          📸 자동 촬영
        </ModeButton>
      </ModeSelector>

      <ImageContainer>
        <ImageBox>
          <h3>원본 이미지</h3>
          {imageData ? (
            <>
              <Image src={imageData} alt="Original" />
              <p>원본 크기: {format.size}</p>
            </>
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <p>이미지를 업로드하거나 자동 촬영을 사용하세요</p>
            </div>
          )}
        </ImageBox>
        <ImageBox>
          <h3>변환된 이미지</h3>
          {processing ? (
            <LoadingContainer>
              <ReactLoading type="spin" color="#007AFF" />
              <p>GeminiAI로 이미지를 변환하고 있습니다... {progress}%</p>
            </LoadingContainer>
          ) : result?.imageUrl ? (
            <>
              <Image src={result.imageUrl} alt="Processed" />
              {result.autoProcessed && (
                <p style={{ color: '#007AFF', fontWeight: 'bold' }}>
                  🤖 자동 편집됨 {result.faceDetected ? '(얼굴 감지됨)' : '(얼굴 미감지)'}
                </p>
              )}
            </>
          ) : (
            <LoadingContainer>
              <p>이미지 처리를 준비 중입니다...</p>
            </LoadingContainer>
          )}
        </ImageBox>
      </ImageContainer>

      {error && (
        <>
          <ErrorMessage>{error}</ErrorMessage>
          <ButtonGroup>
            <Button onClick={handleRetry}>다시 시도</Button>
          </ButtonGroup>
        </>
      )}

      {result?.imageUrl && !processing && (
        <ButtonGroup>
          <Button onClick={handleRetry}>다시 변환</Button>
          <Button primary="true" onClick={handleConfirm}>
            이 이미지로 결정
          </Button>
        </ButtonGroup>
      )}

      {/* 사진 요구사항 표시 */}
      <div style={{ marginTop: '2rem' }}>
        <h3>사진 요구사항:</h3>
        <ul>
          {GEMINI_CONFIG.requirements[format.id].map((req, index) => (
            <li key={index}>{req}</li>
          ))}
        </ul>
      </div>
    </AIEditWrapper>
  );
};

export default AIEdit;
