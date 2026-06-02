import React, { useState, useMemo } from 'react';
import { 
  Plane, Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Clock, Save, Eye, 
  MapPin, Calendar, DollarSign, FileText, 
  Send, CheckCheck, X, User, UserPlus, 
  ArrowRight, Paperclip, UploadCloud, File as FileIcon, Trash2, FileCheck
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '연구활동비 (출장신청서)', desc: '연구개발(R&D) 관련 학회, 세미나, 기술 미팅 등 사전 출장 계획과 예상 예산을 기안합니다.',
    searchPlaceholder: '출장지, 프로젝트명, 기안자 검색',
    btnExport: '목록 다운로드', btnNewDraft: '신규 출장 신청',
    
    kpiTotal: '전체 신청 건', kpiPending: '결재 진행 중', 
    kpiApproved: '출장 승인 완료', kpiTotalAmount: '당월 예상 소요액',
    
    colDocNo: '문서 번호', colDrafter: '신청자 (소속)', colDestination: '출장지 / 관련 프로젝트', 
    colDate: '출장 기간', colApprovers: '결재선 (진행도)', colAmount: '예상 경비', colStatus: '진행 상태', colAction: '관리',
    
    statusDraft: '임시 저장', statusPending: '결재 대기', statusApproved: '승인 완료', statusRejected: '반려됨',
    filterAll: '모든 상태',
    
    btnView: '상세 보기', btnApprove: '결재 승인', btnReject: '결재 반려',
    
    // Modal
    modalNewTitle: '신규 출장 신청서 작성', modalViewTitle: '출장 신청 상세 및 결재 현황',
    lblProject: '관련 연구 과제(프로젝트)', lblDestination: '출장 목적지', 
    lblPeriod: '출장 기간', lblAmount: '총 예상 경비 (원)',
    lblPurpose: '출장 목적 및 세부 계획',
    lblApprover: '결재자 다수 지정 (결재선)', btnAddApprover: '결재자 추가',
    
    lblAttachments: '첨부 파일 (초대장, 세미나 브로슈어 등)', btnAddFile: '파일 추가', msgNoFiles: '첨부된 증빙 자료가 없습니다.',
    
    btnCancel: '취소', btnTempSave: '임시 저장', btnSubmit: '결재 상신',
    
    alertMissing: '출장지, 기간, 목적, 예상 경비 및 최소 1명의 결재자를 지정해 주세요.',
    alertApproverDup: '이미 결재선에 추가된 사용자입니다.',
    alertTempSaved: '임시 저장되었습니다.',
    alertSubmitted: '출장 신청이 정상적으로 결재 상신되었습니다.',
    alertApproved: '출장 신청이 승인되었습니다.',
    alertRejected: '출장 신청이 반려되었습니다.'
  },
  EN: { 
    title: 'R&D Trip Request', desc: 'Draft plans and estimated budgets for R&D-related conferences, seminars, and tech meetings.',
    searchPlaceholder: 'Search destination, project, drafter',
    btnExport: 'Export List', btnNewDraft: 'New Request',
    
    kpiTotal: 'Total Requests', kpiPending: 'In Progress', 
    kpiApproved: 'Trip Approved', kpiTotalAmount: 'Est. Monthly Cost',
    
    colDocNo: 'Doc No.', colDrafter: 'Requester (Dept)', colDestination: 'Destination / Project', 
    colDate: 'Period', colApprovers: 'Approval Line', colAmount: 'Est. Cost', colStatus: 'Status', colAction: 'Actions',
    
    statusDraft: 'Draft', statusPending: 'Pending', statusApproved: 'Approved', statusRejected: 'Rejected',
    filterAll: 'All Statuses',
    
    btnView: 'View Details', btnApprove: 'Approve', btnReject: 'Reject',
    
    modalNewTitle: 'Create Trip Request', modalViewTitle: 'Trip Details & Approvals',
    lblProject: 'Related R&D Project', lblDestination: 'Destination', 
    lblPeriod: 'Period', lblAmount: 'Total Estimated Cost',
    lblPurpose: 'Purpose & Detailed Plan',
    lblApprover: 'Assign Approvers (Line)', btnAddApprover: 'Add Approver',
    
    lblAttachments: 'Attachments (Invitations, Brochures)', btnAddFile: 'Add File', msgNoFiles: 'No attachments.',
    
    btnCancel: 'Cancel', btnTempSave: 'Save Draft', btnSubmit: 'Submit',
    
    alertMissing: 'Please fill in destination, period, purpose, est. cost, and approvers.',
    alertApproverDup: 'User is already in the approval line.',
    alertTempSaved: 'Saved as draft.',
    alertSubmitted: 'Trip request submitted for approval.',
    alertApproved: 'Trip request approved.',
    alertRejected: 'Trip request rejected.'
  },
  VN: { 
    title: 'Đề xuất Công tác R&D', desc: 'Lập kế hoạch và dự toán chi phí cho các hội nghị, hội thảo, và cuộc họp kỹ thuật.',
    searchPlaceholder: 'Tìm điểm đến, dự án, người lập',
    btnExport: 'Xuất Danh sách', btnNewDraft: 'Đề xuất Mới',
    
    kpiTotal: 'Tổng Yêu cầu', kpiPending: 'Đang xử lý', 
    kpiApproved: 'Đã phê duyệt', kpiTotalAmount: 'Chi phí Dự kiến Tháng',
    
    colDocNo: 'Số Tài liệu', colDrafter: 'Người YC (Phòng)', colDestination: 'Điểm đến / Dự án', 
    colDate: 'Thời gian', colApprovers: 'Tuyến Phê duyệt', colAmount: 'Chi phí DK', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusDraft: 'Bản nháp', statusPending: 'Chờ duyệt', statusApproved: 'Đã duyệt', statusRejected: 'Bị từ chối',
    filterAll: 'Tất cả trạng thái',
    
    btnView: 'Xem chi tiết', btnApprove: 'Duyệt', btnReject: 'Từ chối',
    
    modalNewTitle: 'Tạo Yêu cầu Công tác', modalViewTitle: 'Chi tiết & Tuyến duyệt',
    lblProject: 'Dự án R&D Liên quan', lblDestination: 'Điểm đến', 
    lblPeriod: 'Thời gian', lblAmount: 'Tổng Chi phí Dự kiến',
    lblPurpose: 'Mục đích & Kế hoạch Chi tiết',
    lblApprover: 'Chỉ định Người duyệt (Tuyến)', btnAddApprover: 'Thêm Ng.duyệt',
    
    lblAttachments: 'Tệp đính kèm (Thư mời, Tài liệu)', btnAddFile: 'Thêm tệp', msgNoFiles: 'Không có tệp đính kèm.',
    
    btnCancel: 'Hủy bỏ', btnTempSave: 'Lưu Nháp', btnSubmit: 'Trình duyệt',
    
    alertMissing: 'Vui lòng điền điểm đến, thời gian, mục đích, chi phí dự kiến và người duyệt.',
    alertApproverDup: 'Người dùng đã có trong tuyến phê duyệt.',
    alertTempSaved: 'Đã lưu bản nháp.',
    alertSubmitted: 'Yêu cầu công tác đã được trình phê duyệt.',
    alertApproved: 'Yêu cầu đã được duyệt.',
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

interface Attachment {
  id: string;
  name: string;
  size: number;
}

interface TripRequest {
  id: string;
  docNo: string;
  drafter: Employee;
  projectTitle: string;
  destination: string;
  purpose: string;
  startDate: string;
  endDate: string;
  estimatedCost: number;
  status: DraftStatus;
  approvers: ApproverInfo[];
  attachments: Attachment[];
}

const EMPLOYEES: Employee[] = [
  { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사' },
  { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무' },
  { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장' },
  { empId: 'E-004', name: '정기획', department: 'R&D 기획팀', jobTitle: '팀장' },
];

const currentSessionUser: Employee = { empId: 'E-999', name: '최선임', department: 'R&D 1팀', jobTitle: '선임연구원' };

const initialData: TripRequest[] = [
  {
    id: 'TRQ-001', docNo: 'TRP-2606-112', drafter: currentSessionUser,
    projectTitle: '차세대 AI 배터리 제어 모델 개발', destination: '미국 산호세 (국제 배터리 세미나)',
    startDate: '2026-07-15', endDate: '2026-07-20', estimatedCost: 3500000,
    purpose: '국제 배터리 세미나 참석 및 선진 기술 동향 파악. (항공권, 숙박비, 학회 등록비 포함)',
    status: 'PENDING',
    approvers: [
      { empId: 'E-004', name: '정기획', department: 'R&D 기획팀', jobTitle: '팀장', status: 'APPROVED', approveDate: '2026-06-02 10:15' },
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'WAITING' },
      { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사', status: 'WAITING' }
    ],
    attachments: [
      { id: 'A1', name: '세미나_브로슈어_및_일정표.pdf', size: 1048576 * 2.1 },
      { id: 'A2', name: '항공권_예상_견적.jpg', size: 524288 }
    ]
  },
  {
    id: 'TRQ-002', docNo: 'TRP-2605-080', drafter: { empId: 'E-101', name: '이소재', department: 'R&D 소재팀', jobTitle: '책임연구원' },
    projectTitle: '친환경 패키징 소재 연구', destination: '한양대학교 에리카 캠퍼스',
    startDate: '2026-06-05', endDate: '2026-06-05', estimatedCost: 85000,
    purpose: '산학협력단 미팅 및 샘플 배합 테스트 시연 참관.',
    status: 'APPROVED',
    approvers: [
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'APPROVED', approveDate: '2026-05-28 14:30' }
    ],
    attachments: []
  },
  {
    id: 'TRQ-003', docNo: 'TRP-2605-015', drafter: { empId: 'E-102', name: '박개발', department: 'R&D 2팀', jobTitle: '과장' },
    projectTitle: 'IoT 기반 스마트팩토리 모니터링', destination: '부산 BEXCO (스마트공장 엑스포)',
    startDate: '2026-05-20', endDate: '2026-05-21', estimatedCost: 280000,
    purpose: '스마트공장 자동화 산업전 참관 및 파트너사 미팅.',
    status: 'REJECTED',
    approvers: [
      { empId: 'E-004', name: '정기획', department: 'R&D 기획팀', jobTitle: '팀장', status: 'REJECTED', approveDate: '2026-05-15 09:10' }
    ],
    attachments: []
  }
];

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

export default function RndTripRequestManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | DraftStatus>('All');
  const [records, setRecords] = useState<TripRequest[]>(initialData);

  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; request: TripRequest | null }>({ isOpen: false, request: null });

  const [formData, setFormData] = useState({
    projectTitle: '', destination: '', purpose: '', startDate: '', endDate: '', estimatedCost: '',
    approvers: [] as Employee[],
    attachments: [] as File[]
  });

  const [selectedEmpId, setSelectedEmpId] = useState<string>(EMPLOYEES[0].empId);

  const processedData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.destination.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.drafter.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [searchTerm, filterStatus, records]);

  const stats = useMemo(() => {
    const approved = records.filter(r => r.status === 'APPROVED');
    const totalEstCost = approved.reduce((sum, item) => sum + item.estimatedCost, 0); 
    return {
      total: records.length,
      pending: records.filter(r => r.status === 'PENDING').length,
      approved: approved.length,
      totalEstCost
    };
  }, [records]);

  const getStatusUI = (status: DraftStatus) => {
    switch(status) {
      case 'DRAFT': return { bg: 'bg-slate-100', text: 'text-slate-600', icon: Save, label: t.statusDraft };
      case 'PENDING': return { bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock, label: t.statusPending, pulse: true };
      case 'APPROVED': return { bg: 'bg-blue-100', text: 'text-blue-700', icon: CheckCircle, label: t.statusApproved };
      case 'REJECTED': return { bg: 'bg-rose-100', text: 'text-rose-700', icon: XCircle, label: t.statusRejected };
    }
  };

  const handleExport = () => {
    let csvContent = '\uFEFF문서번호,기안자,프로젝트,출장지,출장시작일,출장종료일,상태,예상경비\n';
    processedData.forEach(r => {
      csvContent += `"${r.docNo}","${r.drafter.name}","${r.projectTitle}","${r.destination}","${r.startDate}","${r.endDate}","${r.status}",${r.estimatedCost}\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
    link.download = `Rnd_Trip_Requests_${new Date().toISOString().split('T')[0]}.csv`; link.click();
  };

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({ ...prev, attachments: [...prev.attachments, ...Array.from(e.target.files!)] }));
    }
  };
  const handleRemoveFile = (index: number) => {
    setFormData(prev => ({ ...prev, attachments: prev.attachments.filter((_, i) => i !== index) }));
  };

  const handleSaveDraft = (isSubmit: boolean) => {
    const cost = Number(formData.estimatedCost);
    if (!formData.projectTitle || !formData.destination || !formData.startDate || !formData.endDate || !formData.purpose || (isSubmit && formData.approvers.length === 0)) {
      alert(t.alertMissing); return;
    }

    const approverInfos: ApproverInfo[] = formData.approvers.map(emp => ({ ...emp, status: 'WAITING' }));
    const mockAttachments: Attachment[] = formData.attachments.map((f, idx) => ({ id: `ATT-${Date.now()}-${idx}`, name: f.name, size: f.size }));

    const newRequest: TripRequest = {
      id: `TRQ-${Date.now()}`,
      docNo: `TRP-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth()+1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      drafter: currentSessionUser,
      projectTitle: formData.projectTitle, destination: formData.destination, purpose: formData.purpose,
      startDate: formData.startDate, endDate: formData.endDate, estimatedCost: cost,
      approvers: approverInfos, attachments: mockAttachments,
      status: isSubmit ? 'PENDING' : 'DRAFT'
    };

    setRecords([newRequest, ...records]);
    setIsNewModalOpen(false);
    setFormData({ projectTitle: '', destination: '', purpose: '', startDate: '', endDate: '', estimatedCost: '', approvers: [], attachments: [] });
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
          <div className="p-3 bg-blue-600 text-white rounded-xl shadow-md shadow-blue-600/20"><Plane size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-blue-700 transition-colors shadow-md">
            <Plus size={16}/> {t.btnNewDraft}
          </button>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-xs font-black text-slate-400 mb-1">{t.kpiTotal}</p>
            <p className="text-2xl font-black text-slate-800">{stats.total} <span className="text-sm font-bold text-slate-500">건</span></p>
          </div>
          <div className="p-3 bg-slate-50 text-slate-400 rounded-full"><FileText size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-amber-300 shadow-md shadow-amber-100 flex items-center justify-between ring-1 ring-amber-100">
          <div className="flex flex-col">
            <p className="text-xs font-black text-amber-600 mb-1">{t.kpiPending}</p>
            <p className="text-2xl font-black text-amber-700">{stats.pending} <span className="text-sm font-bold text-amber-500">건</span></p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-500 rounded-full animate-pulse"><Clock size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-xs font-black text-slate-400 mb-1">{t.kpiApproved}</p>
            <p className="text-2xl font-black text-blue-600">{stats.approved} <span className="text-sm font-bold text-blue-400">건</span></p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-500 rounded-full"><CheckCheck size={24}/></div>
        </div>
        <div className="bg-slate-900 p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-xs font-black text-slate-300 mb-1">{t.kpiTotalAmount}</p>
            <p className="text-2xl font-black text-white truncate">₩{stats.totalEstCost.toLocaleString()}</p>
          </div>
          <div className="p-3 bg-white/10 text-white rounded-full"><DollarSign size={24}/></div>
        </div>
      </div>

      {/* Main List Area */}
      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 rounded-t-2xl">
          <div className="relative w-full lg:w-96">
            <input 
              type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-blue-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          <div className="relative w-full lg:w-auto">
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer">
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
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colDocNo}</th>
                <th className="p-4 w-40">{t.colDrafter}</th>
                <th className="p-4 w-[350px]">{t.colDestination}</th>
                <th className="p-4 text-center w-40">{t.colDate}</th>
                <th className="p-4 w-48">{t.colApprovers}</th>
                <th className="p-4 text-right w-32">{t.colAmount}</th>
                <th className="p-4 text-center w-28">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-28">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const ui = getStatusUI(item.status);
                const StatusIcon = ui.icon;
                const totalApps = item.approvers.length;
                const approvedApps = item.approvers.filter(a => a.status === 'APPROVED').length;
                const hasAttachments = item.attachments && item.attachments.length > 0;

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
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-sm font-black text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                          <MapPin size={14} className="text-rose-500"/> {item.destination}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[10px] font-black truncate max-w-[200px]">{item.projectTitle}</span>
                          {hasAttachments && <span className="flex items-center gap-0.5 w-fit text-[9px] font-black text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100"><Paperclip size={10}/> 증빙</span>}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-bold text-slate-700 flex items-center gap-1"><Calendar size={12} className="text-slate-400"/> {item.startDate}</span>
                        <span className="text-[10px] font-bold text-slate-500">~ {item.endDate}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {item.status === 'DRAFT' ? (
                        <span className="text-xs font-bold text-slate-400 italic">미상신</span>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-1 text-xs font-bold text-slate-600">
                            {item.approvers[0]?.name} 외 {totalApps - 1}명
                            <span className="text-[10px] text-blue-600 font-black">({approvedApps}/{totalApps})</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                            <div className="h-full bg-blue-400 transition-all" style={{ width: `${(approvedApps/totalApps)*100}%` }}></div>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-right font-black text-blue-700">₩{item.estimatedCost.toLocaleString()}</td>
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

      {/* 💡 신규 신청 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Plane size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 기본 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col gap-1.5 col-span-2 md:col-span-1">
                  <label className="text-xs font-black text-slate-600">{t.lblProject}</label>
                  <input type="text" value={formData.projectTitle} onChange={e => setFormData({...formData, projectTitle: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white transition-colors" placeholder="관련 연구 프로젝트명"/>
                </div>
                
                <div className="flex flex-col gap-1.5 col-span-2 md:col-span-1">
                  <label className="text-xs font-black text-slate-600">{t.lblDestination}</label>
                  <input type="text" value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white transition-colors" placeholder="출장 목적지 (장소, 행사명 등)"/>
                </div>

                <div className="flex flex-col gap-1.5 col-span-2 md:col-span-1">
                  <label className="text-xs font-black text-slate-600">{t.lblPeriod}</label>
                  <div className="flex items-center gap-2">
                    <input type="date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white" />
                    <span className="text-slate-400 font-black">~</span>
                    <input type="date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 col-span-2 md:col-span-1">
                  <label className="text-xs font-black text-slate-600">{t.lblAmount}</label>
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-4 focus-within:border-blue-500 focus-within:bg-white transition-colors">
                    <span className="font-black text-slate-400">₩</span>
                    <input type="text" value={formData.estimatedCost === '' ? '' : Number(formData.estimatedCost).toLocaleString()} onChange={handleAmountChange} className="w-full py-2.5 bg-transparent text-sm font-black text-blue-700 outline-none" placeholder="예상 총 소요 경비 입력"/>
                  </div>
                </div>
              </div>

              {/* 다중 결재선 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><UserPlus size={16} className="text-blue-600"/> {t.lblApprover}</h3>
                  <div className="flex items-center gap-2">
                    <select 
                      value={selectedEmpId} onChange={e => setSelectedEmpId(e.target.value)}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:outline-none focus:border-blue-500 cursor-pointer"
                    >
                      {EMPLOYEES.map(emp => (
                        <option key={emp.empId} value={emp.empId}>{emp.name} {emp.jobTitle} ({emp.department})</option>
                      ))}
                    </select>
                    <button onClick={handleAddApprover} className="flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-xs font-black transition-colors border border-blue-200">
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
                      결재자를 순서대로 추가해 주세요.
                    </div>
                  ) : (
                    formData.approvers.map((app, idx) => (
                      <React.Fragment key={app.empId}>
                        <ArrowRight size={20} className="text-slate-300 shrink-0 mx-1"/>
                        <div className="flex flex-col items-center shrink-0 relative group">
                          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-black text-sm shadow-sm z-10 relative border-2 border-white group-hover:bg-blue-100 transition-colors">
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

              {/* 목적 및 계획 내용 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3 min-h-[200px]">
                <label className="text-sm font-black text-slate-800 flex items-center gap-2"><FileText size={16} className="text-blue-600"/> {t.lblPurpose}</label>
                <textarea rows={5} value={formData.purpose} onChange={e => setFormData({...formData, purpose: e.target.value})} className="w-full flex-1 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:border-blue-500 focus:bg-white resize-none leading-relaxed" placeholder="출장 목적, 상세 일정 계획, 예상 비용 세부 항목 등을 기재해 주세요."/>
              </div>

              {/* 파일 첨부 영역 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><Paperclip size={16} className="text-blue-600"/> {t.lblAttachments}</h3>
                  <label htmlFor="file-upload" className="flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-xs font-black transition-colors border border-blue-200 cursor-pointer">
                    <UploadCloud size={14}/> {t.btnAddFile}
                  </label>
                  <input type="file" id="file-upload" multiple onChange={handleFileChange} className="hidden" />
                </div>
                
                {formData.attachments.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl text-slate-400">
                    <UploadCloud size={32} className="mb-2 opacity-50"/>
                    <p className="text-xs font-bold">{t.msgNoFiles}</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {formData.attachments.map((file, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg group">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg shrink-0"><FileIcon size={16}/></div>
                          <div className="flex flex-col overflow-hidden">
                            <span className="text-xs font-bold text-slate-700 truncate">{file.name}</span>
                            <span className="text-[10px] font-medium text-slate-400">{formatBytes(file.size)}</span>
                          </div>
                        </div>
                        <button onClick={() => handleRemoveFile(idx)} className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors shrink-0">
                          <Trash2 size={14}/>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={() => handleSaveDraft(false)} className="px-5 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-black shadow-sm flex items-center gap-2">
                <Save size={16}/> {t.btnTempSave}
              </button>
              <button onClick={() => handleSaveDraft(true)} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Send size={16}/> {t.btnSubmit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 상세/결재 뷰어 모달 */}
      {viewModal.isOpen && viewModal.request && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Eye size={20}/> {t.modalViewTitle}</h2>
              <button onClick={() => setViewModal({ isOpen: false, request: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              {/* 요약 정보 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black border bg-slate-100 text-slate-600 border-slate-200">
                      {viewModal.request.projectTitle}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 leading-tight flex items-center gap-2"><MapPin size={20} className="text-rose-500"/> {viewModal.request.destination}</h3>
                    <div className="flex gap-2 items-center text-sm font-bold text-slate-500 mt-1">
                      <span><User size={12} className="inline mr-0.5" />{viewModal.request.drafter.name} ({viewModal.request.drafter.department})</span>
                      <span>|</span>
                      <span>{viewModal.request.docNo}</span>
                      <span>|</span>
                      <span>{viewModal.request.startDate} ~ {viewModal.request.endDate}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wider shadow-sm ${getStatusUI(viewModal.request.status).bg} ${getStatusUI(viewModal.request.status).text}`}>
                    {getStatusUI(viewModal.request.status).label}
                  </span>
                </div>

                <div className="flex justify-end items-center gap-4 pt-4 mt-2 border-t border-slate-100">
                  <span className="text-sm font-black text-slate-600">예상 소요 경비:</span>
                  <span className="text-3xl font-black text-blue-600 tracking-tight">₩{viewModal.request.estimatedCost.toLocaleString()}</span>
                </div>
              </div>

              {/* 💡 결재선 시각화 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                <h4 className="text-xs font-black text-slate-800 mb-4 flex items-center gap-1"><FileCheck size={16} className="text-blue-600"/> 결재 현황</h4>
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

              {/* 본문 내용 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm min-h-[150px]">
                <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><FileText size={16} className="text-blue-600"/> 출장 목적 및 상세 내용</h4>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium text-slate-800 whitespace-pre-wrap leading-relaxed min-h-[100px]">
                  {viewModal.request.purpose}
                </div>
              </div>
              
              {/* 첨부 파일 뷰 */}
              {viewModal.request.attachments && viewModal.request.attachments.length > 0 && (
                <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                  <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><Paperclip size={16} className="text-blue-600"/> {t.lblAttachments}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {viewModal.request.attachments.map(att => (
                      <div key={att.id} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-colors">
                        <div className="p-2 bg-white rounded shadow-sm text-blue-600"><FileIcon size={16}/></div>
                        <div className="flex flex-col overflow-hidden">
                          <span className="text-xs font-bold text-slate-700 truncate">{att.name}</span>
                          <span className="text-[10px] font-medium text-slate-400">{formatBytes(att.size)}</span>
                        </div>
                        <Download size={14} className="ml-auto text-slate-400"/>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* 결재 권한 버튼 */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setViewModal({ isOpen: false, request: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              
              {viewModal.request.status === 'PENDING' && (
                <>
                  <button onClick={() => handleApproval(viewModal.request!.id, false)} className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <XCircle size={16}/> {t.btnReject}
                  </button>
                  <button onClick={() => handleApproval(viewModal.request!.id, true)} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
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