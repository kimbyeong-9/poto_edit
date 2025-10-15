import React from 'react';
import styled from 'styled-components';
import Button from '../components/Button';

const HomeWrapper = styled.div`
  padding: 1rem;
  text-align: center;
  
  ${props => props.theme.device.mobile} {
    padding: 1.5rem;
  }
  
  ${props => props.theme.device.tablet} {
    padding: 2rem;
    max-width: 720px;
    margin: 0 auto;
  }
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
`;

const Description = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.colors.gray};
  margin-bottom: 1.5rem;
  
  ${props => props.theme.device.tablet} {
    font-size: 1.1rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  
  ${props => props.theme.device.mobile} {
    flex-direction: row;
    justify-content: center;
    gap: 1.5rem;
  }
`;

const Home = () => {
  return (
    <HomeWrapper>
      <Title>증명사진 AI 편집</Title>
      <Description>
        일상 사진을 증명사진, 여권사진으로 쉽게 변환하세요.<br />
        GeminiAI가 완벽한 규격의 사진을 만들어드립니다.
      </Description>
      <ButtonGroup>
        <Button>사진 업로드</Button>
        <Button primary="true">사진 촬영</Button>
      </ButtonGroup>
    </HomeWrapper>
  );
};

export default Home;
