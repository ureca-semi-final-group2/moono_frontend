import type { BillingItem, BillingSearchResponse, BillingDetailResponse } from '../types/billing';

/**
 * Mock 청구서 데이터
 * 다양한 상태와 시나리오를 포함한 테스트용 데이터
 * [수정] billingId를 string으로 변경 - Java Long 타입의 정밀도 손실 방지
 */

// 청구서 목록 Mock 데이터
export const mockBillingItems: BillingItem[] = [
  {
    billingId: '1001',
    publicInfoId: 'PUB-001',
    userName: '김무너',
    userEmail: 'moono@uplus.co.kr',
    billingDate: '2024-01-15T09:00:00',
    sendStatus: 'COMPLETED',
    totalAmount: 55000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1002',
    publicInfoId: 'PUB-002',
    userName: '이홀맨',
    userEmail: 'holeman@uplus.co.kr',
    billingDate: '2024-01-15T09:05:00',
    sendStatus: 'FAILED',
    totalAmount: 48000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1003',
    publicInfoId: 'PUB-003',
    userName: '박철수',
    userEmail: 'chulsoo.park@uplus.co.kr',
    billingDate: '2024-01-15T09:10:00',
    sendStatus: 'SEND_PENDING',
    totalAmount: 62000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1004',
    publicInfoId: 'PUB-004',
    userName: '최영희',
    userEmail: 'younghee.choi@uplus.co.kr',
    billingDate: '2024-01-15T22:30:00',
    sendStatus: 'IN_QUIET_HOUR',
    totalAmount: 71000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1005',
    publicInfoId: 'PUB-005',
    userName: '정민수',
    userEmail: 'minsoo.jung@uplus.co.kr',
    billingDate: '2024-01-16T10:00:00',
    sendStatus: 'COMPLETED',
    totalAmount: 45000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1006',
    publicInfoId: 'PUB-006',
    userName: '강서연',
    userEmail: 'seoyeon.kang@uplus.co.kr',
    billingDate: '2024-01-16T10:15:00',
    sendStatus: 'FAILED',
    totalAmount: 58000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1007',
    publicInfoId: 'PUB-007',
    userName: '윤지혜',
    userEmail: 'jihye.yoon@uplus.co.kr',
    billingDate: '2024-01-16T10:30:00',
    sendStatus: 'COMPLETED',
    totalAmount: 39000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1008',
    publicInfoId: 'PUB-008',
    userName: '임태영',
    userEmail: 'taeyoung.lim@uplus.co.kr',
    billingDate: '2024-01-16T11:00:00',
    sendStatus: 'SEND_PENDING',
    totalAmount: 67000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1009',
    publicInfoId: 'PUB-009',
    userName: '송미라',
    userEmail: 'mira.song@uplus.co.kr',
    billingDate: '2024-01-16T11:20:00',
    sendStatus: 'COMPLETED',
    totalAmount: 52000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1010',
    publicInfoId: 'PUB-010',
    userName: '한동훈',
    userEmail: 'donghoon.han@uplus.co.kr',
    billingDate: '2024-01-16T11:45:00',
    sendStatus: 'FAILED',
    totalAmount: 44000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1011',
    publicInfoId: 'PUB-011',
    userName: '오세진',
    userEmail: 'sejin.oh@uplus.co.kr',
    billingDate: '2024-01-17T09:00:00',
    sendStatus: 'COMPLETED',
    totalAmount: 73000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1012',
    publicInfoId: 'PUB-012',
    userName: '배수지',
    userEmail: 'suzy.bae@uplus.co.kr',
    billingDate: '2024-01-17T09:30:00',
    sendStatus: 'IN_QUIET_HOUR',
    totalAmount: 41000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1013',
    publicInfoId: 'PUB-013',
    userName: '안재현',
    userEmail: 'jaehyun.ahn@uplus.co.kr',
    billingDate: '2024-01-17T10:00:00',
    sendStatus: 'COMPLETED',
    totalAmount: 59000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1014',
    publicInfoId: 'PUB-014',
    userName: '류현진',
    userEmail: 'hyunjin.ryu@uplus.co.kr',
    billingDate: '2024-01-17T10:30:00',
    sendStatus: 'FAILED',
    totalAmount: 65000,
    billingMonth: '2024-01',
  },
  {
    billingId: '1015',
    publicInfoId: 'PUB-015',
    userName: '김유정',
    userEmail: 'yujung.kim@uplus.co.kr',
    billingDate: '2024-01-17T11:00:00',
    sendStatus: 'SEND_PENDING',
    totalAmount: 47000,
    billingMonth: '2024-01',
  },
];

/**
 * 청구서 HTML 템플릿 Mock 데이터
 * [수정] Record<string, string>으로 변경
 */
export const mockBillingHtmlTemplates: Record<string, string> = {
  '1001': `
    <!DOCTYPE html>
    <html lang="ko">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Pretendard', sans-serif; padding: 20px; background-color: #f9fafb; }
        .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; }
        .header { background: linear-gradient(135deg, #E6007E, #FF1493); color: white; padding: 30px; border-radius: 8px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { padding: 30px 0; }
        .billing-info { background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .billing-info h2 { color: #E6007E; margin-top: 0; }
        .amount { font-size: 32px; font-weight: bold; color: #E6007E; text-align: center; margin: 20px 0; }
        .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>U+모바일 청구서</h1>
          <p>2024년 1월 청구 내역입니다</p>
        </div>
        
        <div class="content">
          <div class="billing-info">
            <h2>고객 정보</h2>
            <p><strong>이름:</strong> 김무너</p>
            <p><strong>이메일:</strong> mo***@uplus.co.kr</p>
            <p><strong>청구월:</strong> 2024년 1월</p>
          </div>
          
          <div class="amount">
            청구 금액: 55,000원
          </div>
          
          <div class="billing-info">
            <h2>상세 내역</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid #e5e7eb;">
                <td style="padding: 10px;">기본 요금</td>
                <td style="text-align: right; padding: 10px;">40,000원</td>
              </tr>
              <tr style="border-bottom: 1px solid #e5e7eb;">
                <td style="padding: 10px;">데이터 추가 요금</td>
                <td style="text-align: right; padding: 10px;">10,000원</td>
              </tr>
              <tr style="border-bottom: 1px solid #e5e7eb;">
                <td style="padding: 10px;">부가세</td>
                <td style="text-align: right; padding: 10px;">5,000원</td>
              </tr>
            </table>
          </div>
        </div>
        
        <div class="footer">
          <p>본 메일은 발신전용입니다.</p>
          <p>문의사항은 U+ 고객센터(101)로 연락주세요.</p>
          <p>© 2024 LG U+. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `,
};

/**
 * 모든 청구서에 대한 기본 HTML 템플릿 생성
 */
export const generateMockHtmlTemplate = (item: BillingItem): string => {
  // 특정 billingId에 대한 커스텀 템플릿이 있으면 반환
  if (mockBillingHtmlTemplates[item.billingId]) {
    return mockBillingHtmlTemplates[item.billingId];
  }

  // 기본 템플릿 생성
  return `
    <!DOCTYPE html>
    <html lang="ko">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Pretendard', sans-serif; padding: 20px; background-color: #f9fafb; }
        .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; }
        .header { background: linear-gradient(135deg, #E6007E, #FF1493); color: white; padding: 30px; border-radius: 8px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { padding: 30px 0; }
        .billing-info { background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .billing-info h2 { color: #E6007E; margin-top: 0; }
        .amount { font-size: 32px; font-weight: bold; color: #E6007E; text-align: center; margin: 20px 0; }
        .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>U+모바일 청구서</h1>
          <p>${item.billingMonth} 청구 내역입니다</p>
        </div>
        
        <div class="content">
          <div class="billing-info">
            <h2>고객 정보</h2>
            <p><strong>이름:</strong> ${item.userName}</p>
            <p><strong>이메일:</strong> ${item.userEmail.replace(/(.{2})(.*)(@.*)/, '$1***$3')}</p>
            <p><strong>청구월:</strong> ${item.billingMonth}</p>
          </div>
          
          <div class="amount">
            청구 금액: ${item.totalAmount.toLocaleString('ko-KR')}원
          </div>
          
          <div class="billing-info">
            <h2>상세 내역</h2>
            <p>청구서 ID: ${item.billingId}</p>
            <p>공개 정보 ID: ${item.publicInfoId}</p>
          </div>
        </div>
        
        <div class="footer">
          <p>본 메일은 발신전용입니다.</p>
          <p>문의사항은 U+ 고객센터(101)로 연락주세요.</p>
          <p>© 2024 LG U+. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

/**
 * 청구서 상세 정보 Mock 데이터 생성
 * [수정] billingId 파라미터를 string으로 변경
 */
export const generateMockBillingDetail = (billingId: string): BillingDetailResponse | null => {
  const item = mockBillingItems.find((item) => item.billingId === billingId);
  
  if (!item) {
    return null;
  }

  const maskedEmail = item.userEmail.replace(/(.{2})(.*)(@.*)/, '$1***$3');

  return {
    billingId: item.billingId,
    userName: item.userName,
    userEmail: maskedEmail,
    billingMonth: item.billingMonth,
    sendStatus: item.sendStatus,
    htmlSubject: `[U+모바일] ${item.billingMonth} 청구서가 도착했습니다`,
    htmlContent: generateMockHtmlTemplate(item),
  };
};

/**
 * 검색 조건에 맞는 Mock 데이터 필터링
 */
export const filterMockBillingItems = (
  keyword?: string,
  sendStatus?: string
): BillingItem[] => {
  let filtered = [...mockBillingItems];

  // 키워드 필터링 (이름 또는 이메일 부분 일치)
  if (keyword && keyword.trim()) {
    const lowerKeyword = keyword.toLowerCase().trim();
    filtered = filtered.filter(
      (item) =>
        item.userName.toLowerCase().includes(lowerKeyword) ||
        item.userEmail.toLowerCase().includes(lowerKeyword)
    );
  }

  // 상태 필터링
  if (sendStatus) {
    filtered = filtered.filter((item) => item.sendStatus === sendStatus);
  }

  return filtered;
};

/**
 * 페이지네이션 적용
 */
export const paginateMockData = (
  items: BillingItem[],
  page: number = 0,
  size: number = 10
): BillingSearchResponse => {
  const totalElements = items.length;
  const totalPages = Math.ceil(totalElements / size);
  const startIndex = page * size;
  const endIndex = startIndex + size;
  const paginatedItems = items.slice(startIndex, endIndex);

  return {
    totalElements,
    totalPages,
    number: page,
    size,
    content: paginatedItems,
  };
};
