import React, { useState, useEffect } from 'react';
import { RefreshCw, Send, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import Modal from '../../components/common/Modal';
import type { FailLogItem, FailLogResponse, BatchSmsResponse } from '../../types/failure'; // 위에서 만든 타입 import

const FailureHistory = () => {
  // --- 상태 관리 ---
  const [items, setItems] = useState<FailLogItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(0); // 현재 페이지 (0부터 시작)
  const pageSize = 20; // 페이지당 개수

  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- 1. 데이터 조회 (GET) ---
  const fetchFailLogs = async (targetPage: number) => {
    setIsLoading(true);
    try {
      // 실제 백엔드 API 호출
      // 쿼리 파라미터: page, size
      const response = await fetch(`/api/v1/emailFailLogs?page=${targetPage}&size=${pageSize}`);
      
      if (!response.ok) {
        throw new Error('데이터 조회 실패');
      }

      const data: FailLogResponse = await response.json();
      
      setItems(data.items);
      setTotalCount(data.totalCount);
      setPage(targetPage); // 페이지 상태 업데이트
    } catch (error) {
      console.error(error);
      alert('데이터를 불러오는 중 오류가 발생했습니다.');
      // (테스트용) 백엔드가 없어서 에러가 나면 임시 목업 데이터를 보여주고 싶다면 여기에 작성
    } finally {
      setIsLoading(false);
    }
  };

  // 초기 로드
  useEffect(() => {
    fetchFailLogs(0);
  }, []);

  // --- 2. 일괄 발송 (POST) ---
  const handleBatchSend = async () => {
    try {
      const response = await fetch('/api/v1/emailFailLogs/batch-sms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}), // 빈 Body 전송
      });

      if (!response.ok) {
        throw new Error('발송 요청 실패');
      }

      const result: BatchSmsResponse = await response.json();

      // 1. 모달 닫기
      setIsModalOpen(false);

      // 2. 결과 알림 (기획 요구사항: "XX건 발송 완료!")
      alert(`${result.successCount}건 발송 완료!`);

      // 3. 목록 재조회 (리프레시) - 보통 다 처리되면 목록이 비워지므로 0페이지로 이동
      fetchFailLogs(0);

    } catch (error) {
      console.error(error);
      alert('발송 처리 중 오류가 발생했습니다.');
    }
  };

  // --- 페이지네이션 계산 ---
  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="space-y-6">
      {/* 헤더 & 액션 버튼 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#333333]">발송 실패 내역</h2>
          <p className="text-[#666666]">SMS 전환이 필요한 회원 목록입니다. (총 {totalCount}명)</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => fetchFailLogs(0)}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <RefreshCw size={16} className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            새로고침
          </button>
          
          <button 
            onClick={() => {
              if (totalCount === 0) {
                alert('발송할 내역이 없습니다.');
                return;
              }
              setIsModalOpen(true);
            }}
            disabled={totalCount === 0}
            className={`flex items-center px-4 py-2 text-white rounded-md shadow-md transition-colors ${
              totalCount === 0 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-[#E6007E] hover:bg-[#C2006A]'
            }`}
          >
            <Send size={16} className="mr-2" />
            SMS 일괄 발송
          </button>
        </div>
      </div>

      {/* 테이블 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden min-h-[400px] flex flex-col justify-between">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F4F4F4] text-[#333333] text-sm uppercase tracking-wider">
              <th className="px-6 py-4 font-bold border-b border-gray-200">ID</th>
              <th className="px-6 py-4 font-bold border-b border-gray-200">회원명</th>
              <th className="px-6 py-4 font-bold border-b border-gray-200">전화번호</th>
              <th className="px-6 py-4 font-bold border-b border-gray-200">상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
               <tr>
                 <td colSpan={4} className="px-6 py-12 text-center text-gray-500">로딩 중...</td>
               </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-500">조회된 실패 내역이 없습니다.</td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="hover:bg-[#FCE4EC] transition-colors">
                  <td className="px-6 py-4 text-gray-500">{item.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                  <td className="px-6 py-4 text-gray-500">{item.phoneNumber}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white border border-[#FF9800] text-[#FF9800]">
                      <AlertTriangle size={12} className="mr-1" />
                      전환 대기
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        
        {/* 페이지네이션 UI */}
        {totalCount > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 flex justify-center items-center gap-2">
            <button 
              onClick={() => fetchFailLogs(page - 1)}
              disabled={page === 0}
              className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm text-gray-600 px-2">
              Page <span className="font-bold text-[#E6007E]">{page + 1}</span> of {totalPages}
            </span>
            <button 
              onClick={() => fetchFailLogs(page + 1)}
              disabled={page + 1 >= totalPages}
              className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* 모달 */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleBatchSend}
        title="SMS 일괄 발송"
        confirmText="전송"
        cancelText="취소"
      >
        <p className="text-base">
          현재 대기 중인 <span className="font-bold text-[#E6007E]">{totalCount}명</span>의 회원에게<br/>
          SMS를 일괄 발송하시겠습니까?
        </p>
        <p className="text-xs text-gray-400 mt-2">
          * 발송 완료된 건은 자동으로 목록에서 사라집니다.
        </p>
      </Modal>
    </div>
  );
};

export default FailureHistory;