// 발송 상태 타입
export type SendStatus = 
  | 'CREATED' 
  | 'SEND_PENDING' 
  | 'IN_QUIET_HOUR' 
  | 'SENDING' 
  | 'COMPLETED' 
  | 'FAILED';

// 유저 검색 파라미터
export interface UserSearchParams {
  keyword: string;        // 이름 or 전화번호
  targetMonth: string;    // YYYY-MM 형식
}

// 유저 검색 결과
export interface UserSearchResult {
  userId: string;
  name: string;
  phoneNumber: string;
  sendStatus: SendStatus;
  billingId: number;
}
