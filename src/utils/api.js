import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadImage = async (imageFile, format) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  formData.append('format', format);

  try {
    const response = await api.post('/api/process-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('이미지 처리 중 오류가 발생했습니다.');
  }
};

export const getImageFormats = async () => {
  try {
    const response = await api.get('/api/formats');
    return response.data;
  } catch (error) {
    return [];
  }
};