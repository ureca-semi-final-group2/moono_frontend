/**
 * API 조건부 Export
 * 
 * 환경변수(VITE_USE_MOCK)에 따라 Mock API 또는 실제 API를 자동으로 선택
 * 
 * 사용법:
 * - .env에서 VITE_USE_MOCK=true 설정 → Mock API 사용
 * - .env에서 VITE_USE_MOCK=false 설정 → 실제 API 사용
 */

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

if (USE_MOCK) {
  console.log('🎭 Mock API 모드 활성화');
  console.log('💡 실제 API로 전환하려면 .env에서 VITE_USE_MOCK=false로 설정하세요');
  
  // Mock API export
  import('./billingApi.mock');
} else {
  console.log('🌐 실제 API 모드 활성화');
  console.log('💡 Mock API로 전환하려면 .env에서 VITE_USE_MOCK=true로 설정하세요');
  
  // 실제 API export
  import('./billingApi');
}
