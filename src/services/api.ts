import axios, { AxiosError } from 'axios';

/**
 * 타임아웃 에러인지 확인하는 유틸리티 함수
 */
export const isTimeoutError = (error: unknown): boolean => {
  if (axios.isAxiosError(error)) {
    return error.code === 'ECONNABORTED' || error.message?.includes('timeout');
  }
  return false;
};

/**
 * 네트워크 에러인지 확인하는 유틸리티 함수
 */
export const isNetworkError = (error: unknown): boolean => {
  if (axios.isAxiosError(error)) {
    return !error.response && !!error.request;
  }
  return false;
};

/**
 * 에러 메시지를 사용자 친화적으로 변환
 */
export const getErrorMessage = (error: unknown): string => {
  if (isTimeoutError(error)) {
    return '서버 응답 시간이 초과되었습니다. 데이터가 많아 조회에 시간이 걸릴 수 있습니다. 잠시 후 다시 시도해주세요.';
  }
  if (isNetworkError(error)) {
    return '네트워크 연결을 확인해주세요.';
  }
  if (axios.isAxiosError(error) && error.response) {
    const status = error.response.status;
    const data = error.response.data;
    
    // 백엔드에서 보낸 에러 메시지가 있으면 우선 사용
    if (data && typeof data === 'object') {
      if (data.message) return data.message;
      if (data.error) return data.error;
    }
    
    // 상태 코드별 기본 메시지
    if (status === 400) return '잘못된 요청입니다. 입력한 정보를 확인해주세요.';
    if (status === 401) return '인증이 필요합니다.';
    if (status === 403) return '접근 권한이 없습니다.';
    if (status === 404) return '요청한 데이터를 찾을 수 없습니다.';
    if (status === 500) return '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
  }
  return '알 수 없는 오류가 발생했습니다.';
};

/**
 * Axios 인스턴스 생성
 * - 모든 API 요청에서 공통으로 사용
 * - baseURL, timeout, headers 등을 중앙에서 관리
 */
const api = axios.create({
  // 상대 경로 사용
  // - 개발 환경: Vite proxy를 통해 /api 요청이 백엔드로 프록시됨
  // - 프로덕션: 같은 도메인에서 /api로 요청 (reverse proxy 또는 같은 서버)
  baseURL: '',
  timeout: 300000, // 5분 타임아웃 (운영 환경 대용량 데이터 고려)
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
  (error: AxiosError) => {
    // 타임아웃 에러 특별 처리
    if (isTimeoutError(error)) {
      console.error('Timeout Error: 요청 시간이 초과되었습니다.');
      const timeoutError = new Error(getErrorMessage(error));
      (timeoutError as any).isTimeout = true;
      return Promise.reject(timeoutError);
    }

    // 네트워크 에러 특별 처리
    if (isNetworkError(error)) {
      console.error('Network Error:', error.request);
      const networkError = new Error(getErrorMessage(error));
      (networkError as any).isNetwork = true;
      return Promise.reject(networkError);
    }

    // 서버 응답 에러 처리
    if (error.response) {
      const errorDetails = {
        status: error.response.status,
        statusText: error.response.statusText,
        url: error.config?.url,
        fullUrl: error.config?.baseURL ? `${error.config.baseURL}${error.config.url}` : error.config?.url,
        method: error.config?.method,
        data: error.response.data,
        headers: error.response.headers,
        requestHeaders: error.config?.headers,
      };
      
      console.error('API Error:', errorDetails);
      
      // 400 에러인 경우 더 자세한 정보 출력
      if (error.response.status === 400) {
        console.error('400 Bad Request 상세 정보:', {
          요청_URL: errorDetails.fullUrl,
          요청_메서드: errorDetails.method,
          응답_데이터: errorDetails.data,
          요청_헤더: errorDetails.requestHeaders,
        });
      }
      
      const serverError = new Error(getErrorMessage(error));
      (serverError as any).status = error.response.status;
      (serverError as any).responseData = error.response.data;
      (serverError as any).errorDetails = errorDetails;
      return Promise.reject(serverError);
    }

    // 기타 에러
    console.error('Error:', error.message);
    return Promise.reject(new Error(getErrorMessage(error)));
  }
);

export default api;
