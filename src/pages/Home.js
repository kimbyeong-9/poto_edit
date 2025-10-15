import React from 'react';

import styled from 'styled-components';
import ImageUpload from '../components/ImageUpload';

const HomeWrapper = styled.div`
  padding: 1rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  ${props => props.theme.device.mobile} {
    padding: 1.5rem;
  }
  
  ${props => props.theme.device.tablet} {
    padding: 2rem;
  }
`;

const ContentContainer = styled.div`
  width: 100%;
  max-width: 768px;
  margin: 0 auto;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  color: ${props => props.theme.colors.text};
  margin-bottom: 1rem;
  
  ${props => props.theme.device.mobile} {
    font-size: 2rem;
  }
  
  ${props => props.theme.device.tablet} {
    font-size: 2.5rem;
  }

  span {
    color: ${props => props.theme.colors.primary};
  }
`;

const Description = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.colors.gray};
  margin-bottom: 2rem;
  line-height: 1.6;
  
  ${props => props.theme.device.tablet} {
    font-size: 1.1rem;
  }
`;

const FeatureList = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 2rem 0;
  
  ${props => props.theme.device.mobile} {
    grid-template-columns: repeat(2, 1fr);
  }
  
  ${props => props.theme.device.tablet} {
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }
`;

const FeatureItem = styled.div`
  padding: 1.5rem;
  background: ${props => props.theme.colors.background};
  border: 1px solid ${props => props.theme.colors.gray}20;
  border-radius: 12px;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }

  h3 {
    color: ${props => props.theme.colors.primary};
    margin-bottom: 0.5rem;
  }

  p {
    color: ${props => props.theme.colors.gray};
    font-size: 0.9rem;
  }
`;

const Home = () => {
  return (
    <HomeWrapper>
      <ContentContainer>
        <Title>
          AI로 완성하는 <span>완벽한 증명사진</span>
        </Title>
        <Description>
          일상 사진을 증명사진, 여권사진으로 쉽게 변환하세요.<br />
          GeminiAI가 완벽한 규격의 사진을 만들어드립니다.
        </Description>
        
        <ImageUpload />

        <FeatureList>
          <FeatureItem>
            <h3>간편한 변환</h3>
            <p>사진 업로드나 웹캠으로 바로 촬영하여 변환할 수 있습니다.</p>
          </FeatureItem>
          <FeatureItem>
            <h3>AI 기술</h3>
            <p>GeminiAI가 자동으로 배경을 조정하고 규격에 맞게 변환합니다.</p>
          </FeatureItem>
          <FeatureItem>
            <h3>다양한 규격</h3>
            <p>증명사진, 여권사진 등 다양한 용도의 사진을 제작할 수 있습니다.</p>
          </FeatureItem>
        </FeatureList>
      </ContentContainer>
    </HomeWrapper>
  );
};

export default Home;
