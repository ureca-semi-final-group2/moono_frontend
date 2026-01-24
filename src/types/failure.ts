// src/types/failure.ts

// 1. 실패 내역 아이템 (GET 응답 내부)
export interface FailLogItem {
  id: number;
  name: string;
  phoneNumber: string; // 마스킹 된 상태로 옴
  status: 'PENDING';   // 현재는 PENDING만 옴
}

// 2. 리스트 조회 응답 (GET)
export interface FailLogResponse {
  totalCount: number;
  items: FailLogItem[];
}

// 3. 일괄 발송 응답 (POST)
export interface BatchSmsResponse {
  successCount: number;
  failedCount: number;
  totalProcessed: number;
}