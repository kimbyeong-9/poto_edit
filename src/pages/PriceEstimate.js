import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const PriceWrapper = styled.div`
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

const ImagePreview = styled.img`
  max-width: 300px;
  height: auto;
  border-radius: 8px;
  margin: 0 auto 2rem;
  display: block;
`;

const PriceCard = styled.div`
  border: 1px solid ${props => props.theme.colors.gray}30;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const PriceRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid ${props => props.theme.colors.gray}20;
  
  &:last-child {
    border-bottom: none;
  }
`;

const TotalPrice = styled(PriceRow)`
  font-weight: bold;
  font-size: 1.2rem;
  margin-top: 1rem;
  border-top: 2px solid ${props => props.theme.colors.primary};
  border-bottom: none;
`;

const OptionSelect = styled.select`
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid ${props => props.theme.colors.gray}50;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const prices = {
  base: 5000,
  options: {
    highRes: 3000,
    backgroundChange: 2000,
    beautify: 2000,
    rush: 5000
  }
};

const PriceEstimate = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedOptions, setSelectedOptions] = useState({
    copies: 1,
    highRes: false,
    backgroundChange: false,
    beautify: false,
    rush: false
  });
  
  const { processedImage, format } = location.state || {};

  useEffect(() => {
    if (!processedImage || !format) {
      navigate('/');
    }
  }, [processedImage, format, navigate]);

  const calculateTotal = () => {
    let total = prices.base;
    if (selectedOptions.highRes) total += prices.options.highRes;
    if (selectedOptions.backgroundChange) total += prices.options.backgroundChange;
    if (selectedOptions.beautify) total += prices.options.beautify;
    if (selectedOptions.rush) total += prices.options.rush;
    return total * selectedOptions.copies;
  };

  const handleOptionChange = (option, value) => {
    setSelectedOptions(prev => ({
      ...prev,
      [option]: value
    }));
  };

  const handleCheckout = () => {
    navigate('/checkout', {
      state: {
        ...location.state,
        options: selectedOptions,
        totalPrice: calculateTotal()
      }
    });
  };

  if (!processedImage || !format) return null;

  return (
    <PriceWrapper>
      <Title>가격 산정</Title>
      <ImagePreview src={processedImage} alt="Processed" />
      
      <PriceCard>
        <PriceRow>
          <span>기본 편집 비용</span>
          <span>{prices.base.toLocaleString()}원</span>
        </PriceRow>
        
        <PriceRow>
          <span>출력 매수</span>
          <OptionSelect
            value={selectedOptions.copies}
            onChange={(e) => handleOptionChange('copies', Number(e.target.value))}
          >
            {[1,2,3,4,5,6,7,8].map(num => (
              <option key={num} value={num}>{num}매</option>
            ))}
          </OptionSelect>
        </PriceRow>

        <PriceRow>
          <span>고해상도 파일 (4000x6000)</span>
          <input
            type="checkbox"
            checked={selectedOptions.highRes}
            onChange={(e) => handleOptionChange('highRes', e.target.checked)}
          />
        </PriceRow>

        <PriceRow>
          <span>배경 교체</span>
          <input
            type="checkbox"
            checked={selectedOptions.backgroundChange}
            onChange={(e) => handleOptionChange('backgroundChange', e.target.checked)}
          />
        </PriceRow>

        <PriceRow>
          <span>뷰티 보정</span>
          <input
            type="checkbox"
            checked={selectedOptions.beautify}
            onChange={(e) => handleOptionChange('beautify', e.target.checked)}
          />
        </PriceRow>

        <PriceRow>
          <span>긴급 처리 (1시간 이내)</span>
          <input
            type="checkbox"
            checked={selectedOptions.rush}
            onChange={(e) => handleOptionChange('rush', e.target.checked)}
          />
        </PriceRow>

        <TotalPrice>
          <span>최종 금액</span>
          <span>{calculateTotal().toLocaleString()}원</span>
        </TotalPrice>
      </PriceCard>

      <ButtonGroup>
        <Button onClick={() => navigate(-1)}>이전으로</Button>
        <Button primary="true" onClick={handleCheckout}>
          결제하기
        </Button>
      </ButtonGroup>
    </PriceWrapper>
  );
};

export default PriceEstimate;
