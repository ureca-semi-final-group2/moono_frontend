/**
 * API 조건부 Export
 * 환경변수(VITE_USE_MOCK)에 따라 Mock API 또는 실제 API를 선택하여 내보냄
 */

// 1. 두 파일의 모든 함수를 객체 형태로 가져옵니다.
import * as RealApi from './billingApi';
import * as MockApi from './billingApi.mock';

// 2. 환경변수 확인
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

// 3. 로그 출력
if (USE_MOCK) {
  console.log('🎭 Mock API 모드 활성화');
  console.log('💡 실제 API로 전환하려면 .env에서 VITE_USE_MOCK=false로 설정하세요');
} else {
  console.log('🌐 실제 API 모드 활성화');
  console.log('💡 Mock API로 전환하려면 .env에서 VITE_USE_MOCK=true로 설정하세요');
}

// 4. [핵심] 조건에 따라 사용할 함수를 결정하고 내보냅니다 (Export)
// 이렇게 해야 다른 파일에서 import { searchBillings } from ... 형태로 쓸 수 있습니다.

export const searchBillings = USE_MOCK 
  ? MockApi.searchBillings 
  : RealApi.searchBillings;

export const getBillingPreview = USE_MOCK 
  ? MockApi.getBillingPreview 
  : RealApi.getBillingPreview;

export const resendBilling = USE_MOCK 
  ? MockApi.resendBilling 
  : RealApi.resendBilling;