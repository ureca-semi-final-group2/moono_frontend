import type { FailLogItem } from '../types/failure';

/**
 * Mock 발송 실패 내역 데이터
 * 테스트용 가짜 데이터 (PENDING 상태만 포함)
 */

// 실패 내역 목록 Mock 데이터 (총 42건)
export const mockFailLogItems: FailLogItem[] = [
  {
    id: 101,
    name: '김무너',
    phoneNumber: '010-1234-5678',
    status: 'PENDING',
  },
  {
    id: 102,
    name: '이홀맨',
    phoneNumber: '010-2345-6789',
    status: 'PENDING',
  },
  {
    id: 103,
    name: '박철수',
    phoneNumber: '010-3456-7890',
    status: 'PENDING',
  },
  {
    id: 104,
    name: '최영희',
    phoneNumber: '010-4567-8901',
    status: 'PENDING',
  },
  {
    id: 105,
    name: '정민수',
    phoneNumber: '010-5678-9012',
    status: 'PENDING',
  },
  {
    id: 106,
    name: '강지은',
    phoneNumber: '010-6789-0123',
    status: 'PENDING',
  },
  {
    id: 107,
    name: '윤서연',
    phoneNumber: '010-7890-1234',
    status: 'PENDING',
  },
  {
    id: 108,
    name: '장동건',
    phoneNumber: '010-8901-2345',
    status: 'PENDING',
  },
  {
    id: 109,
    name: '임수정',
    phoneNumber: '010-9012-3456',
    status: 'PENDING',
  },
  {
    id: 110,
    name: '조인성',
    phoneNumber: '010-0123-4567',
    status: 'PENDING',
  },
  {
    id: 111,
    name: '송혜교',
    phoneNumber: '010-1111-2222',
    status: 'PENDING',
  },
  {
    id: 112,
    name: '현빈',
    phoneNumber: '010-2222-3333',
    status: 'PENDING',
  },
  {
    id: 113,
    name: '전지현',
    phoneNumber: '010-3333-4444',
    status: 'PENDING',
  },
  {
    id: 114,
    name: '이민호',
    phoneNumber: '010-4444-5555',
    status: 'PENDING',
  },
  {
    id: 115,
    name: '수지',
    phoneNumber: '010-5555-6666',
    status: 'PENDING',
  },
  {
    id: 116,
    name: '공유',
    phoneNumber: '010-6666-7777',
    status: 'PENDING',
  },
  {
    id: 117,
    name: '아이유',
    phoneNumber: '010-7777-8888',
    status: 'PENDING',
  },
  {
    id: 118,
    name: '박보검',
    phoneNumber: '010-8888-9999',
    status: 'PENDING',
  },
  {
    id: 119,
    name: '김태희',
    phoneNumber: '010-9999-0000',
    status: 'PENDING',
  },
  {
    id: 120,
    name: '정우성',
    phoneNumber: '010-0000-1111',
    status: 'PENDING',
  },
  {
    id: 121,
    name: '한지민',
    phoneNumber: '010-1122-3344',
    status: 'PENDING',
  },
  {
    id: 122,
    name: '이정재',
    phoneNumber: '010-2233-4455',
    status: 'PENDING',
  },
  {
    id: 123,
    name: '손예진',
    phoneNumber: '010-3344-5566',
    status: 'PENDING',
  },
  {
    id: 124,
    name: '김수현',
    phoneNumber: '010-4455-6677',
    status: 'PENDING',
  },
  {
    id: 125,
    name: '서현진',
    phoneNumber: '010-5566-7788',
    status: 'PENDING',
  },
  {
    id: 126,
    name: '유아인',
    phoneNumber: '010-6677-8899',
    status: 'PENDING',
  },
  {
    id: 127,
    name: '김고은',
    phoneNumber: '010-7788-9900',
    status: 'PENDING',
  },
  {
    id: 128,
    name: '이종석',
    phoneNumber: '010-8899-0011',
    status: 'PENDING',
  },
  {
    id: 129,
    name: '박신혜',
    phoneNumber: '010-9900-1122',
    status: 'PENDING',
  },
  {
    id: 130,
    name: '강동원',
    phoneNumber: '010-0011-2233',
    status: 'PENDING',
  },
  {
    id: 131,
    name: '한효주',
    phoneNumber: '010-1212-3434',
    status: 'PENDING',
  },
  {
    id: 132,
    name: '유지태',
    phoneNumber: '010-2323-4545',
    status: 'PENDING',
  },
  {
    id: 133,
    name: '김희선',
    phoneNumber: '010-3434-5656',
    status: 'PENDING',
  },
  {
    id: 134,
    name: '소지섭',
    phoneNumber: '010-4545-6767',
    status: 'PENDING',
  },
  {
    id: 135,
    name: '고현정',
    phoneNumber: '010-5656-7878',
    status: 'PENDING',
  },
  {
    id: 136,
    name: '조진웅',
    phoneNumber: '010-6767-8989',
    status: 'PENDING',
  },
  {
    id: 137,
    name: '김혜수',
    phoneNumber: '010-7878-9090',
    status: 'PENDING',
  },
  {
    id: 138,
    name: '하정우',
    phoneNumber: '010-8989-0101',
    status: 'PENDING',
  },
  {
    id: 139,
    name: '전도연',
    phoneNumber: '010-9090-1212',
    status: 'PENDING',
  },
  {
    id: 140,
    name: '이병헌',
    phoneNumber: '010-0101-2323',
    status: 'PENDING',
  },
  {
    id: 141,
    name: '김태리',
    phoneNumber: '010-1313-2424',
    status: 'PENDING',
  },
  {
    id: 142,
    name: '정해인',
    phoneNumber: '010-2424-3535',
    status: 'PENDING',
  },
];

/**
 * 페이지네이션 적용
 * 
 * @param page - 페이지 번호 (0부터 시작)
 * @param size - 페이지당 개수
 * @returns 페이지네이션된 결과
 */
export const paginateFailLogs = (page: number, size: number) => {
  const startIndex = page * size;
  const endIndex = startIndex + size;
  const items = mockFailLogItems.slice(startIndex, endIndex);

  return {
    totalCount: mockFailLogItems.length,
    items,
  };
};

/**
 * Mock 데이터 관리용 변수
 * (일괄 발송 시 데이터를 비우기 위해 사용)
 */
let currentMockData = [...mockFailLogItems];

/**
 * 현재 Mock 데이터 가져오기
 */
export const getCurrentFailLogs = (page: number, size: number) => {
  const startIndex = page * size;
  const endIndex = startIndex + size;
  const items = currentMockData.slice(startIndex, endIndex);

  return {
    totalCount: currentMockData.length,
    items,
  };
};

/**
 * Mock 데이터 초기화 (일괄 발송 후 시뮬레이션)
 */
export const clearMockFailLogs = () => {
  const clearedCount = currentMockData.length;
  currentMockData = [];
  return clearedCount;
};

/**
 * Mock 데이터 복원 (테스트용)
 */
export const resetMockFailLogs = () => {
  currentMockData = [...mockFailLogItems];
};
