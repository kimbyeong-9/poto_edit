import React from 'react';

const Checkout = () => {
  return (
    <div style={{ padding: 20 }}>
      <h1>결제</h1>
      <p>결제 연동(예: Stripe, Toss 등)을 여기에 구현합니다.</p>
      <ul>
        <li>주문 정보 요약</li>
        <li>결제 수단 선택</li>
        <li>결제 완료 후 영수증 및 다운로드 링크 제공</li>
      </ul>
      <p style={{ color: '#666' }}>
        주의: 실제 결제 연동은 테스트 키와 보안을 갖춘 서버사이드 구현이 필요합니다.
      </p>
    </div>
  );
};

export default Checkout;
