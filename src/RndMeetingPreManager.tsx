import React, { useState, useMemo } from 'react';
import { 
  Users, Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Clock, Save, Eye, 
  MapPin, Calendar, DollarSign, FileText, 
  Send, CheckCheck, X, User,
  UserPlus, ArrowRight, FileCheck, Microscope, AlignLeft
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '연구활동비 (회의비 사전결재)', desc: 'R&D 프로젝트 관련 회의, 세미나, 기술 미팅 진행 전 참석자 및 예상 예산을 사전에 결재받습니다.',
    searchPlaceholder: '프로젝트명, 회의 장소, 신청자 검색',
    btnExport: '목록 다운로드', btnNewDraft: '신규 사전결재 신청',
    
    kpiTotal: '전체 신청 건수', kpiPending: '결재 진행 중', 
    kpiApproved: '사전 승인 완료', kpiTotalAmount: '당월 예상 소요액',
    
    colDocNo: '문서 번호', colDrafter: '신청자 (소속)', colProject: '관련 프로젝트 및 회의 장소', 
    colDate: '회의 일시', colApprovers: '결재선 (진행도)', colAmount: '예상 비용', colStatus: '진행 상태', colAction: '관리',
    
    statusDraft: '임시 저장', statusPending: '결재 대기', statusApproved: '사전 승인(회의 예정)', statusRejected: '반려',
    filterAll: '모든 상태',
    
    btnView: '상세 보기', btnApprove: '결재 승인', btnReject: '결재 반려',
    
    // Modal
    modalNewTitle: '회의비 사전결재 신청서 작성', modalViewTitle: '사전결재 신청 상세 및 결재 현황',
    lblProject: '관련 연구 프로젝트', lblLocation: '회의 장소',
    lblDate: '회의 일자', lblTime: '회의 시간', 
    lblAmount: '예상 소요 비용 (원)',
    lblAttendees: '참석자 명단 (내부/외부)',
    lblPurpose: '회의 목적 및 주요 안건',
    lblApprover: '결재자 다수 지정 (결재선)', btnAddApprover: '결재자 추가',
    
    btnCancel: '취소', btnTempSave: '임시 저장', btnSubmit: '결재 상신',
    
    alertMissing: '프로젝트명, 회의 장소, 일시, 참석자, 예상 비용 및 결재자를 모두 입력해 주세요.',
    alertApproverDup: '이미 결재선에 추가된 사용자입니다.',
    alertTempSaved: '임시 저장되었습니다.',
    alertSubmitted: '회의비 사전결재가 상신되었습니다.',
    alertApproved: '사전결재가 승인되었습니다. (회의 진행 후 정산서 작성 요망)',
    alertRejected: '회의비 사전결재가 반려되었습니다.'
  },
  EN: { 
    title: 'R&D Meeting Pre-approval', desc: 'Get pre-approval for attendees and estimated budgets before conducting R&D-related meetings or seminars.',
    searchPlaceholder: 'Search project, location, drafter',
    btnExport: 'Export List', btnNewDraft: 'New Request',
    
    kpiTotal: 'Total Requests', kpiPending: 'In Progress', 
    kpiApproved: 'Pre-approved', kpiTotalAmount: 'Est. Monthly Cost',
    
    colDocNo: 'Doc No.', colDrafter: 'Requester (Dept)', colProject: 'Project & Location', 
    colDate: 'Meeting Date/Time', colApprovers: 'Approval Line', colAmount: 'Est. Cost', colStatus: 'Status', colAction: 'Actions',
    
    statusDraft: 'Draft', statusPending: 'Pending', statusApproved: 'Pre-approved (Upcoming)', statusRejected: 'Rejected',
    filterAll: 'All Statuses',
    
    btnView: 'View Details', btnApprove: 'Approve', btnReject: 'Reject',
    
    // Modal
    modalNewTitle: 'Create Meeting Pre-approval Request', modalViewTitle: 'Request Details & Approvals',
    lblProject: 'Related R&D Project', lblLocation: 'Meeting Location',
    lblDate: 'Meeting Date', lblTime: 'Meeting Time', 
    lblAmount: 'Estimated Cost',
    lblAttendees: 'Attendees (Internal/External)',
    lblPurpose: 'Meeting Purpose & Agenda',
    lblApprover: 'Assign Approvers (Line)', btnAddApprover: 'Add Approver',
    
    btnCancel: 'Cancel', btnTempSave: 'Save Draft', btnSubmit: 'Submit',
    
    alertMissing: 'Please fill in project, location, date/time, attendees, cost, and approvers.',
    alertApproverDup: 'User is already in the approval line.',
    alertTempSaved: 'Saved as draft.',
    alertSubmitted: 'Request submitted for approval.',
    alertApproved: 'Pre-approval granted. (Please submit expense report after the meeting)',
    alertRejected: 'Request rejected.'
  },
  VN: { 
    title: 'Phê duyệt trước Phí Hội họp R&D', desc: 'Nhận phê duyệt trước cho người tham dự và ngân sách dự kiến trước khi tiến hành các cuộc họp R&D.',
    searchPlaceholder: 'Tìm dự án, địa điểm, người YC',
    btnExport: 'Xuất Danh sách', btnNewDraft: 'Yêu cầu Mới',
    
    kpiTotal: 'Tổng Yêu cầu', kpiPending: 'Đang xử lý', 
    kpiApproved: 'Đã Duyệt trước', kpiTotalAmount: 'Chi phí DK Tháng',
    
    colDocNo: 'Số Tài liệu', colDrafter: 'Người YC (Phòng)', colProject: 'Dự án & Địa điểm', 
    colDate: 'Ngày/Giờ họp', colApprovers: 'Tuyến Phê duyệt', colAmount: 'Chi phí DK', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusDraft: 'Bản nháp', statusPending: 'Chờ duyệt', statusApproved: 'Đã duyệt trước (Sắp tới)', statusRejected: 'Bị từ chối',
    filterAll: 'Tất cả trạng thái',
    
    btnView: 'Xem chi tiết', btnApprove: 'Duyệt', btnReject: 'Từ chối',
    
    // Modal
    modalNewTitle: 'Tạo Yêu cầu Phê duyệt trước', modalViewTitle: 'Chi tiết & Tuyến duyệt',
    lblProject: 'Dự án R&D Liên quan', lblLocation: 'Địa điểm Họp',
    lblDate: 'Ngày họp', lblTime: 'Giờ họp', 
    lblAmount: 'Chi phí Dự kiến',
    lblAttendees: 'Người tham dự (Nội bộ/Bên ngoài)',
    lblPurpose: 'Mục đích & Chương trình',
    lblApprover: 'Chỉ định Người duyệt (Tuyến)', btnAddApprover: 'Thêm Ng.duyệt',
    
    btnCancel: 'Hủy bỏ', btnTempSave: 'Lưu Nháp', btnSubmit: 'Trình duyệt',
    
    alertMissing: 'Vui lòng điền dự án, địa điểm, ngày/giờ, người tham dự, chi phí và người duyệt.',
    alertApproverDup: 'Người dùng đã có trong tuyến phê duyệt.',
    alertTempSaved: 'Đã lưu bản nháp.',
    alertSubmitted: 'Đã trình phê duyệt yêu cầu.',
    alertApproved: 'Đã được phê duyệt trước. (Vui lòng nộp báo cáo chi phí sau cuộc họp)',
    alertRejected: 'Yêu cầu bị từ chối.'
  }
};

type DraftStatus = 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED';
type ApproverStatus = 'WAITING' | 'APPROVED' | 'REJECTED';

interface Employee {
  empId: string;
  name: string;
  department: string;
  jobTitle: string;
}

interface ApproverInfo extends Employee {
  status: ApproverStatus;
  approveDate?: string;
}

interface MeetingPreRequest {
  id: string;
  docNo: string;
  drafter: Employee;
  projectTitle: string;
  location: string;
  meetingDate: string;
  meetingTime: string;
  attendees: string;
  purpose: string;
  estimatedCost: number;
  status: DraftStatus;
  approvers: ApproverInfo[];
}

const EMPLOYEES: Employee[] = [
  { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사' },
  { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무' },
  { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장' },
  { empId: 'E-004', name: '정기획', department: 'R&D 기획팀', jobTitle: '팀장' },
];

const currentSessionUser: Employee = { empId: 'E-999', name: '이소재', department: 'R&D 소재개발팀', jobTitle: '선임연구원' };

const initialData: MeetingPreRequest[] = [
  { 
    id: 'MP-001', docNo: 'RND-MT-2606-055', drafter: currentSessionUser, 
    projectTitle: '친환경 패키징 소재 배합 연구', location: '한양대학교 에리카 캠퍼스 (산학협력관 301호)',
    meetingDate: '2026-06-10', meetingTime: '14:00', estimatedCost: 150000, 
    attendees: '내부: 이소재 선임 외 1명\n외부: 한양대 김교수 연구팀 3명 (총 5명)',
    purpose: '1차 샘플 배합 결과 리뷰 및 2차 테스트 조건 협의 (회의 후 오찬 예정)',
    status: 'PENDING', 
    approvers: [
      { empId: 'E-004', name: '정기획', department: 'R&D 기획팀', jobTitle: '팀장', status: 'APPROVED', approveDate: '2026-06-03 14:30' },
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'WAITING' },
    ]
  },
  { 
    id: 'MP-002', docNo: 'RND-MT-2605-188', drafter: { empId: 'E-101', name: '강개발', department: 'R&D 2팀', jobTitle: '책임연구원' }, 
    projectTitle: '스마트팩토리 IoT 환경 센서 파일럿 구축', location: '본사 대회의실', 
    meetingDate: '2026-05-30', meetingTime: '10:00', estimatedCost: 50000, 
    attendees: '내부: 강개발 책임, 박센서 대리\n외부: (주)알파테크 기술지원팀 2명 (총 4명)',
    purpose: '센서 모듈 통신 프로토콜 연동 테스트 및 이슈 점검 (다과 및 다과비 청구)',
    status: 'APPROVED', 
    approvers: [
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'APPROVED', approveDate: '2026-05-28 16:20' }
    ]
  },
  { 
    id: 'MP-003', docNo: 'RND-MT-2605-150', drafter: { empId: 'E-102', name: '최배터리', department: 'R&D 1팀', jobTitle: '과장' }, 
    projectTitle: '차세대 AI 배터리 제어 모델 개발', location: '강남 오크우드 호텔 (비즈니스 미팅룸)', 
    meetingDate: '2026-05-15', meetingTime: '12:00', estimatedCost: 450000, 
    attendees: '내부: 최배터리 과장\n외부: 글로벌 협력사 A사 아시아 지사장 외 2명 (총 4명)',
    purpose: 'AI 배터리 제어 알고리즘 공동 개발을 위한 NDA 체결 및 킥오프 만찬.',
    status: 'REJECTED', 
    approvers: [
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'REJECTED', approveDate: '2026-05-12 17:00' }
    ]
  },
];

export default function RndMeetingPreManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | DraftStatus>('All');
  const [records, setRecords] = useState<MeetingPreRequest[]>(initialData);

  // 모달 상태
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; request: MeetingPreRequest | null }>({ isOpen: false, request: null });

  // 폼 상태
  const [formData, setFormData] = useState({
    projectTitle: '', location: '', meetingDate: new Date().toISOString().split('T')[0], meetingTime: '14:00',
    attendees: '', purpose: '', estimatedCost: '',
    approvers: [] as Employee[]
  });

  const [selectedEmpId, setSelectedEmpId] = useState<string>(EMPLOYEES[0].empId);

  const processedData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.docNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.drafter.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [searchTerm, filterStatus, records]);

  const stats = useMemo(() => {
    const approved = records.filter(r => r.status === 'APPROVED');
    const totalEstAmount = approved.reduce((sum, item) => sum + item.estimatedCost, 0); 
    return {
      total: records.length,
      pending: records.filter(r => r.status === 'PENDING').length,
      approved: approved.length,
      totalEstAmount
    };
  }, [records]);

  const getStatusUI = (status: DraftStatus) => {
    switch(status) {
      case 'DRAFT': return { bg: 'bg-slate-100', text: 'text-slate-600', icon: Save, label: t.statusDraft };
      case 'PENDING': return { bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock, label: t.statusPending, pulse: true };
      case 'APPROVED': return { bg: 'bg-indigo-100', text: 'text-indigo-700', icon: CheckCircle, label: t.statusApproved };
      case 'REJECTED': return { bg: 'bg-rose-100', text: 'text-rose-700', icon: XCircle, label: t.statusRejected };
    }
  };

  const handleExport = () => {
    let csvContent = '\uFEFF문서번호,기안자,프로젝트명,회의장소,회의일시,상태,예상비용\n';
    processedData.forEach(r => {
      csvContent += `"${r.docNo}","${r.drafter.name}","${r.projectTitle}","${r.location}","${r.meetingDate} ${r.meetingTime}","${r.status}",${r.estimatedCost}\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
    link.download = `Rnd_Meeting_PreApprovals_${new Date().toISOString().split('T')[0]}.csv`; link.click();
  };

  // 💡 숫자 콤마 포맷팅
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setFormData(prev => ({ ...prev, estimatedCost: value }));
  };

  const handleAddApprover = () => {
    const emp = EMPLOYEES.find(e => e.empId === selectedEmpId);
    if (emp) {
      if (formData.approvers.find(a => a.empId === emp.empId)) {
        alert(t.alertApproverDup); return;
      }
      setFormData(prev => ({ ...prev, approvers: [...prev.approvers, emp] }));
    }
  };
  const handleRemoveApprover = (empId: string) => {
    setFormData(prev => ({ ...prev, approvers: prev.approvers.filter(a => a.empId !== empId) }));
  };

  const handleSaveDraft = (isSubmit: boolean) => {
    const numAmount = Number(formData.estimatedCost);
    if (!formData.projectTitle || !formData.location || !formData.attendees || numAmount <= 0 || !formData.purpose || (isSubmit && formData.approvers.length === 0)) {
      alert(t.alertMissing); return;
    }

    const approverInfos: ApproverInfo[] = formData.approvers.map(emp => ({ ...emp, status: 'WAITING' }));

    const newRequest: MeetingPreRequest = {
      id: `MP-${Date.now()}`,
      docNo: `RND-MT-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth()+1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      drafter: currentSessionUser,
      projectTitle: formData.projectTitle, location: formData.location, 
      meetingDate: formData.meetingDate, meetingTime: formData.meetingTime,
      attendees: formData.attendees, purpose: formData.purpose, estimatedCost: numAmount,
      approvers: approverInfos,
      status: isSubmit ? 'PENDING' : 'DRAFT'
    };

    setRecords([newRequest, ...records]);
    setIsNewModalOpen(false);
    setFormData({ projectTitle: '', location: '', meetingDate: new Date().toISOString().split('T')[0], meetingTime: '14:00', attendees: '', purpose: '', estimatedCost: '', approvers: [] });
    alert(isSubmit ? t.alertSubmitted : t.alertTempSaved);
  };

  const handleApproval = (id: string, isApprove: boolean) => {
    setRecords(records.map(r => {
      if (r.id === id) {
        const updatedApprovers = r.approvers.map(a => ({ 
          ...a, 
          status: (a.status === 'WAITING' ? (isApprove ? 'APPROVED' as ApproverStatus : 'REJECTED' as ApproverStatus) : a.status),
          approveDate: a.status === 'WAITING' ? new Date().toISOString().replace('T', ' ').slice(0, 16) : a.approveDate
        }));
        return { ...r, approvers: updatedApprovers, status: isApprove ? 'APPROVED' : 'REJECTED' };
      }
      return r;
    }));
    setViewModal({ isOpen: false, request: null });
    alert(isApprove ? t.alertApproved : t.alertRejected);
  };

  return (
    // 💡 전체 화면 자연스러운 스크롤을 위한 레이아웃 적용 (pb-10)
    <div className="w-full flex flex-col gap-6 font-sans text-slate-800 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0] shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-600 text-white rounded-xl shadow-md shadow-indigo-600/20"><Users size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Plus size={16}/> {t.btnNewDraft}
          </button>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><FileText size={14} className="text-slate-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.total} <span className="text-base font-bold text-slate-500">건</span></p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-amber-600 flex items-center gap-1.5 mb-2 relative z-10"><Clock size={14}/> {t.kpiPending}</p>
          <p className="text-3xl font-black text-amber-700 relative z-10">{stats.pending} <span className="text-base font-bold text-amber-500">건</span></p>
        </div>
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-indigo-600 flex items-center gap-1.5 mb-2 relative z-10"><CheckCheck size={14}/> {t.kpiApproved}</p>
          <p className="text-3xl font-black text-indigo-700 relative z-10">{stats.approved} <span className="text-base font-bold text-indigo-500">건</span></p>
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-indigo-300 flex items-center gap-1.5 mb-2 relative z-10"><DollarSign size={14}/> {t.kpiTotalAmount}</p>
          <p className="text-2xl font-black text-white relative z-10 truncate">₩{stats.totalEstAmount.toLocaleString()}</p>
        </div>
      </div>

      {/* Main List Area */}
      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 rounded-t-2xl">
          <div className="relative w-full lg:w-96">
            <input 
              type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          
          <div className="relative w-full lg:w-auto">
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer">
              <option value="All">{t.filterAll}</option>
              <option value="DRAFT">{t.statusDraft}</option>
              <option value="PENDING">{t.statusPending}</option>
              <option value="APPROVED">{t.statusApproved}</option>
              <option value="REJECTED">{t.statusRejected}</option>
            </select>
            <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1250px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colDocNo}</th>
                <th className="p-4 w-40">{t.colDrafter}</th>
                <th className="p-4 w-[350px]">{t.colProject}</th>
                <th className="p-4 text-center w-36">{t.colDate}</th>
                <th className="p-4 w-48">{t.colApprovers}</th>
                <th className="p-4 text-right w-32">{t.colAmount}</th>
                <th className="p-4 text-center w-32">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-24">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const ui = getStatusUI(item.status);
                const StatusIcon = ui.icon;
                const totalApps = item.approvers.length;
                const approvedApps = item.approvers.filter(a => a.status === 'APPROVED').length;

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50 cursor-pointer group" onClick={() => setViewModal({ isOpen: true, request: item })}>
                    <td className="p-4 pl-6"><span className="font-bold text-slate-500 text-xs">{item.docNo}</span></td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-slate-900 flex items-center gap-1"><User size={12} className="text-slate-400"/> {item.drafter.name}</span>
                        <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded w-fit mt-0.5">{item.drafter.department}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5 text-sm font-black text-slate-800 truncate group-hover:text-indigo-600 transition-colors">
                          <Microscope size={14} className="text-indigo-500 shrink-0"/> {item.projectTitle}
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 truncate"><MapPin size={10} className="inline mr-0.5 text-rose-400"/>{item.location}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-black text-slate-800 flex items-center gap-1"><Calendar size={12} className="text-slate-400"/> {item.meetingDate}</span>
                        <span className="text-[11px] font-bold text-slate-500 mt-0.5"><Clock size={10} className="inline mr-0.5"/>{item.meetingTime}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {item.status === 'DRAFT' ? (
                        <span className="text-xs font-bold text-slate-400 italic">미상신</span>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-1 text-xs font-bold text-slate-600">
                            {item.approvers[0]?.name} 외 {totalApps - 1}명
                            <span className="text-[10px] text-indigo-500 font-black">({approvedApps}/{totalApps})</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                            <div className="h-full bg-indigo-400 transition-all" style={{ width: `${(approvedApps/totalApps)*100}%` }}></div>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-right font-black text-indigo-700">₩{item.estimatedCost.toLocaleString()}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wider shadow-sm ${ui.bg} ${ui.text} ${ui?.pulse ? 'animate-pulse border border-amber-300' : 'border border-transparent'}`}>
                        <StatusIcon size={12}/> {ui.label}
                      </span>
                    </td>
                    <td className="p-4 text-center pr-6">
                      <button className="flex items-center justify-center gap-1 px-3 py-1.5 mx-auto bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-[11px] font-black shadow-sm transition-colors">
                        <Eye size={12}/> {t.btnView}
                      </button>
                    </td>
                  </tr>
                );
              })}
              {processedData.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-16 text-center">
                    <p className="font-black text-lg text-slate-400">데이터가 없습니다.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 신규 작성 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Users size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 기본 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblProject}</label>
                  <input type="text" value={formData.projectTitle} onChange={e => setFormData({...formData, projectTitle: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors" placeholder="관련 연구 과제명"/>
                </div>

                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblLocation}</label>
                  <input type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors" placeholder="회의 진행 장소 (내부/외부)"/>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblDate}</label>
                  <input 
                    type="date" value={formData.meetingDate} onChange={e => setFormData({...formData, meetingDate: e.target.value})} 
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white shadow-sm" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblTime}</label>
                  <input 
                    type="time" value={formData.meetingTime} onChange={e => setFormData({...formData, meetingTime: e.target.value})} 
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white shadow-sm" 
                  />
                </div>

                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblAttendees}</label>
                  <textarea rows={2} value={formData.attendees} onChange={e => setFormData({...formData, attendees: e.target.value})} className="w-full flex-1 p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500 focus:bg-white resize-none" placeholder="내부 참석자 및 외부 참석자 명단 (소속/이름/인원수 명시)"/>
                </div>
              </div>

              {/* 예상 비용 입력 */}
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 flex items-center justify-between shadow-sm">
                <label className="text-sm font-black text-indigo-800">{t.lblAmount}</label>
                <div className="flex items-center gap-2 bg-white border border-indigo-200 rounded-lg px-4 py-1.5 shadow-sm focus-within:border-indigo-500 transition-colors w-64">
                  <span className="font-black text-slate-400">₩</span>
                  <input type="text" value={formData.estimatedCost === '' ? '' : Number(formData.estimatedCost).toLocaleString()} onChange={handleAmountChange} className="w-full bg-transparent text-lg font-black text-indigo-700 outline-none text-right" placeholder="0"/>
                </div>
              </div>

              {/* 💡 다중 결재선 지정 영역 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><UserPlus size={16} className="text-indigo-600"/> {t.lblApprover}</h3>
                  <div className="flex items-center gap-2">
                    <select 
                      value={selectedEmpId} onChange={e => setSelectedEmpId(e.target.value)}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:outline-none focus:border-indigo-500 cursor-pointer"
                    >
                      {EMPLOYEES.map(emp => (
                        <option key={emp.empId} value={emp.empId}>{emp.name} {emp.jobTitle} ({emp.department})</option>
                      ))}
                    </select>
                    <button onClick={handleAddApprover} className="flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-black transition-colors border border-indigo-200">
                      <Plus size={14}/> {t.btnAddApprover}
                    </button>
                  </div>
                </div>

                <div className="flex items-center overflow-x-auto custom-scrollbar pb-2 pt-1 gap-2 min-h-[60px]">
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center font-black text-sm shadow-md z-10 relative border-2 border-white">기안</div>
                    <span className="text-[10px] font-bold text-slate-600 mt-1">{currentSessionUser.name}</span>
                  </div>

                  {formData.approvers.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center h-10 border-2 border-dashed border-slate-200 rounded-xl text-xs font-bold text-slate-400 ml-4">
                      사전 결재자를 순서대로 추가해 주세요.
                    </div>
                  ) : (
                    formData.approvers.map((app, idx) => (
                      <React.Fragment key={app.empId}>
                        <ArrowRight size={20} className="text-slate-300 shrink-0 mx-1"/>
                        <div className="flex flex-col items-center shrink-0 relative group">
                          <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-black text-sm shadow-sm z-10 relative border-2 border-white group-hover:bg-indigo-100 transition-colors">
                            {idx + 1}
                            <button onClick={() => handleRemoveApprover(app.empId)} className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"><X size={10}/></button>
                          </div>
                          <span className="text-[10px] font-bold text-slate-800 mt-1">{app.name}</span>
                          <span className="text-[9px] text-slate-400">{app.jobTitle}</span>
                        </div>
                      </React.Fragment>
                    ))
                  )}
                </div>
              </div>

              {/* 회의 목적 본문 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3 min-h-[150px]">
                <label className="text-sm font-black text-slate-800 flex items-center gap-2"><AlignLeft size={16} className="text-indigo-600"/> {t.lblPurpose}</label>
                <textarea rows={4} value={formData.purpose} onChange={e => setFormData({...formData, purpose: e.target.value})} className="w-full flex-1 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500 focus:bg-white resize-none leading-relaxed" placeholder="진행할 회의의 주요 목적, 안건 및 예상 비용(다과비/식대 등) 산출 근거를 상세히 기재하세요."/>
              </div>

            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={() => handleSaveDraft(false)} className="px-5 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-black shadow-sm flex items-center gap-2">
                <Save size={16}/> {t.btnTempSave}
              </button>
              <button onClick={() => handleSaveDraft(true)} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Send size={16}/> {t.btnSubmit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 상세 보기 및 결재 모달 */}
      {viewModal.isOpen && viewModal.request && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center">
              <h2 className="text-lg font-black flex items-center gap-2"><Eye size={20}/> {t.modalViewTitle}</h2>
              <button onClick={() => setViewModal({ isOpen: false, request: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors">
                <X size={20}/>
              </button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 상단 정보 요약 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-black text-slate-900 leading-tight">
                      <Microscope size={20} className="text-indigo-500 inline mr-1 -mt-1"/> 
                      {viewModal.request.projectTitle}
                    </h3>
                    <div className="flex gap-2 items-center text-sm font-bold text-slate-500 mt-1">
                      <span><User size={12} className="inline mr-0.5" />{viewModal.request.drafter.name} ({viewModal.request.drafter.department})</span>
                      <span>|</span>
                      <span>{viewModal.request.docNo}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-black tracking-wider ${getStatusUI(viewModal.request.status).bg} ${getStatusUI(viewModal.request.status).text}`}>
                    {getStatusUI(viewModal.request.status).label}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 text-sm bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">회의 일시</span> <span className="font-bold text-slate-700">{viewModal.request.meetingDate} {viewModal.request.meetingTime}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">회의 장소</span> <span className="font-bold text-slate-700">{viewModal.request.location}</span></div>
                  <div className="flex flex-col gap-1 col-span-2"><span className="text-slate-400 font-bold text-[10px] uppercase">참석자 명단</span> <span className="font-medium text-slate-700 whitespace-pre-wrap">{viewModal.request.attendees}</span></div>
                </div>

                <div className="flex justify-end items-center gap-4 pt-4 mt-2 border-t border-slate-100">
                  <span className="text-sm font-black text-slate-600">예상 소요 비용:</span>
                  <span className="text-3xl font-black text-indigo-600 tracking-tight">₩{viewModal.request.estimatedCost.toLocaleString()}</span>
                </div>
              </div>

              {/* 💡 결재선 시각화 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                <h4 className="text-xs font-black text-slate-800 mb-4 flex items-center gap-1"><FileCheck size={16} className="text-indigo-600"/> 결재 현황</h4>
                <div className="flex items-center overflow-x-auto custom-scrollbar pb-4 pt-2 gap-4">
                  <div className="flex flex-col items-center shrink-0 w-24">
                    <div className="p-1 mb-2">
                      <div className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center shadow-md border-4 border-slate-100 relative">
                        <CheckCircle size={20} className="absolute -bottom-1 -right-1 text-emerald-500 bg-white rounded-full"/>
                        기안
                      </div>
                    </div>
                    <span className="text-[11px] font-black text-slate-800">{viewModal.request.drafter.name}</span>
                  </div>

                  {viewModal.request.approvers.map((app, idx) => {
                    const isApproved = app.status === 'APPROVED';
                    const isRejected = app.status === 'REJECTED';
                    
                    let ringColor = 'border-slate-100';
                    let icon = null;
                    if (isApproved) { ringColor = 'border-emerald-100'; icon = <CheckCircle size={20} className="absolute -bottom-1 -right-1 text-emerald-500 bg-white rounded-full"/>; }
                    else if (isRejected) { ringColor = 'border-rose-100'; icon = <XCircle size={20} className="absolute -bottom-1 -right-1 text-rose-500 bg-white rounded-full"/>; }
                    else { ringColor = 'border-amber-100 ring-2 ring-amber-300 ring-offset-2 animate-pulse'; icon = <Clock size={20} className="absolute -bottom-1 -right-1 text-amber-500 bg-white rounded-full"/>; }

                    return (
                      <React.Fragment key={app.empId}>
                        <div className="flex-1 h-0.5 bg-slate-200 min-w-[30px]"></div>
                        <div className="flex flex-col items-center shrink-0 w-24">
                          <div className="p-1 mb-2">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-sm shadow-md border-4 relative ${isApproved ? 'bg-emerald-50 text-emerald-600' : isRejected ? 'bg-rose-50 text-rose-600' : 'bg-white text-slate-600'} ${ringColor}`}>
                              {idx + 1}차
                              {icon}
                            </div>
                          </div>
                          <span className="text-[11px] font-black text-slate-800">{app.name} {app.jobTitle}</span>
                          {app.approveDate ? (
                            <span className={`text-[9px] font-bold ${isApproved ? 'text-emerald-500' : 'text-rose-500'}`}>{app.approveDate.split(' ')[0]}</span>
                          ) : (
                            <span className="text-[9px] font-bold text-amber-500">대기 중</span>
                          )}
                        </div>
                      </React.Fragment>
                    )
                  })}
                </div>
              </div>

              {/* 상세 목적 및 안건 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm min-h-[150px]">
                <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><AlignLeft size={16} className="text-indigo-600"/> 회의 목적 및 안건</h4>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium text-slate-800 whitespace-pre-wrap leading-relaxed min-h-[100px]">
                  {viewModal.request.purpose}
                </div>
              </div>

            </div>

            {/* 결재 권한 버튼 */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setViewModal({ isOpen: false, request: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              
              {viewModal.request.status === 'PENDING' && (
                <>
                  <button onClick={() => handleApproval(viewModal.request!.id, false)} className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <XCircle size={16}/> {t.btnReject}
                  </button>
                  <button onClick={() => handleApproval(viewModal.request!.id, true)} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                    <CheckCircle size={16}/> {t.btnApprove}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}