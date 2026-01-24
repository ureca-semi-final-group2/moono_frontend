export const ERROR_MESSAGES = {
  FETCH_FAILED: '데이터를 불러오는데 실패했습니다.',
  NETWORK_ERROR: '네트워크 오류가 발생했습니다.',
  SERVER_ERROR: '서버 오류가 발생했습니다.',
  UNKNOWN_ERROR: '알 수 없는 오류가 발생했습니다.',
  SEARCH_FAILED: '검색에 실패했습니다.',
  BILLING_DETAIL_FAILED: '청구서 상세 조회에 실패했습니다.',
  RESEND_FAILED: '청구서 재발송에 실패했습니다.',
  REQUIRED_PARAMS: '필수 파라미터를 입력해주세요.',
} as const;

export const SUCCESS_MESSAGES = {
  SAVE_SUCCESS: '저장되었습니다.',
  DELETE_SUCCESS: '삭제되었습니다.',
  UPDATE_SUCCESS: '수정되었습니다.',
  RESEND_SUCCESS: '청구서 발송이 요청되었습니다.',
} as const;
