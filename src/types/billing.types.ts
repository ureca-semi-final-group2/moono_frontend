// 청구서 상세 응답
export interface BillingDetailResponse {
  billingId: number;
  publicInfoId: string;
  billingFee: number;
  billingDate: string;
  emailHtml: string;      // 청구서 HTML
  billingDetails: any;    // JSON 상세 데이터
}

// 청구서 기본 정보
export interface BillingInfo {
  billingId: number;
  userId: string;
  userName: string;
  billingMonth: string;
  totalAmount: number;
  billingDate: string;
}
