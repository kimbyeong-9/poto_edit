import React from 'react';

const PriceEstimate = () => {
  return (
    <div style={{ padding: 20 }}>
      <h1>가격 산정</h1>
      <p>촬영된 사진과 선택한 편집 옵션을 기반으로 예상 가격을 표시합니다.</p>
      <ul>
        <li>기본 편집 비용: 예) 5,000원</li>
        <li>옵션별 추가 비용: 배경 교체, 고해상도 파일 등</li>
        <li>수량 및 최종 금액</li>
      </ul>
      <p>계속하려면 결제 페이지로 이동하세요.</p>
    </div>
  );
};

export default PriceEstimate;
