import axios, { AxiosError, AxiosInstance } from 'axios';
import { ERROR_MESSAGES } from '../constants/messages';

// Axios 인스턴스 생성
const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터
api.interceptors.request.use(
  (config) => {
    // 토큰이 필요한 경우
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    // 에러 처리
    let errorMessage = ERROR_MESSAGES.UNKNOWN_ERROR;

    if (error.response) {
      // 서버 응답이 있는 경우
      const status = error.response.status;
      
      switch (status) {
        case 400:
          errorMessage = ERROR_MESSAGES.INVALID_INPUT;
          break;
        case 401:
          errorMessage = '인증이 필요합니다.';
          // 필요시 로그인 페이지로 리다이렉트
          break;
        case 403:
          errorMessage = '권한이 없습니다.';
          break;
        case 404:
          errorMessage = '요청한 데이터를 찾을 수 없습니다.';
          break;
        case 500:
          errorMessage = '서버 오류가 발생했습니다.';
          break;
        default:
          errorMessage = error.response.data?.message || ERROR_MESSAGES.UNKNOWN_ERROR;
      }
    } else if (error.request) {
      // 요청은 보냈지만 응답이 없는 경우
      errorMessage = ERROR_MESSAGES.NETWORK_ERROR;
    }

    // 에러 메시지를 포함한 객체 반환
    return Promise.reject({
      message: errorMessage,
      originalError: error,
    });
  }
);

export default api;
