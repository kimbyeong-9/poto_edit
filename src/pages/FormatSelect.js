import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/Button';
import photoFormats from '../data/photoFormats';

const FormatSelectWrapper = styled.div`
  padding: 1rem;
  min-height: 100vh;
  background: ${props => props.theme.colors.background};
  
  ${props => props.theme.device.mobile} {
    padding: 1.5rem;
  }
  
  ${props => props.theme.device.tablet} {
    padding: 2rem;
  }
`;

const ContentContainer = styled.div`
  max-width: 1024px;
  margin: 0 auto;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 1rem;
  color: ${props => props.theme.colors.text};
  font-size: 1.5rem;
  
  ${props => props.theme.device.tablet} {
    font-size: 2rem;
    margin-bottom: 2rem;
  }
`;

const PreviewSection = styled.div`
  margin-bottom: 2rem;
  text-align: center;
`;

const UploadedImage = styled.img`
  max-width: 200px;
  height: auto;
  border-radius: 8px;
  margin: 0 auto;
  display: block;
`;

const FormatGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  padding: 1rem 0;
  
  ${props => props.theme.device.mobile} {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  ${props => props.theme.device.tablet} {
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
  }
`;

const FormatCard = styled.div`
  border: 2px solid ${props => props.isSelected 
    ? props.theme.colors.primary 
    : props.theme.colors.gray}20;
  border-radius: 12px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  background: white;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
`;

const PreviewImage = styled.img`
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const FormatTitle = styled.h3`
  margin-bottom: 0.5rem;
  color: ${props => props.theme.colors.text};
  font-size: 1.1rem;
`;

const FormatDescription = styled.p`
  color: ${props => props.theme.colors.gray};
  font-size: 0.9rem;
  line-height: 1.4;
`;

const FormatSpec = styled.div`
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid ${props => props.theme.colors.gray}20;
  font-size: 0.9rem;
  color: ${props => props.theme.colors.primary};
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const FormatSelect = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedFormat, setSelectedFormat] = React.useState(null);
  const { imageData, imageFile } = location.state || {};

  useEffect(() => {
    if (!imageData || !imageFile) {
      navigate('/');
    }
  }, [imageData, imageFile, navigate]);

  const handleFormatSelect = (format) => {
    setSelectedFormat(format);
  };

  const handleContinue = () => {
    if (selectedFormat) {
      // state에는 직렬화 가능한 값만 전달 (포맷 전체 객체 대신 id)
      navigate('/ai-edit', {
        state: {
          imageData,
          imageFile,
          formatId: selectedFormat.id
        }
      });
    }
  };

  if (!imageData || !imageFile) return null;

  return (
    <FormatSelectWrapper>
      <ContentContainer>
        <Title>변환할 사진 형식을 선택하세요</Title>
        
        <PreviewSection>
          <UploadedImage src={imageData} alt="업로드된 이미지" />
        </PreviewSection>

        <FormatGrid>
          {photoFormats.map((format) => (
            <FormatCard 
              key={format.id} 
              onClick={() => handleFormatSelect(format)}
              isSelected={selectedFormat?.id === format.id}
            >
              <PreviewImage src={format.preview} alt={format.title} />
              <FormatTitle>{format.title}</FormatTitle>
              <FormatDescription>{format.description}</FormatDescription>
              <FormatSpec>
                <div>규격: {format.size}</div>
                <ul>
                  {format.specs.map((spec, index) => (
                    <li key={index}>{spec}</li>
                  ))}
                </ul>
              </FormatSpec>
            </FormatCard>
          ))}
        </FormatGrid>

        <ButtonGroup>
          <Button onClick={() => navigate('/')}>
            다시 촬영
          </Button>
          <Button 
            primary="true"
            onClick={handleContinue}
            disabled={!selectedFormat}
          >
            다음 단계
          </Button>
        </ButtonGroup>
      </ContentContainer>
    </FormatSelectWrapper>
  );
};

export default FormatSelect;