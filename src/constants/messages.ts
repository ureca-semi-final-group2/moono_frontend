export const ERROR_MESSAGES = {
  // 공통 에러
  FETCH_FAILED: '데이터를 불러오는데 실패했습니다.',
  NETWORK_ERROR: '네트워크 오류가 발생했습니다.',
  SERVER_ERROR: '서버 오류가 발생했습니다.',
  UNKNOWN_ERROR: '알 수 없는 오류가 발생했습니다.',
  REQUIRED_PARAMS: '필수 파라미터를 입력해주세요.',
  
  // 청구서 관련 에러
  SEARCH_FAILED: '검색에 실패했습니다.',
  BILLING_DETAIL_FAILED: '청구서 상세 조회에 실패했습니다.',
  RESEND_FAILED: '청구서 재발송에 실패했습니다.',
  
  // 발송 실패 내역 관련 에러
  FAILURE_FETCH_FAILED: '발송 실패 내역을 불러오지 못했습니다.',
  SMS_SEND_FAILED: 'SMS 발송에 실패했습니다.',
  NO_ITEMS_TO_SEND: '발송할 내역이 없습니다.',
  
  // 대시보드 관련 에러
  DASHBOARD_FETCH_FAILED: '대시보드 데이터를 불러오는 중 오류가 발생했습니다.',
} as const;

export const SUCCESS_MESSAGES = {
  // 공통 성공
  SAVE_SUCCESS: '저장되었습니다.',
  DELETE_SUCCESS: '삭제되었습니다.',
  UPDATE_SUCCESS: '수정되었습니다.',
  
  // 청구서 관련 성공
  RESEND_SUCCESS: '청구서 발송이 요청되었습니다.',
  
  // 발송 실패 내역 관련 성공
  SMS_SEND_SUCCESS: 'SMS 발송이 완료되었습니다.',
  BULK_SMS_SEND: 'SMS 일괄 발송이 완료되었습니다.',
  FAILURE_LIST_REFRESHED: '목록이 새로고침되었습니다.',
} as const;

export const CONFIRM_MESSAGES = {
  // 청구서 관련 확인
  RESEND_BILLING: '청구서를 강제 발송하시겠습니까?\n\n비동기로 처리되며, 완료까지 시간이 소요될 수 있습니다.',
  
  // 발송 실패 내역 관련 확인
  BULK_SMS_SEND: (count: number) => 
    `현재 대기 중인 ${count}명의 회원에게 SMS를 일괄 발송하시겠습니까?`,
} as const;

export const INFO_MESSAGES = {
  // 공통 안내
  NO_DATA: '조회된 데이터가 없습니다.',
  LOADING: '데이터를 불러오는 중입니다...',
  
  // 발송 실패 내역 관련 안내
  NO_FAILURE_LOGS: '조회된 실패 내역이 없습니다.',
} as const;
