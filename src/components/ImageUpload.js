import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import Webcam from 'react-webcam';
import Button from './Button';
import useImageUpload from '../hooks/useImageUpload';
import { resizeImage, generateFileName } from '../utils/imageUtils';

const ImageUploadWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  padding: 1rem;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
`;

const UploadArea = styled.div.attrs(props => ({
  'data-drag-active': props.$isDragActive
}))`
  width: 100%;
  height: 300px;
  border: 2px dashed ${props => props.$isDragActive ? props.theme.colors.primary : props.theme.colors.gray};
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${props => props.$isDragActive ? `${props.theme.colors.primary}10` : 'transparent'};
  transition: all 0.2s ease;
  cursor: pointer;

  ${props => props.theme.device.tablet} {
    height: 400px;
  }
`;

const PreviewImage = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`;

const WebcamContainer = styled.div`
  width: 100%;
  height: 300px;
  border-radius: 12px;
  overflow: hidden;
  background: #000;
  position: relative;

  ${props => props.theme.device.tablet} {
    height: 400px;
  }
`;

const CaptureButton = styled(Button)`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const Message = styled.p`
  color: ${props => props.error ? 'red' : props.theme.colors.gray};
  text-align: center;
  margin: 1rem 0;
`;

const ImageUpload = () => {
  const [showWebcam, setShowWebcam] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const navigate = useNavigate();
  const webcamRef = React.useRef(null);
  
  const { 
    image, 
    error, 
    loading, 
    handleImage, 
    resetImage,
    setError 
  } = useImageUpload({
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: ['image/jpeg', 'image/png']
  });

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    try {
      // 이미지 리사이즈
      const resizedBlob = await resizeImage(file, {
        maxWidth: 1920,
        maxHeight: 1080,
        quality: 0.8
      });

      // 새 파일 생성
      const resizedFile = new File([resizedBlob], generateFileName('upload'), {
        type: 'image/jpeg'
      });

      handleImage(resizedFile);
      
      // 이미지 선택 완료 시 포맷 선택 페이지로 이동
      navigate('/select-format', {
        state: {
          imageFile: resizedFile,
          imageData: URL.createObjectURL(resizedFile)
        }
      });
    } catch (err) {
      console.error('이미지 처리 중 오류:', err);
    }
  }, [handleImage, navigate]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxSize: 5242880, // 5MB
  });

  const captureImage = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setPreviewImage(imageSrc);
      
      // Base64 이미지를 Blob으로 변환
      fetch(imageSrc)
        .then(res => res.blob())
        .then(blob => {
          const file = new File([blob], "webcam-capture.jpg", { type: "image/jpeg" });
          navigate('/select-format', { 
            state: { 
              imageData: imageSrc,
              imageFile: file
            }
          });
        });
    }
  }, [navigate]);

  const toggleWebcam = () => {
    setShowWebcam(!showWebcam);
    setPreviewImage(null);
    setError(null);
  };

  return (
    <ImageUploadWrapper>
      {!showWebcam ? (
        <UploadArea {...getRootProps()} $isDragActive={isDragActive}>
          <input {...getInputProps()} />
          {previewImage ? (
            <PreviewImage src={previewImage} alt="Preview" />
          ) : (
            <div>
              {isDragActive ? (
                <p>이미지를 여기에 놓으세요...</p>
              ) : (
                <p>이미지를 드래그하거나 클릭하여 업로드하세요</p>
              )}
            </div>
          )}
        </UploadArea>
      ) : (
        <WebcamContainer>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            width="100%"
            height="100%"
            videoConstraints={{
              facingMode: "user"
            }}
          />
          <CaptureButton primary="true" onClick={captureImage}>
            사진 촬영
          </CaptureButton>
        </WebcamContainer>
      )}
      
      {error && <Message error>{error}</Message>}
      
      <ActionButtons>
        <Button onClick={toggleWebcam}>
          {showWebcam ? '업로드로 전환' : '카메라로 전환'}
        </Button>
      </ActionButtons>
    </ImageUploadWrapper>
  );
};

export default ImageUpload;