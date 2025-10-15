import React, { useState } from 'react';
import { processWithGemini } from '../utils/geminiUtils';

export default function GeminiTest() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setError(null);
    }
  };

  const handleTest = async () => {
    if (!image) {
      setError('이미지를 선택해주세요');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      // Gemini API 테스트
      const response = await processWithGemini(
        image, 
        'id-photo',  // 테스트용 포맷
        { customInstructions: '배경을 흰색으로 변경해주세요' }
      );

      setResult(response);
      console.log('Gemini 응답:', response);
    } catch (err) {
      setError(err.message);
      console.error('Gemini 처리 중 오류:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gemini API 테스트</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <input type="file" 
               accept="image/*" 
               onChange={handleImageChange} />
      </div>

      <button 
        onClick={handleTest}
        disabled={!image || loading}
        style={{ padding: '10px 20px' }}>
        {loading ? '처리 중...' : 'Gemini로 이미지 처리하기'}
      </button>

      {error && (
        <div style={{ color: 'red', marginTop: '10px' }}>
          오류: {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: '20px' }}>
          <h3>처리 결과:</h3>
          <pre style={{ whiteSpace: 'pre-wrap' }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}