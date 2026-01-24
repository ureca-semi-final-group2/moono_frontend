// 성공 메시지
export const SUCCESS_MESSAGES = {
  FORCE_SEND: '발송 요청되었습니다.',
  SMS_SEND: 'SMS 전송이 완료되었습니다.',
  REFRESH: '목록을 새로고침했습니다.',
  BULK_SMS_SEND: '전체 SMS 발송이 요청되었습니다.',
} as const;

// 에러 메시지
export const ERROR_MESSAGES = {
  NETWORK_ERROR: '네트워크 오류가 발생했습니다.',
  UNKNOWN_ERROR: '알 수 없는 오류가 발생했습니다.',
  INVALID_INPUT: '입력값을 확인해주세요.',
  SEARCH_FAILED: '검색에 실패했습니다.',
  SEND_FAILED: '발송에 실패했습니다.',
  FETCH_FAILED: '데이터를 불러오는데 실패했습니다.',
} as const;

// 확인 메시지
export const CONFIRM_MESSAGES = {
  FORCE_SEND: (name: string, month: string) => 
    `${name} 님의 ${month}월 청구서를 즉시 발송하시겠습니까?`,
  SMS_SEND: (name: string) => 
    `${name} 님에게 SMS를 전송하시겠습니까?`,
  BULK_SMS_SEND: (count: number) => 
    `총 ${count}건의 SMS를 일괄 전송하시겠습니까?`,
} as const;

// 안내 메시지
export const INFO_MESSAGES = {
  NO_SEARCH_RESULT: '검색 결과가 없습니다.',
  NO_DATA: '데이터가 없습니다.',
  LOADING: '로딩 중...',
  SMS_CONVERSION_INFO: '이메일 발송이 실패한 청구서를 SMS로 전환 발송합니다.',
} as const;
