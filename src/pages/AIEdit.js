import React from 'react';

const AIEdit = () => {
  return (
    <div style={{ padding: 20 }}>
      <h1>AI 편집 페이지</h1>
      <p>여기에 사용자가 업로드한 얼굴 사진을 불러와 GeminiAI MCP로 편집 요청을 보냅니다.</p>
      <ul>
        <li>사진 업로드 / 촬영 버튼</li>
        <li>편집 옵션 (증명사진, 여권사진, 배경 제거 등)</li>
        <li>미리보기 및 수정</li>
        <li>완료 시 가격 산정 페이지로 이동</li>
      </ul>
      <p style={{ color: '#666' }}>
        주의: 실제 GeminiAI MCP 연동은 백엔드에서 API 키를 안전하게 보관하고 구현해야 합니다.
      </p>
    </div>
  );
};

export default AIEdit;
