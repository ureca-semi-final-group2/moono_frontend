import axios from 'axios';

/**
 * Axios 인스턴스 생성
 * - 모든 API 요청에서 공통으로 사용
 * - baseURL, timeout, headers 등을 중앙에서 관리
 */
const api = axios.create({
  baseURL: '', // 상대 경로 사용 (Vite proxy 설정 활용)
  timeout: 10000, // 10초 타임아웃
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * 요청 인터셉터
 * - 필요시 인증 토큰 추가 등의 작업 수행
 */
api.interceptors.request.use(
  (config) => {
    // TODO: 인증 토큰이 필요한 경우 여기서 추가
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * 응답 인터셉터
 * - 에러 응답 통합 처리
 */
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // 에러 메시지 통합 처리
    if (error.response) {
      // 서버가 응답을 반환한 경우
      console.error('API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      // 요청은 보냈지만 응답을 받지 못한 경우
      console.error('Network Error:', error.request);
    } else {
      // 요청 설정 중 에러가 발생한 경우
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
