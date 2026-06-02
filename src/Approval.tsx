import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileSignature, Search, Filter, 
  CheckCircle, XCircle, Clock, 
  FileText, Send, Plane, Receipt, 
  Calendar, CheckCheck, FilePlus, ChevronRight, LayoutGrid, Eye, User, Wallet, X, CheckSquare
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '전자결재 통합 관제', desc: '전사 전자결재 기안, 진행 현황 및 내가 처리해야 할 결재 문서를 한눈에 관리합니다.',
    searchPlaceholder: '문서 제목, 기안자, 문서 번호 통합 검색',
    
    kpiTotal: '전체 결의 건수', kpiToApprove: '내 결재 대기함', 
    kpiApproved: '최종 승인 완료', kpiRejected: '반려된 문서',
    
    secQuickLinks: '전자결재 바로가기',
    linkWorkDraft: '업무기안', linkOvertime: '연장근무신청', 
    linkDispatch: '공문 발신', linkTrip: '출장/정산서', linkExpense: '지출결의서',
    
    tabMyPending: '내 결재 대기함', tabAllList: '전체 문서 현황',
    
    colDocNo: '문서 번호', colCategory: '결재 분류', colTitle: '기안 제목 / 내용 요약', 
    colDrafter: '기안자', colDate: '기안 일자', colStatus: '진행 상태', colAction: '결재/관리',
    
    statusPending: '결재 진행중', statusApproved: '승인 완료', statusSettled: '정산 완료', statusRejected: '반려됨',
    
    filterAllCat: '모든 분류', filterAllStatus: '모든 상태',
    btnReview: '결재 심사', btnGoTo: '상세 보기',
    
    // Modal
    modalTitle: '통합 결재 문서 상세',
    btnApprove: '결재 승인', btnReject: '결재 반려', btnSettle: '정산 및 지급 처리', btnClose: '닫기',
    alertApproved: '성공적으로 승인 처리되었습니다.',
    alertRejected: '해당 기안을 반려했습니다.',
    alertSettled: '정산 및 대금 지급이 완료되었습니다.'
  },
  EN: { 
    title: 'E-Approval Dashboard', desc: 'Manage all electronic approvals, track statuses, and view pending tasks in one place.',
    searchPlaceholder: 'Search title, drafter, doc no across all modules',
    
    kpiTotal: 'Total Requests', kpiToApprove: 'Pending My Approval', 
    kpiApproved: 'Fully Approved', kpiRejected: 'Rejected Drafts',
    
    secQuickLinks: 'Quick Links',
    linkWorkDraft: 'Work Drafts', linkOvertime: 'Overtime Requests', 
    linkDispatch: 'Official Dispatch', linkTrip: 'Trip & Expenses', linkExpense: 'Expense Resolutions',
    
    tabMyPending: 'My Pending Approvals', tabAllList: 'All Documents',
    
    colDocNo: 'Doc No.', colCategory: 'Category', colTitle: 'Title / Summary', 
    colDrafter: 'Drafter', colDate: 'Date', colStatus: 'Status', colAction: 'Manage',
    
    statusPending: 'In Progress', statusApproved: 'Approved', statusSettled: 'Settled', statusRejected: 'Rejected',
    
    filterAllCat: 'All Categories', filterAllStatus: 'All Statuses',
    btnReview: 'Review', btnGoTo: 'View Details',
    
    // Modal
    modalTitle: 'Integrated Document Details',
    btnApprove: 'Approve', btnReject: 'Reject', btnSettle: 'Process Settlement', btnClose: 'Close',
    alertApproved: 'Document successfully approved.',
    alertRejected: 'Document rejected.',
    alertSettled: 'Settlement and payment completed.'
  },
  VN: { 
    title: 'Bảng điều khiển Phê duyệt (E-Approval)', desc: 'Quản lý tất cả các phê duyệt điện tử, theo dõi trạng thái và xem các nhiệm vụ đang chờ xử lý.',
    searchPlaceholder: 'Tìm tiêu đề, người lập, số tài liệu',
    
    kpiTotal: 'Tổng yêu cầu', kpiToApprove: 'Chờ tôi duyệt', 
    kpiApproved: 'Đã phê duyệt', kpiRejected: 'Bị từ chối',
    
    secQuickLinks: 'Truy cập nhanh',
    linkWorkDraft: 'Dự thảo CV', linkOvertime: 'Yêu cầu Tăng ca', 
    linkDispatch: 'Công văn đi', linkTrip: 'Công tác & QT', linkExpense: 'Nghị quyết Chi phí',
    
    tabMyPending: 'Chờ Tôi Duyệt', tabAllList: 'Tất cả Tài liệu',
    
    colDocNo: 'Số Tài liệu', colCategory: 'Phân loại', colTitle: 'Tiêu đề / Tóm tắt', 
    colDrafter: 'Người lập', colDate: 'Ngày', colStatus: 'Trạng thái', colAction: 'Quản lý',
    
    statusPending: 'Đang xử lý', statusApproved: 'Đã duyệt', statusSettled: 'Đã Quyết toán', statusRejected: 'Bị từ chối',
    
    filterAllCat: 'Tất cả phân loại', filterAllStatus: 'Tất cả trạng thái',
    btnReview: 'Xem xét', btnGoTo: 'Xem chi tiết',
    
    // Modal
    modalTitle: 'Chi tiết Tài liệu Tích hợp',
    btnApprove: 'Duyệt', btnReject: 'Từ chối', btnSettle: 'Xử lý Quyết toán', btnClose: 'Đóng',
    alertApproved: 'Tài liệu đã được phê duyệt thành công.',
    alertRejected: 'Tài liệu bị từ chối.',
    alertSettled: 'Hoàn tất quyết toán và thanh toán.'
  }
};

type DocCategory = 'WORK_DRAFT' | 'OVERTIME' | 'DISPATCH' | 'TRIP' | 'EXPENSE';
type DocStatus = 'PENDING' | 'APPROVED' | 'SETTLED' | 'REJECTED';
type TabType = 'PENDING' | 'ALL';

interface IntegratedDoc {
  id: string;
  docNo: string;
  category: DocCategory;
  title: string;
  drafter: string;
  department: string;
  date: string;
  status: DocStatus;
  path: string; 
  amount?: number; 
}

const initialData: IntegratedDoc[] = [
  { id: 'I-01', docNo: 'EXP-2606-033', category: 'EXPENSE', title: '6월 본사 탕비실 비품 및 소모품 구매 결의', drafter: '이인사', department: '경영지원부', date: '2026-06-03', status: 'PENDING', path: '/e-approval/expense', amount: 385000 },
  { id: 'I-02', docNo: 'OVT-2606-015', category: 'OVERTIME', title: 'A라인 긴급 수주 물량 납기 준수를 위한 연장 생산 (3Hr)', drafter: '홍길동', department: '생산1팀', date: '2026-06-03', status: 'PENDING', path: '/e-approval/overtime' },
  { id: 'I-03', docNo: 'DIS-2606-042', category: 'DISPATCH', title: '제품 단가 인상에 따른 협조 요청의 건 (Vina Tech)', drafter: '정영찬', department: '영업본부', date: '2026-06-02', status: 'PENDING', path: '/e-approval/dispatch' },
  { id: 'I-04', docNo: 'TRP-2606-021', category: 'TRIP', title: '하노이 신규 거래처 발굴 및 공장 실사 출장 보고', drafter: '강영업', department: '해외영업팀', date: '2026-06-01', status: 'APPROVED', path: '/e-approval/trip', amount: 920000 },
  { id: 'I-05', docNo: 'DRF-2606-001', category: 'WORK_DRAFT', title: '2026년 하반기 생산 라인 증설 예산 기안', drafter: '이생산', department: '생산본부', date: '2026-06-01', status: 'PENDING', path: '/e-approval/work-draft' },
  { id: 'I-06', docNo: 'EXP-2605-150', category: 'EXPENSE', title: '1분기 우수 사원 포상금 지급 품의', drafter: '박생산', department: '생산본부', date: '2026-05-10', status: 'SETTLED', path: '/e-approval/expense', amount: 1500000 },
  { id: 'I-07', docNo: 'DRF-2605-085', category: 'WORK_DRAFT', title: '하계 전사 워크샵 일정 및 예산(안)', drafter: '정인사', department: '인사/총무팀', date: '2026-05-25', status: 'REJECTED', path: '/e-approval/work-draft' },
  { id: 'I-08', docNo: 'OVT-2605-011', category: 'OVERTIME', title: 'B라인 주말 특근 (8Hr)', drafter: '김현장', department: '생산2팀', date: '2026-05-22', status: 'APPROVED', path: '/e-approval/overtime' },
  { id: 'I-09', docNo: 'TRP-2605-090', category: 'TRIP', title: '부산 협력사 공장 품질 실사 보고', drafter: '이품질', department: '품질팀', date: '2026-05-15', status: 'SETTLED', path: '/e-approval/trip', amount: 194600 },
  { id: 'I-10', docNo: 'DIS-2605-115', category: 'DISPATCH', title: '베트남 노동법 개정에 따른 취업규칙 변경 신고', drafter: '이인사', department: '인사팀', date: '2026-05-10', status: 'APPROVED', path: '/e-approval/dispatch' },
];

export default function EApprovalDashboard({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const navigate = useNavigate();

  const [records, setRecords] = useState<IntegratedDoc[]>(initialData);
  const [activeTab, setActiveTab] = useState<TabType>('PENDING');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCat, setFilterCat] = useState<'All' | DocCategory>('All');
  const [filterStatus, setFilterStatus] = useState<'All' | DocStatus>('All');

  const [viewModal, setViewModal] = useState<{ isOpen: boolean; doc: IntegratedDoc | null }>({ isOpen: false, doc: null });

  // 데이터 필터링
  const processedData = useMemo(() => {
    return records.filter(item => {
      // 1. 탭에 따른 필터링 (결재 대기함 탭일 경우 PENDING 상태만)
      if (activeTab === 'PENDING' && item.status !== 'PENDING') return false;
      
      // 2. 검색어 필터링
      const matchSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.docNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.drafter.toLowerCase().includes(searchTerm.toLowerCase());
      
      // 3. 드롭다운 필터링 (전체 문서 현황 탭에서만 적용)
      let matchCat = true;
      let matchStatus = true;
      if (activeTab === 'ALL') {
        matchCat = filterCat === 'All' ? true : item.category === filterCat;
        matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      }

      return matchSearch && matchCat && matchStatus;
    });
  }, [searchTerm, filterCat, filterStatus, records, activeTab]);

  // KPI 계산
  const stats = useMemo(() => {
    return {
      total: records.length,
      pending: records.filter(r => r.status === 'PENDING').length,
      approved: records.filter(r => r.status === 'APPROVED' || r.status === 'SETTLED').length,
      rejected: records.filter(r => r.status === 'REJECTED').length
    };
  }, [records]);

  const getCategoryUI = (cat: DocCategory) => {
    switch(cat) {
      case 'WORK_DRAFT': return { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200', icon: FileText, label: t.linkWorkDraft };
      case 'OVERTIME': return { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200', icon: Clock, label: t.linkOvertime };
      case 'DISPATCH': return { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200', icon: Send, label: t.linkDispatch };
      case 'TRIP': return { bg: 'bg-teal-100', text: 'text-teal-700', border: 'border-teal-200', icon: Plane, label: t.linkTrip };
      case 'EXPENSE': return { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-200', icon: Receipt, label: t.linkExpense };
    }
  };

  const getStatusUI = (status: DocStatus) => {
    switch(status) {
      case 'PENDING': return { bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock, label: t.statusPending, pulse: true };
      case 'APPROVED': return { bg: 'bg-blue-100', text: 'text-blue-700', icon: CheckCircle, label: t.statusApproved };
      case 'SETTLED': return { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCheck, label: t.statusSettled };
      case 'REJECTED': return { bg: 'bg-rose-100', text: 'text-rose-700', icon: XCircle, label: t.statusRejected };
    }
  };

  // 결재 승인/반려 처리 핸들러
  const handleApproval = (id: string, isApprove: boolean) => {
    setRecords(records.map(r => r.id === id ? { ...r, status: isApprove ? 'APPROVED' : 'REJECTED' } : r));
    setViewModal({ isOpen: false, doc: null });
    alert(isApprove ? t.alertApproved : t.alertRejected);
  };

  // 정산 처리 핸들러 (승인 완료된 지출/출장 건에 한해)
  const handleSettle = (id: string) => {
    setRecords(records.map(r => r.id === id ? { ...r, status: 'SETTLED' } : r));
    setViewModal({ isOpen: false, doc: null });
    alert(t.alertSettled);
  };

  return (
    // 💡 전체 화면 스크롤이 자연스럽게 발생하도록 h-full, min-h-0, overflow-hidden 등을 모두 제거했습니다.
    <div className="w-full flex flex-col gap-6 font-sans text-slate-800 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-pink-600 text-white rounded-xl shadow-md shadow-pink-600/20"><FileSignature size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      {/* 상단 Quick Links */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-black text-slate-600 flex items-center gap-2 px-1"><LayoutGrid size={16}/> {t.secQuickLinks}</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { cat: 'WORK_DRAFT', path: '/e-approval/work-draft', bg: 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 text-blue-700 hover:shadow-blue-200' },
            { cat: 'OVERTIME', path: '/e-approval/overtime', bg: 'bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 text-orange-700 hover:shadow-orange-200' },
            { cat: 'DISPATCH', path: '/e-approval/dispatch', bg: 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 text-purple-700 hover:shadow-purple-200' },
            { cat: 'TRIP', path: '/e-approval/trip', bg: 'bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200 text-teal-700 hover:shadow-teal-200' },
            { cat: 'EXPENSE', path: '/e-approval/expense', bg: 'bg-gradient-to-br from-rose-50 to-rose-100 border-rose-200 text-rose-700 hover:shadow-rose-200' },
          ].map((link, idx) => {
            const ui = getCategoryUI(link.cat as DocCategory);
            const Icon = ui.icon;
            return (
              <button 
                key={idx} onClick={() => navigate(link.path)}
                className={`p-5 rounded-2xl border flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${link.bg}`}
              >
                <div className="p-3 bg-white/60 backdrop-blur-sm rounded-xl shadow-sm"><Icon size={24}/></div>
                <span className="font-black text-sm">{ui.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-xs font-black text-slate-400 mb-1">{t.kpiTotal}</p>
            <p className="text-2xl font-black text-slate-800">{stats.total} <span className="text-sm font-bold text-slate-500">건</span></p>
          </div>
          <div className="p-3 bg-slate-50 text-slate-400 rounded-full"><FilePlus size={24}/></div>
        </div>
        
        {/* KPI 대기함 클릭 시 탭 전환 */}
        <div 
          onClick={() => setActiveTab('PENDING')}
          className="bg-white p-5 rounded-xl border border-amber-300 shadow-md shadow-amber-100 flex items-center justify-between ring-1 ring-amber-100 cursor-pointer hover:bg-amber-50 transition-colors"
        >
          <div className="flex flex-col">
            <p className="text-xs font-black text-amber-600 mb-1">{t.kpiToApprove}</p>
            <p className="text-2xl font-black text-amber-700">{stats.pending} <span className="text-sm font-bold text-amber-500">건</span></p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-500 rounded-full animate-pulse"><Clock size={24}/></div>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-xs font-black text-slate-400 mb-1">{t.kpiApproved}</p>
            <p className="text-2xl font-black text-emerald-600">{stats.approved} <span className="text-sm font-bold text-emerald-400">건</span></p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-500 rounded-full"><CheckCheck size={24}/></div>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-xs font-black text-slate-400 mb-1">{t.kpiRejected}</p>
            <p className="text-2xl font-black text-rose-600">{stats.rejected} <span className="text-sm font-bold text-rose-400">건</span></p>
          </div>
          <div className="p-3 bg-rose-50 text-rose-500 rounded-full"><XCircle size={24}/></div>
        </div>
      </div>

      {/* 💡 리스트 영역 (높이 제약 없이 데이터 양만큼 늘어나도록 설정) */}
      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
        
        {/* 탭 컨트롤 메뉴 */}
        <div className="flex items-center px-2 pt-2 bg-slate-100 border-b border-slate-200">
          <button 
            onClick={() => setActiveTab('PENDING')}
            className={`flex items-center gap-2 px-6 py-3 font-black text-sm border-b-2 transition-colors ${activeTab === 'PENDING' ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-xl shadow-[0_-2px_4px_rgba(0,0,0,0.02)]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
          >
            <CheckSquare size={16}/> {t.tabMyPending}
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === 'PENDING' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200 text-slate-500'}`}>{stats.pending}</span>
          </button>
          <button 
            onClick={() => setActiveTab('ALL')}
            className={`flex items-center gap-2 px-6 py-3 font-black text-sm border-b-2 transition-colors ${activeTab === 'ALL' ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-xl shadow-[0_-2px_4px_rgba(0,0,0,0.02)]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
          >
            <LayoutGrid size={16}/> {t.tabAllList}
          </button>
        </div>

        <div className="p-4 bg-white border-b border-slate-100 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="relative w-full lg:w-96">
            <input 
              type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white shadow-sm transition-colors" 
            />
            <Search size={16} className="absolute left-3.5 top-2.5 text-slate-400"/>
          </div>
          
          {/* 전체 탭일 때만 필터 드롭다운 표시 */}
          {activeTab === 'ALL' && (
            <div className="flex gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:flex-none">
                <select value={filterCat} onChange={e => setFilterCat(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white cursor-pointer">
                  <option value="All">{t.filterAllCat}</option>
                  <option value="WORK_DRAFT">{t.linkWorkDraft}</option>
                  <option value="OVERTIME">{t.linkOvertime}</option>
                  <option value="DISPATCH">{t.linkDispatch}</option>
                  <option value="TRIP">{t.linkTrip}</option>
                  <option value="EXPENSE">{t.linkExpense}</option>
                </select>
                <Filter size={14} className="absolute left-3.5 top-2.5 text-slate-400 pointer-events-none"/>
              </div>

              <div className="relative flex-1 lg:flex-none">
                <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white cursor-pointer">
                  <option value="All">{t.filterAllStatus}</option>
                  <option value="PENDING">{t.statusPending}</option>
                  <option value="APPROVED">{t.statusApproved}</option>
                  <option value="SETTLED">{t.statusSettled}</option>
                  <option value="REJECTED">{t.statusRejected}</option>
                </select>
                <Filter size={14} className="absolute left-3.5 top-2.5 text-slate-400 pointer-events-none"/>
              </div>
            </div>
          )}
        </div>

        {/* 가로 스크롤만 허용, 세로 스크롤은 부모 컴포넌트에 위임 */}
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead className="bg-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colDocNo}</th>
                <th className="p-4 w-40 text-center">{t.colCategory}</th>
                <th className="p-4 w-[350px]">{t.colTitle}</th>
                <th className="p-4 w-32">{t.colDrafter}</th>
                <th className="p-4 text-center w-32">{t.colDate}</th>
                <th className="p-4 text-center w-36">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-32">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const catUi = getCategoryUI(item.category);
                const statusUi = getStatusUI(item.status);
                const CatIcon = catUi.icon;
                const StatusIcon = statusUi.icon;

                return (
                  <tr key={item.id} className={`transition-colors hover:bg-slate-50 group cursor-pointer ${activeTab === 'PENDING' ? 'bg-amber-50/20' : ''}`} onClick={() => setViewModal({ isOpen: true, doc: item })}>
                    <td className="p-4 pl-6"><span className="font-bold text-slate-500 text-xs">{item.docNo}</span></td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black border ${catUi.bg} ${catUi.text} ${catUi.border}`}>
                        <CatIcon size={12}/> {catUi.label}
                      </span>
                    </td>
                    <td className="p-4">
                      <p className="font-black text-slate-800 truncate group-hover:text-indigo-600 transition-colors">
                        {item.title}
                      </p>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-700">{item.drafter}</span>
                        <span className="text-[10px] text-slate-400">{item.department}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center text-xs font-bold text-slate-500 flex items-center justify-center gap-1">
                      <Calendar size={12} className="text-slate-400"/> {item.date}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wider shadow-sm ${statusUi.bg} ${statusUi.text} ${statusUi?.pulse ? 'animate-pulse border border-amber-300' : 'border border-transparent'}`}>
                        <StatusIcon size={12}/> {statusUi.label}
                      </span>
                    </td>
                    <td className="p-4 text-center pr-6">
                      {/* 결재 대기 상태일 경우 결재 버튼 강조 */}
                      {item.status === 'PENDING' ? (
                        <button 
                          onClick={(e) => { e.stopPropagation(); setViewModal({ isOpen: true, doc: item }); }}
                          className="flex items-center justify-center gap-1 px-3 py-1.5 mx-auto bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[11px] font-black shadow-md transition-colors"
                        >
                          <CheckSquare size={12}/> {t.btnReview}
                        </button>
                      ) : (
                        <button 
                          onClick={(e) => { e.stopPropagation(); setViewModal({ isOpen: true, doc: item }); }}
                          className="flex items-center justify-center gap-1 px-3 py-1.5 mx-auto bg-white hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border border-slate-200 rounded-lg text-[11px] font-black shadow-sm transition-colors"
                        >
                          <Eye size={12}/> {t.btnGoTo}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {processedData.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <CheckCircle size={48} className="mb-4 opacity-50"/>
                      <p className="font-black text-lg">
                        {activeTab === 'PENDING' ? '현재 처리할 결재 대기 문서가 없습니다.' : '조회된 문서가 없습니다.'}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 통합 결재 처리/뷰어 모달 */}
      {viewModal.isOpen && viewModal.doc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><FileSignature size={20}/> {t.modalTitle}</h2>
              <button onClick={() => setViewModal({ isOpen: false, doc: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 요약 정보 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-2">
                    <span className={`inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black border ${getCategoryUI(viewModal.doc.category).bg} ${getCategoryUI(viewModal.doc.category).text} ${getCategoryUI(viewModal.doc.category).border}`}>
                      {getCategoryUI(viewModal.doc.category).label}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 leading-tight">{viewModal.doc.title}</h3>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wider shadow-sm ${getStatusUI(viewModal.doc.status).bg} ${getStatusUI(viewModal.doc.status).text}`}>
                    {getStatusUI(viewModal.doc.status).label}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-6 text-sm bg-slate-50 p-4 rounded-lg border border-slate-100 mt-2">
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">문서번호</span> <span className="font-mono font-black text-slate-700">{viewModal.doc.docNo}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">기안일자</span> <span className="font-bold text-slate-700">{viewModal.doc.date}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">기안자</span> <span className="font-bold text-slate-700 flex items-center gap-1"><User size={12}/> {viewModal.doc.drafter}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">소속 부서</span> <span className="font-bold text-slate-700">{viewModal.doc.department}</span></div>
                </div>

                {/* 정산 금액 정보 (지출/출장일 경우) */}
                {viewModal.doc.amount && (
                  <div className="flex justify-end items-center gap-4 pt-4 mt-2 border-t border-slate-100">
                    <span className="text-sm font-black text-slate-600">청구/정산 총액:</span>
                    <span className="text-2xl font-black text-indigo-600 tracking-tight">₩{viewModal.doc.amount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* 상세 내역 안내 */}
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-between">
                <p className="text-sm font-bold text-indigo-800">
                  자세한 문서 본문 및 증빙 첨부파일은 원본 모듈 화면에서 확인 가능합니다.
                </p>
                <button 
                  onClick={() => navigate(viewModal.doc!.path)} 
                  className="px-4 py-2 bg-white text-indigo-600 border border-indigo-200 rounded-lg text-xs font-black hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-1"
                >
                  원본 화면으로 이동 <ChevronRight size={14}/>
                </button>
              </div>

            </div>

            {/* 결재 및 정산 처리 버튼 바 */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setViewModal({ isOpen: false, doc: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnClose}</button>
              
              {/* 결재 처리 (PENDING) */}
              {viewModal.doc.status === 'PENDING' && (
                <>
                  <button onClick={() => handleApproval(viewModal.doc!.id, false)} className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <XCircle size={16}/> {t.btnReject}
                  </button>
                  <button onClick={() => handleApproval(viewModal.doc!.id, true)} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                    <CheckCircle size={16}/> {t.btnApprove}
                  </button>
                </>
              )}

              {/* 정산 처리 (APPROVED 상태이며, 비용 관련 카테고리일 때) */}
              {viewModal.doc.status === 'APPROVED' && (viewModal.doc.category === 'EXPENSE' || viewModal.doc.category === 'TRIP') && (
                <button onClick={() => handleSettle(viewModal.doc!.id)} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                  <Wallet size={16}/> {t.btnSettle}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}