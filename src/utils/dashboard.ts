/**
 * 대시보드 관련 유틸리티 함수
 */

/**
 * 퍼센트 계산 (소수점 1자리, 반올림)
 * @param value - 분자
 * @param total - 분모
 * @returns 퍼센트 값 (예: 58.0)
 */
export const calcPercentage = (value: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((value / total) * 1000) / 10;
};

/**
 * 퍼센트 포맷팅 (문자열)
 * @param value - 분자
 * @param total - 분모
 * @returns 포맷된 퍼센트 문자열 (예: "58.0%")
 */
export const formatPercentage = (value: number, total: number): string => {
  return `${calcPercentage(value, total).toFixed(1)}%`;
};

/**
 * 숫자 포맷팅 (천 단위 콤마)
 * @param value - 숫자
 * @returns 포맷된 문자열 (예: "1,000,000")
 */
export const formatNumber = (value: number): string => {
  return value.toLocaleString();
};
