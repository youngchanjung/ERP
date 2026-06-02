import React, { useState, useMemo } from 'react';
import { 
  ShoppingCart, Search, Download, Printer, Plus, 
  CheckCircle, Clock, XCircle, FileText, User, 
  Building, Calendar, DollarSign, X, CheckSquare, 
  Package, Trash2, PlusCircle, UserCheck
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '구매 요청 (PR) 관리', desc: '현업 부서의 자재 및 물품 구매 요청서(Purchase Request)를 작성하고 결재를 진행합니다.',
    searchPlaceholder: '요청 번호, 기안자 또는 품목 검색',
    btnNewPr: '신규 구매 요청', btnExport: 'PR 다운로드', btnPrint: '인쇄',
    emptyTitle: '좌측에서 구매 요청서를 선택해주세요', emptyDesc: '목록에서 PR 문서를 선택하시면 상세 내역을 확인하고 승인/반려 처리를 할 수 있습니다.',
    summaryPending: '결재 대기 (Pending)', summaryApproved: '승인 완료 (Approved)', summaryPoCreated: '발주 완료 (PO Created)',
    lblPrNo: 'PR 번호', lblRequester: '요청자', lblDept: '요청 부서', lblReqDate: '요청 일자', lblReqDateD: '납기 요구일',
    colItem: '품목명 및 규격', colQty: '수량', colEstPrice: '예상 단가', colAmount: '예상 금액',
    lblTotalEst: '총 예상 금액', lblJustification: '구매 사유 및 목적',
    statusPending: '결재 대기', statusApproved: '승인됨', statusRejected: '반려됨', statusPoCreated: '발주 완료',
    btnApprove: '승인 (Approve)', btnReject: '반려 (Reject)', btnCreatePo: '발주서(PO) 전환',
    alertApprove: '해당 구매 요청이 승인되었습니다.', alertReject: '구매 요청이 반려되었습니다.',
    
    // 모달 관련 번역
    modalTitle: '신규 구매 요청 작성 (New PR)', btnCancel: '취소', btnSubmitPr: '결재 상신 (Submit)',
    lblApprover: '결재자 지정', phApprover: '예: 김팀장, 박본부장', btnAddItem: '품목 추가',
    lblItemName: '품목명', lblSpec: '규격',
    alertSubmitSuccess: '구매 요청서가 결재 상신되었습니다.', alertReqFields: '필수 항목 및 품목 내역을 입력해주세요.'
  },
  EN: { 
    title: 'Purchase Request (PR) Management', desc: 'Create and process Purchase Requests (PR) and route for approval.',
    searchPlaceholder: 'Search PR No, requester, or item',
    btnNewPr: 'New PR', btnExport: 'Download PR', btnPrint: 'Print',
    emptyTitle: 'Please select a PR', emptyDesc: 'Select a PR document from the list to view details and approve/reject.',
    summaryPending: 'Pending', summaryApproved: 'Approved', summaryPoCreated: 'PO Created',
    lblPrNo: 'PR No', lblRequester: 'Requester', lblDept: 'Department', lblReqDate: 'Request Date', lblReqDateD: 'Required Date',
    colItem: 'Item & Spec', colQty: 'Qty', colEstPrice: 'Est. Unit Price', colAmount: 'Est. Amount',
    lblTotalEst: 'Total Estimated Cost', lblJustification: 'Justification / Purpose',
    statusPending: 'Pending', statusApproved: 'Approved', statusRejected: 'Rejected', statusPoCreated: 'PO Created',
    btnApprove: 'Approve', btnReject: 'Reject', btnCreatePo: 'Convert to PO',
    alertApprove: 'The Purchase Request has been approved.', alertReject: 'The Purchase Request has been rejected.',
    
    modalTitle: 'Create New PR', btnCancel: 'Cancel', btnSubmitPr: 'Submit for Approval',
    lblApprover: 'Assign Approver', phApprover: 'e.g. John Manager', btnAddItem: 'Add Item',
    lblItemName: 'Item Name', lblSpec: 'Specification',
    alertSubmitSuccess: 'Purchase request has been submitted for approval.', alertReqFields: 'Please fill in all required fields and items.'
  },
  VN: { 
    title: 'Quản lý Yêu cầu Mua hàng (PR)', desc: 'Tạo và xử lý các Yêu cầu Mua hàng (PR) từ các phòng ban.',
    searchPlaceholder: 'Tìm số PR, người yêu cầu hoặc mặt hàng',
    btnNewPr: 'PR mới', btnExport: 'Tải xuống PR', btnPrint: 'In',
    emptyTitle: 'Vui lòng chọn một PR', emptyDesc: 'Chọn tài liệu PR từ danh sách để xem chi tiết và phê duyệt/từ chối.',
    summaryPending: 'Chờ duyệt', summaryApproved: 'Đã duyệt', summaryPoCreated: 'Đã tạo PO',
    lblPrNo: 'Số PR', lblRequester: 'Người yêu cầu', lblDept: 'Phòng ban', lblReqDate: 'Ngày yêu cầu', lblReqDateD: 'Ngày cần hàng',
    colItem: 'Mặt hàng & Quy cách', colQty: 'SL', colEstPrice: 'Đơn giá dự kiến', colAmount: 'Thành tiền',
    lblTotalEst: 'Tổng chi phí dự kiến', lblJustification: 'Lý do / Mục đích',
    statusPending: 'Chờ duyệt', statusApproved: 'Đã duyệt', statusRejected: 'Bị từ chối', statusPoCreated: 'Đã tạo PO',
    btnApprove: 'Phê duyệt', btnReject: 'Từ chối', btnCreatePo: 'Chuyển thành PO',
    alertApprove: 'Yêu cầu Mua hàng đã được phê duyệt.', alertReject: 'Yêu cầu Mua hàng đã bị từ chối.',
    
    modalTitle: 'Tạo PR Mới', btnCancel: 'Hủy', btnSubmitPr: 'Gửi Phê duyệt',
    lblApprover: 'Chỉ định Người duyệt', phApprover: 'VD: Nguyen Quản lý', btnAddItem: 'Thêm Mặt hàng',
    lblItemName: 'Tên Mặt hàng', lblSpec: 'Quy cách',
    alertSubmitSuccess: 'Yêu cầu mua hàng đã được gửi phê duyệt.', alertReqFields: 'Vui lòng điền các trường bắt buộc và danh sách hàng hóa.'
  }
};

type PrStatus = '결재 대기' | '승인됨' | '반려됨' | '발주 완료';

interface PrItem {
  id: string;
  name: string;
  spec: string;
  qty: number;
  estUnitPrice: number;
}

interface PurchaseRequest {
  id: string;
  requester: string;
  dept: string;
  currency: string;
  reqDate: string;
  requiredDate: string;
  status: PrStatus;
  items: PrItem[];
  justification: string;
  approver?: string; // 결재자
}

const mockPRs: PurchaseRequest[] = [
  {
    id: 'PR-2026-0522', requester: '이대리', dept: '생산부', currency: 'KRW', reqDate: '2026-05-28', requiredDate: '2026-06-15', status: '결재 대기', approver: '김공장장',
    items: [
      { id: '1', name: '산업용 절삭유 (Cutting Fluid)', spec: '20L 드럼', qty: 15, estUnitPrice: 120000 },
      { id: '2', name: '안전 장갑 (Nitrile Gloves)', spec: 'L 사이즈, 100매/박스', qty: 50, estUnitPrice: 15000 }
    ],
    justification: '1. 생산 1라인 및 2라인 절삭유 재고 소진 임박 (안전재고 미달)\n2. 하반기 생산 인력 증원에 따른 안전 용품 추가 확보 필요'
  },
  {
    id: 'PR-2026-0515', requester: '김팀장', dept: 'IT지원팀', currency: 'USD', reqDate: '2026-05-20', requiredDate: '2026-06-01', status: '승인됨', approver: '박본부장',
    items: [
      { id: '1', name: 'Dell Precision 3660 Workstation', spec: 'i9-13900, 64GB RAM, RTX A4000', qty: 2, estUnitPrice: 2850 },
      { id: '2', name: 'Dell UltraSharp 27 Monitor', spec: 'U2723QE, 4K', qty: 4, estUnitPrice: 550 }
    ],
    justification: '신규 입사 예정인 설계 엔지니어(CAD/BIM) 2명을 위한 워크스테이션 및 듀얼 모니터 세팅'
  },
  {
    id: 'PR-2026-0501', requester: '최주임', dept: '해외영업본부', currency: 'VND', reqDate: '2026-05-10', requiredDate: '2026-05-15', status: '발주 완료', approver: '이이사',
    items: [
      { id: '1', name: 'A4 복사용지 (Double A)', spec: 'A4, 80g, 500매', qty: 100, estUnitPrice: 65000 },
      { id: '2', name: '토너 카트리지', spec: 'HP 206X (Black/Color)', qty: 4, estUnitPrice: 2150000 }
    ],
    justification: '사무실 일상 소모품 정기 보충 (5월분)'
  }
];

export default function PurchaseRequestManagement({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [prs, setPrs] = useState<PurchaseRequest[]>(mockPRs);
  const [selectedPr, setSelectedPr] = useState<PurchaseRequest | null>(null);
  
  // 신규 작성 모달 상태
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const filteredData = useMemo(() => {
    return prs.filter(pr => 
      pr.requester.toLowerCase().includes(searchTerm.toLowerCase()) || 
      pr.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pr.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, prs]);

  const pendingCount = prs.filter(p => p.status === '결재 대기').length;
  const approvedCount = prs.filter(p => p.status === '승인됨').length;
  const poCreatedCount = prs.filter(p => p.status === '발주 완료').length;

  const formatMoney = (val: number, currency: string) => {
    if (currency === 'USD') return `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (currency === 'VND') return `${Math.round(val).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  const calculateTotal = (items: PrItem[]) => {
    return items.reduce((sum, item) => sum + (item.qty * item.estUnitPrice), 0);
  };

  const handleAction = (status: '승인됨' | '반려됨' | '발주 완료') => {
    if (!selectedPr) return;
    
    let confirmMsg = '';
    if (status === '승인됨') confirmMsg = '해당 구매 요청을 승인하시겠습니까?';
    if (status === '반려됨') confirmMsg = '해당 구매 요청을 반려하시겠습니까?';
    if (status === '발주 완료') confirmMsg = '해당 요청 건을 바탕으로 발주서(PO)를 생성하시겠습니까?';

    if (confirm(confirmMsg)) {
      const updated = prs.map(p => p.id === selectedPr.id ? { ...p, status } : p);
      setPrs(updated);
      setSelectedPr({ ...selectedPr, status });
      
      if (status === '승인됨') alert(t.alertApprove);
      else if (status === '반려됨') alert(t.alertReject);
      else alert('발주서(PO) 전환 화면으로 이동합니다. (가상 동작)');
    }
  };

  const handleCreatePr = (newPr: PurchaseRequest) => {
    // 새 PR을 리스트 최상단에 추가
    setPrs([newPr, ...prs]);
    setIsCreateModalOpen(false);
    setSelectedPr(newPr);
    alert(t.alertSubmitSuccess);
  };

  return (
    // 💡 전체 스크롤: min-h-screen 적용, overflow-hidden 제거
    <div className="w-full min-h-screen flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-teal-50 text-teal-600 rounded-xl"><ShoppingCart size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <button onClick={() => setIsCreateModalOpen(true)} className="flex items-center gap-2 bg-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-teal-700 transition-colors shadow-md">
          <Plus size={16}/> {t.btnNewPr}
        </button>
      </div>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0 print:hidden">
        <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-amber-600 uppercase tracking-widest">{t.summaryPending}</p>
            <p className="text-2xl font-black text-amber-700 mt-1">{pendingCount} <span className="text-sm font-bold text-amber-500">건</span></p>
          </div>
          <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600"><Clock size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-emerald-600 uppercase tracking-widest">{t.summaryApproved}</p>
            <p className="text-2xl font-black text-emerald-700 mt-1">{approvedCount} <span className="text-sm font-bold text-emerald-500">건</span></p>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600"><CheckCircle size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-blue-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-blue-600 uppercase tracking-widest">{t.summaryPoCreated}</p>
            <p className="text-2xl font-black text-blue-700 mt-1">{poCreatedCount} <span className="text-sm font-bold text-blue-500">건</span></p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><Package size={24}/></div>
        </div>
      </div>

      {/* Main Content Area (전체 화면 스크롤 기반 Split Layout) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0 mt-2 flex-1">
        
        {/* Left Side: PR 목록 */}
        <div className={`md:w-[400px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedPr ? 'hidden md:flex' : 'flex'}`}>
          {/* 💡 검색바 Sticky 상단 고정 */}
          <div className="p-5 bg-slate-50 border-b border-slate-100 rounded-tl-2xl md:sticky md:top-0 md:z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-teal-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50 h-full">
            {filteredData.map(pr => {
              const totalEst = calculateTotal(pr.items);
              const isPending = pr.status === '결재 대기';
              const isApproved = pr.status === '승인됨';
              const isRejected = pr.status === '반려됨';
              const statusColor = isPending ? 'bg-amber-100 text-amber-700 border-amber-200' : isApproved ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : isRejected ? 'bg-rose-100 text-rose-700 border-rose-200' : 'bg-blue-100 text-blue-700 border-blue-200';
              const statusText = isPending ? t.statusPending : isApproved ? t.statusApproved : isRejected ? t.statusRejected : t.statusPoCreated;
              
              return (
                <div 
                  key={pr.id} 
                  onClick={() => setSelectedPr(pr)} 
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedPr?.id === pr.id ? 'shadow-md ring-2 ring-teal-500/30 border-teal-300 bg-teal-50/30' : 'hover:border-teal-300 shadow-sm bg-white border-slate-200'}`}
                >
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <span className="text-[10px] font-black tracking-widest text-slate-400">{pr.id}</span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${statusColor}`}>{statusText}</span>
                  </div>
                  
                  {/* 첫 번째 품목명과 외 n건 표시 */}
                  <p className="text-sm font-black text-slate-900 truncate leading-snug">
                    {pr.items[0].name} {pr.items.length > 1 ? `외 ${pr.items.length - 1}건` : ''}
                  </p>
                  
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-end">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1"><User size={12}/> {pr.requester}</span>
                    </div>
                    <span className="text-sm font-black text-slate-800">
                      {formatMoney(totalEst, pr.currency)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 상세 PR 뷰 */}
        <div className={`flex-1 flex flex-col bg-slate-50 print:bg-white print:overflow-visible rounded-r-2xl ${!selectedPr ? 'hidden md:flex' : 'flex'}`}>
          {selectedPr ? (
            <div className="flex flex-col">
              
              {/* 💡 Detail Toolbar (Sticky 상단 고정) */}
              <div className="bg-slate-800 px-5 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white shrink-0 print:hidden shadow-md md:rounded-tr-2xl md:sticky md:top-0 md:z-20">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <FileText size={20} className="shrink-0 text-teal-400"/>
                  <h3 className="font-bold truncate text-lg">Purchase Request <span className="text-sm font-normal text-slate-400 ml-2">{selectedPr.id}</span></h3>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button onClick={() => setSelectedPr(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                  <button onClick={() => window.print()} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm flex-1 sm:flex-none">
                    <Printer size={14}/> <span className="hidden sm:inline">{t.btnPrint}</span>
                  </button>
                  <button className="flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm flex-1 sm:flex-none">
                    <Download size={14}/> <span className="hidden sm:inline">{t.btnExport}</span>
                  </button>
                  
                  {selectedPr.status === '결재 대기' && (
                    <>
                      <button onClick={() => handleAction('반려됨')} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-500 rounded-lg text-xs font-black transition-colors shadow-sm flex-1 sm:flex-none">
                        <XCircle size={14}/> {t.btnReject}
                      </button>
                      <button onClick={() => handleAction('승인됨')} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-500 rounded-lg text-xs font-black transition-colors shadow-sm animate-pulse flex-1 sm:flex-none">
                        <CheckSquare size={14}/> {t.btnApprove}
                      </button>
                    </>
                  )}
                  
                  {/* 구매팀 권한: 승인된 PR을 PO로 변환 */}
                  {selectedPr.status === '승인됨' && (
                    <button onClick={() => handleAction('발주 완료')} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-black transition-colors shadow-sm animate-pulse flex-1 sm:flex-none">
                      <Package size={14}/> {t.btnCreatePo}
                    </button>
                  )}
                </div>
              </div>

              {/* Detail Content (자연스러운 페이지 스크롤) */}
              <div className="p-6 sm:p-10 flex flex-col gap-8 bg-white m-4 sm:m-8 rounded-xl shadow-sm border border-slate-200 print:m-0 print:shadow-none print:border-none">
                
                {/* PR 헤더 정보 */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b-2 border-slate-800 pb-6">
                  <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Purchase Request</h1>
                    <p className="text-sm font-black text-slate-500 mt-2 tracking-widest">{selectedPr.id}</p>
                  </div>
                  <div className="text-left md:text-right space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.lblRequester}</p>
                    <p className="text-xl font-black text-slate-800 flex items-center md:justify-end gap-2"><User size={18} className="text-slate-400"/> {selectedPr.requester}</p>
                    <p className="text-sm font-bold text-slate-500 flex items-center md:justify-end gap-2"><Building size={14}/> {selectedPr.dept}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblReqDate}</p>
                    <p className="font-bold text-slate-800 flex items-center gap-1.5"><Calendar size={14} className="text-slate-400"/> {selectedPr.reqDate}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblReqDateD}</p>
                    <p className="font-bold text-rose-600 flex items-center gap-1.5"><Clock size={14}/> {selectedPr.requiredDate}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Currency</p>
                    <p className="font-black text-slate-700 bg-white border border-slate-200 px-2 py-0.5 inline-block rounded shadow-sm">{selectedPr.currency}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="font-black text-slate-800">{selectedPr.status}</p>
                  </div>
                </div>

                {/* 구매 요청 품목 테이블 */}
                <div className="overflow-x-auto w-full p-0">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead className="bg-slate-800 text-xs font-black text-white uppercase tracking-wider">
                      <tr>
                        <th className="p-4 w-12 text-center rounded-tl-lg">No</th>
                        <th className="p-4">{t.colItem}</th>
                        <th className="p-4 w-24 text-center">{t.colQty}</th>
                        <th className="p-4 w-40 text-right">{t.colEstPrice}</th>
                        <th className="p-4 w-48 text-right rounded-tr-lg">{t.colAmount}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {selectedPr.items.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 text-center font-bold text-slate-400">{idx + 1}</td>
                          <td className="p-4">
                            <p className="font-black text-slate-800">{item.name}</p>
                            <p className="text-xs font-bold text-slate-500 mt-1">{item.spec}</p>
                          </td>
                          <td className="p-4 text-center font-bold text-slate-700">{item.qty.toLocaleString()}</td>
                          <td className="p-4 text-right font-bold text-slate-500">{formatMoney(item.estUnitPrice, selectedPr.currency)}</td>
                          <td className="p-4 text-right font-black text-slate-900">{formatMoney(item.qty * item.estUnitPrice, selectedPr.currency)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 구매 사유 및 결재선, 합계 영역 */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-t-2 border-slate-200 pt-6">
                  {/* 구매 사유 및 결재 정보 */}
                  <div className="w-full md:w-1/2 space-y-4">
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5"><FileText size={14}/> {t.lblJustification}</p>
                      <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl font-bold text-slate-600 whitespace-pre-wrap text-sm leading-relaxed">
                        {selectedPr.justification}
                      </div>
                    </div>
                    {selectedPr.approver && (
                      <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-center gap-3">
                        <UserCheck size={20} className="text-indigo-500"/>
                        <div>
                          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">지정된 결재자 (Approver)</p>
                          <p className="text-sm font-black text-indigo-900">{selectedPr.approver}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* 총 예상 금액 산출 */}
                  <div className="w-full md:w-1/3 space-y-3 bg-white p-6 rounded-xl border-2 border-slate-100 shadow-sm">
                    <div className="flex justify-between items-center">
                      <span className="font-black text-slate-500 uppercase tracking-widest text-xs flex items-center gap-1"><DollarSign size={14}/> {t.lblTotalEst}</span>
                      <span className="text-2xl font-black text-teal-700">{formatMoney(calculateTotal(selectedPr.items), selectedPr.currency)}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50/50 rounded-r-2xl">
              <ShoppingCart size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>

      {/* 💡 신규 구매 요청(PR) 작성 모달 */}
      {isCreateModalOpen && (
        <CreatePrModal 
          onClose={() => setIsCreateModalOpen(false)} 
          onSave={handleCreatePr}
          t={t}
        />
      )}
    </div>
  );
}

// --- 모달 컴포넌트: 신규 PR 작성 ---
function CreatePrModal({ onClose, onSave, t }: any) {
  const [formData, setFormData] = useState({
    reqDate: new Date().toISOString().split('T')[0],
    requiredDate: '',
    dept: '생산부',
    currency: 'KRW',
    justification: '',
    approver: ''
  });

  const [items, setItems] = useState<PrItem[]>([
    { id: Date.now().toString(), name: '', spec: '', qty: 1, estUnitPrice: 0 }
  ]);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleItemChange = (id: string, field: keyof PrItem, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const addItem = () => {
    setItems([...items, { id: Date.now().toString(), name: '', spec: '', qty: 1, estUnitPrice: 0 }]);
  };

  const removeItem = (id: string) => {
    if (items.length === 1) return;
    setItems(items.filter(item => item.id !== id));
  };

  const handleSave = () => {
    // 유효성 검사
    if (!formData.requiredDate || !formData.justification || !formData.approver || !items[0].name) {
      return alert(t.alertReqFields);
    }

    const newPr: PurchaseRequest = {
      id: `PR-${new Date().getFullYear()}-00${Math.floor(Math.random() * 900) + 100}`,
      requester: '나자신(현업)', // 현재 로그인된 사용자 가정
      dept: formData.dept,
      currency: formData.currency,
      reqDate: formData.reqDate,
      requiredDate: formData.requiredDate,
      status: '결재 대기',
      items: items,
      justification: formData.justification,
      approver: formData.approver
    };
    
    onSave(newPr);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 md:p-10 animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* 모달 헤더 */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 shrink-0">
          <div className="flex items-center gap-3">
            <PlusCircle size={24} className="text-teal-600"/>
            <h2 className="text-xl font-black text-slate-800">{t.modalTitle}</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-200 rounded-full transition-colors"><X size={20}/></button>
        </div>
        
        {/* 모달 스크롤 콘텐츠 */}
        <div className="p-6 md:p-8 space-y-8 overflow-y-auto">
          
          {/* 기본 정보 설정 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-black text-slate-500 mb-1.5">{t.lblReqDateD} *</label>
              <input type="date" value={formData.requiredDate} onChange={e => handleChange('requiredDate', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-teal-500" />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 mb-1.5">{t.lblDept}</label>
              <input type="text" value={formData.dept} onChange={e => handleChange('dept', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-teal-500" />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 mb-1.5">Currency</label>
              <select value={formData.currency} onChange={e => handleChange('currency', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-teal-500 appearance-none">
                <option value="KRW">KRW</option>
                <option value="USD">USD</option>
                <option value="VND">VND</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-black text-rose-500 mb-1.5 flex items-center gap-1"><UserCheck size={14}/> {t.lblApprover} *</label>
              <input type="text" placeholder={t.phApprover} value={formData.approver} onChange={e => handleChange('approver', e.target.value)} className="w-full p-3 bg-rose-50 border border-rose-200 rounded-xl font-bold text-rose-900 focus:outline-none focus:border-rose-500" />
            </div>
          </div>

          {/* 품목 리스트 추가 영역 */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-800 px-4 py-3 flex justify-between items-center text-white">
              <h3 className="text-sm font-black tracking-widest">요청 품목 내역</h3>
              <button onClick={addItem} className="flex items-center gap-1 bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">
                <Plus size={14}/> {t.btnAddItem}
              </button>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-black text-slate-500 uppercase">
                  <tr>
                    <th className="p-3 w-10 text-center">No</th>
                    <th className="p-3">{t.lblItemName}</th>
                    <th className="p-3">{t.lblSpec}</th>
                    <th className="p-3 w-24 text-center">{t.colQty}</th>
                    <th className="p-3 w-32 text-right">{t.colEstPrice}</th>
                    <th className="p-3 w-12 text-center"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="p-2 text-center font-bold text-slate-400">{idx + 1}</td>
                      <td className="p-2"><input type="text" placeholder="품목명 입력" value={item.name} onChange={e=>handleItemChange(item.id, 'name', e.target.value)} className="w-full p-2 bg-white border border-slate-200 rounded outline-none focus:border-teal-500 text-sm font-bold" /></td>
                      <td className="p-2"><input type="text" placeholder="규격 입력" value={item.spec} onChange={e=>handleItemChange(item.id, 'spec', e.target.value)} className="w-full p-2 bg-white border border-slate-200 rounded outline-none focus:border-teal-500 text-sm" /></td>
                      <td className="p-2"><input type="number" min="1" value={item.qty} onChange={e=>handleItemChange(item.id, 'qty', Number(e.target.value))} className="w-full p-2 bg-white border border-slate-200 rounded outline-none focus:border-teal-500 text-center text-sm font-bold" /></td>
                      <td className="p-2"><input type="number" min="0" value={item.estUnitPrice} onChange={e=>handleItemChange(item.id, 'estUnitPrice', Number(e.target.value))} className="w-full p-2 bg-white border border-slate-200 rounded outline-none focus:border-teal-500 text-right text-sm font-bold" /></td>
                      <td className="p-2 text-center">
                        <button onClick={()=>removeItem(item.id)} className="p-1.5 text-slate-400 hover:text-rose-600 rounded transition-colors" disabled={items.length === 1}><Trash2 size={16}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 구매 사유 */}
          <div>
            <label className="block text-xs font-black text-slate-500 mb-1.5">{t.lblJustification} *</label>
            <textarea placeholder="구매 목적, 사유 및 용도를 상세히 입력하세요." rows={4} value={formData.justification} onChange={e => handleChange('justification', e.target.value)} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-teal-500 resize-none"></textarea>
          </div>
          
        </div>

        {/* 모달 푸터 */}
        <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50 shrink-0">
          <button onClick={onClose} className="px-6 py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-100 transition-colors">{t.btnCancel}</button>
          <button onClick={handleSave} className="flex items-center gap-2 px-8 py-3 bg-teal-600 text-white font-black rounded-xl hover:bg-teal-700 transition-colors shadow-md">
            <CheckCircle size={18}/> {t.btnSubmitPr}
          </button>
        </div>

      </div>
    </div>
  );
}