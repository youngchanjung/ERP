import React, { useState, useMemo } from 'react';
import { 
  Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Clock, Save, Eye, 
  Calendar, DollarSign, FileText, Trash2, 
  Send, CheckCheck, X, User,
  UserPlus, ArrowRight, Paperclip, UploadCloud, File as FileIcon, Wallet, FlaskConical, Microscope, FileSignature
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '연구비 기안 (R&D Fund Draft)', desc: '연구개발(R&D) 과제 수행을 위한 예산을 기안하고 다중 결재 및 정산을 관리합니다.',
    searchPlaceholder: '프로젝트명, 문서 번호, 기안자 검색',
    btnExport: '목록 다운로드', btnNewDraft: '신규 연구비 기안',
    
    kpiTotal: '전체 기안 건수', kpiPending: '결재 진행 중', 
    kpiSettled: '최종 지급/정산 완료', kpiTotalAmount: '당월 연구비 집행액',
    
    colDocNo: '문서 번호', colDrafter: '기안자 (소속)', colProject: '프로젝트 및 예산 항목', 
    colDate: '기안 일자', colApprovers: '결재선 (진행도)', colAmount: '기안 금액', colStatus: '진행 상태', colAction: '관리',
    
    statusDraft: '임시 저장', statusPending: '결재 대기', statusApproved: '결재 완료(미지급)', statusSettled: '지급/정산 완료', statusRejected: '반려',
    filterAll: '모든 상태',
    
    btnView: '상세 보기', btnApprove: '결재 승인', btnReject: '결재 반려', btnSettle: '예산 집행 (지급 완료)',
    
    // Modal
    modalNewTitle: '신규 연구비 기안 작성', modalViewTitle: '연구비 기안 상세 및 결재 현황',
    lblProject: '연구 프로젝트명', lblCategory: '예산 항목 (비목)', lblAmount: '기안 금액 (원)',
    lblApprover: '결재자 다수 지정 (결재선)', btnAddApprover: '결재자 추가',
    lblContent: '기안 사유 및 세부 내역',
    
    catLabor: '인건비', catEquipment: '연구장비/재료비', catActivity: '연구활동비', catAllowance: '연구수당', catOther: '기타 간접비',
    
    lblAttachments: '증빙 파일 (견적서, 계획서 등)', btnAddFile: '파일 추가', msgNoFiles: '첨부된 증빙 자료가 없습니다.',
    
    btnCancel: '취소', btnTempSave: '임시 저장', btnSubmit: '결재 상신',
    
    alertMissing: '프로젝트명, 금액, 결재자 및 기안 사유를 모두 입력해 주세요.',
    alertApproverDup: '이미 결재선에 추가된 사용자입니다.',
    alertTempSaved: '임시 저장되었습니다.',
    alertSubmitted: '연구비 기안이 결재 상신되었습니다.',
    alertApproved: '연구비 기안이 승인되었습니다. (재무팀 집행 대기)',
    alertSettled: '연구비 지급 및 정산 처리가 완료되었습니다.',
    alertRejected: '연구비 기안이 반려되었습니다.'
  },
  EN: { 
    title: 'R&D Fund Draft', desc: 'Draft budgets for R&D projects and manage multi-level approvals and settlements.',
    searchPlaceholder: 'Search project, doc no, drafter',
    btnExport: 'Export List', btnNewDraft: 'New Fund Draft',
    
    kpiTotal: 'Total Drafts', kpiPending: 'In Progress', 
    kpiSettled: 'Fully Settled/Paid', kpiTotalAmount: 'Monthly R&D Execution',
    
    colDocNo: 'Doc No.', colDrafter: 'Drafter (Dept)', colProject: 'Project & Budget Category', 
    colDate: 'Date', colApprovers: 'Approval Line', colAmount: 'Amount', colStatus: 'Status', colAction: 'Actions',
    
    statusDraft: 'Draft', statusPending: 'Pending', statusApproved: 'Approved (Unpaid)', statusSettled: 'Settled/Paid', statusRejected: 'Rejected',
    filterAll: 'All Statuses',
    
    btnView: 'View', btnApprove: 'Approve', btnReject: 'Reject', btnSettle: 'Execute Budget (Pay)',
    
    modalNewTitle: 'Create R&D Fund Draft', modalViewTitle: 'Fund Draft Details & Approvals',
    lblProject: 'R&D Project Name', lblCategory: 'Budget Category', lblAmount: 'Request Amount',
    lblApprover: 'Assign Approvers (Line)', btnAddApprover: 'Add Approver',
    lblContent: 'Reason & Detailed Breakdown',
    
    catLabor: 'Labor Cost', catEquipment: 'Equipment/Materials', catActivity: 'R&D Activities', catAllowance: 'R&D Allowance', catOther: 'Indirect/Other',
    
    lblAttachments: 'Attachments (Quotes, Plans)', btnAddFile: 'Add File', msgNoFiles: 'No attachments.',
    
    btnCancel: 'Cancel', btnTempSave: 'Save Draft', btnSubmit: 'Submit',
    
    alertMissing: 'Please enter project name, amount, approvers, and reasons.',
    alertApproverDup: 'User is already in the approval line.',
    alertTempSaved: 'Saved as draft.',
    alertSubmitted: 'Submitted for approval.',
    alertApproved: 'Draft approved. Pending finance execution.',
    alertSettled: 'Fund execution and settlement completed.',
    alertRejected: 'Fund draft rejected.'
  },
  VN: { 
    title: 'Đề xuất Kinh phí R&D', desc: 'Lập dự toán cho các dự án R&D, quản lý phê duyệt và quyết toán nhiều cấp.',
    searchPlaceholder: 'Tìm dự án, người lập, số tài liệu',
    btnExport: 'Xuất Danh sách', btnNewDraft: 'Đề xuất Mới',
    
    kpiTotal: 'Tổng Đề xuất', kpiPending: 'Đang xử lý', 
    kpiSettled: 'Đã chi trả/Quyết toán', kpiTotalAmount: 'Kinh phí R&D Tháng',
    
    colDocNo: 'Số Tài liệu', colDrafter: 'Người lập (Phòng)', colProject: 'Dự án & Hạng mục NS', 
    colDate: 'Ngày', colApprovers: 'Tuyến Phê duyệt', colAmount: 'Số tiền', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusDraft: 'Bản nháp', statusPending: 'Chờ duyệt', statusApproved: 'Đã duyệt (Chưa chi)', statusSettled: 'Đã chi trả', statusRejected: 'Bị từ chối',
    filterAll: 'Tất cả trạng thái',
    
    btnView: 'Xem', btnApprove: 'Duyệt', btnReject: 'Từ chối', btnSettle: 'Giải ngân (Chi trả)',
    
    modalNewTitle: 'Tạo Đề xuất Kinh phí R&D', modalViewTitle: 'Chi tiết & Tuyến duyệt',
    lblProject: 'Tên Dự án R&D', lblCategory: 'Hạng mục Ngân sách', lblAmount: 'Số tiền Đề xuất',
    lblApprover: 'Chỉ định Người duyệt (Tuyến)', btnAddApprover: 'Thêm Ng.duyệt',
    lblContent: 'Lý do & Phân bổ Chi tiết',
    
    catLabor: 'Chi phí Nhân công', catEquipment: 'Thiết bị/Vật tư', catActivity: 'Hoạt động R&D', catAllowance: 'Phụ cấp R&D', catOther: 'Khác/Gián tiếp',
    
    lblAttachments: 'Đính kèm (Báo giá, Kế hoạch)', btnAddFile: 'Thêm tệp', msgNoFiles: 'Không có tệp đính kèm.',
    
    btnCancel: 'Hủy bỏ', btnTempSave: 'Lưu Nháp', btnSubmit: 'Trình duyệt',
    
    alertMissing: 'Vui lòng nhập tên dự án, số tiền, người duyệt và lý do.',
    alertApproverDup: 'Người dùng đã có trong tuyến phê duyệt.',
    alertTempSaved: 'Đã lưu bản nháp.',
    alertSubmitted: 'Đã trình phê duyệt.',
    alertApproved: 'Đã phê duyệt. Đang chờ tài chính giải ngân.',
    alertSettled: 'Giải ngân và quyết toán hoàn tất.',
    alertRejected: 'Đề xuất bị từ chối.'
  }
};

type DraftStatus = 'DRAFT' | 'PENDING' | 'APPROVED' | 'SETTLED' | 'REJECTED';
type FundCategory = 'LABOR' | 'EQUIPMENT' | 'ACTIVITY' | 'ALLOWANCE' | 'OTHER';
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

interface FundDraft {
  id: string;
  docNo: string;
  drafter: Employee;
  projectTitle: string;
  fundCategory: FundCategory;
  amount: number;
  date: string;
  status: DraftStatus;
  approvers: ApproverInfo[];
  content: string;
  attachments: Attachment[];
}

const EMPLOYEES: Employee[] = [
  { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사' },
  { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무' },
  { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장' },
  { empId: 'E-004', name: '최재무', department: '재무/회계팀', jobTitle: '팀장' },
  { empId: 'E-005', name: '정개발', department: 'R&D 기획팀', jobTitle: '팀장' },
];

const currentSessionUser: Employee = { empId: 'E-999', name: '최선임', department: 'R&D 1팀', jobTitle: '수석연구원' };

const initialData: FundDraft[] = [
  { 
    id: 'RF-001', docNo: 'RND-2606-055', drafter: currentSessionUser, 
    projectTitle: '차세대 AI Vision 결함 탐지 모델 개발', fundCategory: 'EQUIPMENT', amount: 15500000, 
    date: '2026-06-02', status: 'PENDING', 
    content: '1. 목적: 딥러닝 비전 검사기 성능 향상을 위한 고성능 GPU 서버(H100) 1대 신규 도입\n2. 예산 과목: 연구장비/재료비\n3. 상세: 첨부된 서버 견적서 3부 비교 (A사 선정 요망)',
    approvers: [
      { empId: 'E-005', name: '정개발', department: 'R&D 기획팀', jobTitle: '팀장', status: 'APPROVED', approveDate: '2026-06-03 09:30' },
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'WAITING' },
    ],
    attachments: [
      { id: 'A1', name: 'GPU서버_비교견적서.pdf', size: 1048576 * 2.5 }
    ]
  },
  { 
    id: 'RF-002', docNo: 'RND-2605-188', drafter: { empId: 'E-101', name: '강센서', department: 'R&D 2팀', jobTitle: '책임연구원' }, 
    projectTitle: '스마트팩토리 IoT 환경 센서 파일럿 구축', fundCategory: 'ACTIVITY', amount: 3200000, 
    date: '2026-05-28', status: 'APPROVED', 
    content: '파일럿 테스트 현장(다낭 공장) 방문을 위한 연구활동비 및 셋업 지원 인력 파견 여비교통비 청구.',
    approvers: [
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'APPROVED', approveDate: '2026-05-30 11:20' }
    ],
    attachments: [],
  },
  { 
    id: 'RF-003', docNo: 'RND-2605-150', drafter: { empId: 'E-102', name: '이소재', department: 'R&D 소재개발팀', jobTitle: '선임연구원' }, 
    projectTitle: '친환경 패키징 소재 배합 연구', fundCategory: 'LABOR', amount: 4500000, 
    date: '2026-05-10', status: 'SETTLED', 
    content: '산학 협력 프로젝트 (한양대학교) 외부 연구원 2명에 대한 5월분 인건비 지급 품의.',
    approvers: [
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'APPROVED', approveDate: '2026-05-12 10:00' },
      { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사', status: 'APPROVED', approveDate: '2026-05-13 14:00' }
    ],
    attachments: [
      { id: 'A2', name: '참여연구원_명부_및_근무기록.xlsx', size: 524288 }
    ],
  },
];

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

export default function RndFundDraftManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | DraftStatus>('All');
  const [records, setRecords] = useState<FundDraft[]>(initialData);

  // 모달 상태
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; draft: FundDraft | null }>({ isOpen: false, draft: null });

  // 폼 상태
  const [formData, setFormData] = useState({
    projectTitle: '', fundCategory: 'EQUIPMENT' as FundCategory, amount: '', content: '',
    approvers: [] as Employee[],
    attachments: [] as File[]
  });

  const [selectedEmpId, setSelectedEmpId] = useState<string>(EMPLOYEES[0].empId);

  const processedData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.docNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.drafter.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [searchTerm, filterStatus, records]);

  const stats = useMemo(() => {
    const settled = records.filter(r => r.status === 'SETTLED');
    const totalAmount = settled.reduce((sum, item) => sum + item.amount, 0); 
    return {
      total: records.length,
      pending: records.filter(r => r.status === 'PENDING').length,
      settled: settled.length,
      totalAmount
    };
  }, [records]);

  const getStatusUI = (status: DraftStatus) => {
    switch(status) {
      case 'DRAFT': return { bg: 'bg-slate-100', text: 'text-slate-600', icon: Save, label: t.statusDraft };
      case 'PENDING': return { bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock, label: t.statusPending, pulse: true };
      case 'APPROVED': return { bg: 'bg-blue-100', text: 'text-blue-700', icon: CheckCircle, label: t.statusApproved };
      case 'SETTLED': return { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCheck, label: t.statusSettled };
      case 'REJECTED': return { bg: 'bg-rose-100', text: 'text-rose-700', icon: XCircle, label: t.statusRejected };
    }
  };

  const getCategoryLabel = (cat: FundCategory) => {
    switch(cat) {
      case 'LABOR': return t.catLabor;
      case 'EQUIPMENT': return t.catEquipment;
      case 'ACTIVITY': return t.catActivity;
      case 'ALLOWANCE': return t.catAllowance;
      case 'OTHER': return t.catOther;
    }
  };

  const handleExport = () => {
    let csvContent = '\uFEFF문서번호,기안자,프로젝트명,예산항목,기안일자,상태,기안금액\n';
    processedData.forEach(r => {
      csvContent += `"${r.docNo}","${r.drafter.name}","${r.projectTitle}","${getCategoryLabel(r.fundCategory)}","${r.date}","${r.status}",${r.amount}\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
    link.download = `Rnd_Fund_Drafts_${new Date().toISOString().split('T')[0]}.csv`; link.click();
  };

  // 결재자 관련 로직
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

  // 파일 첨부 관련 로직
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({ ...prev, attachments: [...prev.attachments, ...Array.from(e.target.files!)] }));
    }
  };
  const handleRemoveFile = (index: number) => {
    setFormData(prev => ({ ...prev, attachments: prev.attachments.filter((_, i) => i !== index) }));
  };

  // 💡 숫자 콤마 포맷팅 입력용 핸들러
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setFormData(prev => ({ ...prev, amount: value }));
  };

  // 기안서 저장 로직
  const handleSaveDraft = (isSubmit: boolean) => {
    const numAmount = Number(formData.amount);
    if (!formData.projectTitle || numAmount <= 0 || !formData.content || (isSubmit && formData.approvers.length === 0)) {
      alert(t.alertMissing); return;
    }

    const approverInfos: ApproverInfo[] = formData.approvers.map(emp => ({ ...emp, status: 'WAITING' }));
    const mockAttachments: Attachment[] = formData.attachments.map((f, idx) => ({ id: `ATT-${Date.now()}-${idx}`, name: f.name, size: f.size }));

    const newDraft: FundDraft = {
      id: `RF-${Date.now()}`,
      docNo: `RND-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth()+1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      drafter: currentSessionUser,
      projectTitle: formData.projectTitle, fundCategory: formData.fundCategory, amount: numAmount,
      date: new Date().toISOString().split('T')[0],
      approvers: approverInfos, content: formData.content, attachments: mockAttachments, 
      status: isSubmit ? 'PENDING' : 'DRAFT'
    };

    setRecords([newDraft, ...records]);
    setIsNewModalOpen(false);
    setFormData({ projectTitle: '', fundCategory: 'EQUIPMENT', amount: '', content: '', approvers: [], attachments: [] });
    alert(isSubmit ? t.alertSubmitted : t.alertTempSaved);
  };

  // 결재 승인/반려 (1단계)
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
    setViewModal({ isOpen: false, draft: null });
    alert(isApprove ? t.alertApproved : t.alertRejected);
  };

  // 정산 처리 완료 (2단계)
  const handleSettle = (id: string) => {
    setRecords(records.map(r => r.id === id ? { ...r, status: 'SETTLED' } : r));
    setViewModal({ isOpen: false, draft: null });
    alert(t.alertSettled);
  };

  return (
    // 💡 화면 전체가 자연스럽게 스크롤 되도록 최상단 높이 제한(h-screen, overflow-hidden 등)을 제거했습니다.
    <div className="w-full flex flex-col gap-6 font-sans text-slate-800 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-600 text-white rounded-xl shadow-md shadow-cyan-600/20"><FlaskConical size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-cyan-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-cyan-700 transition-colors shadow-md">
            <Plus size={16}/> {t.btnNewDraft}
          </button>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><FileText size={14} className="text-slate-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.total} <span className="text-base font-bold text-slate-500">건</span></p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-amber-600 flex items-center gap-1.5 mb-2 relative z-10"><Clock size={14}/> {t.kpiPending}</p>
          <p className="text-3xl font-black text-amber-700 relative z-10">{stats.pending} <span className="text-base font-bold text-amber-500">건</span></p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-emerald-600 flex items-center gap-1.5 mb-2 relative z-10"><CheckCheck size={14}/> {t.kpiSettled}</p>
          <p className="text-3xl font-black text-emerald-700 relative z-10">{stats.settled} <span className="text-base font-bold text-emerald-500">건</span></p>
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-slate-300 flex items-center gap-1.5 mb-2 relative z-10"><DollarSign size={14}/> {t.kpiTotalAmount}</p>
          <p className="text-2xl font-black text-white relative z-10 truncate">₩{stats.totalAmount.toLocaleString()}</p>
        </div>
      </div>

      {/* Main List Area */}
      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 rounded-t-2xl">
          <div className="relative w-full lg:w-96">
            <input 
              type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-cyan-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          <div className="relative w-full lg:w-auto">
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-cyan-500 cursor-pointer">
              <option value="All">{t.filterAll}</option>
              <option value="DRAFT">{t.statusDraft}</option>
              <option value="PENDING">{t.statusPending}</option>
              <option value="APPROVED">{t.statusApproved}</option>
              <option value="SETTLED">{t.statusSettled}</option>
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
                <th className="p-4 text-center w-32">{t.colDate}</th>
                <th className="p-4 w-48">{t.colApprovers}</th>
                <th className="p-4 text-right w-36">{t.colAmount}</th>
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
                const hasAttachments = item.attachments && item.attachments.length > 0;

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50 cursor-pointer group" onClick={() => setViewModal({ isOpen: true, draft: item })}>
                    <td className="p-4 pl-6"><span className="font-bold text-slate-500 text-xs">{item.docNo}</span></td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-slate-900 flex items-center gap-1"><User size={12} className="text-slate-400"/> {item.drafter.name}</span>
                        <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded w-fit mt-0.5">{item.drafter.department}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-sm font-black text-slate-800 truncate group-hover:text-cyan-600 transition-colors">
                          <Microscope size={14} className="text-cyan-500"/> {item.projectTitle}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[10px] font-black">{getCategoryLabel(item.fundCategory)}</span>
                          {hasAttachments && <span className="flex items-center gap-0.5 w-fit text-[9px] font-black text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded border border-cyan-100"><Paperclip size={10}/> 증빙 첨부</span>}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-xs font-bold text-slate-700 flex justify-center items-center gap-1"><Calendar size={12} className="text-slate-400"/> {item.date}</span>
                    </td>
                    <td className="p-4">
                      {item.status === 'DRAFT' ? (
                        <span className="text-xs font-bold text-slate-400 italic">미상신</span>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-1 text-xs font-bold text-slate-600">
                            {item.approvers[0]?.name} 외 {totalApps - 1}명
                            <span className="text-[10px] text-cyan-600 font-black">({approvedApps}/{totalApps})</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                            <div className="h-full bg-emerald-400 transition-all" style={{ width: `${(approvedApps/totalApps)*100}%` }}></div>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-right font-black text-cyan-700">₩{item.amount.toLocaleString()}</td>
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

      {/* 💡 신규 기안 작성 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><FileSignature size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 기안 기본 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblProject}</label>
                  <input type="text" value={formData.projectTitle} onChange={e => setFormData({...formData, projectTitle: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-cyan-500 focus:bg-white transition-colors" placeholder="진행 중인 연구 프로젝트명을 입력하세요"/>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblCategory}</label>
                  <select value={formData.fundCategory} onChange={e => setFormData({...formData, fundCategory: e.target.value as FundCategory})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-cyan-500 focus:bg-white cursor-pointer">
                    <option value="LABOR">{t.catLabor}</option>
                    <option value="EQUIPMENT">{t.catEquipment}</option>
                    <option value="ACTIVITY">{t.catActivity}</option>
                    <option value="ALLOWANCE">{t.catAllowance}</option>
                    <option value="OTHER">{t.catOther}</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblAmount}</label>
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-4 focus-within:border-cyan-500 focus-within:bg-white transition-colors">
                    <span className="font-black text-slate-400">₩</span>
                    <input type="text" value={formData.amount === '' ? '' : Number(formData.amount).toLocaleString()} onChange={handleAmountChange} className="w-full py-2.5 bg-transparent text-sm font-black text-cyan-700 outline-none" placeholder="0"/>
                  </div>
                </div>
              </div>

              {/* 💡 다중 결재선 지정 영역 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><UserPlus size={16} className="text-cyan-600"/> {t.lblApprover}</h3>
                  <div className="flex items-center gap-2">
                    <select 
                      value={selectedEmpId} onChange={e => setSelectedEmpId(e.target.value)}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:outline-none focus:border-cyan-500 cursor-pointer"
                    >
                      {EMPLOYEES.map(emp => (
                        <option key={emp.empId} value={emp.empId}>{emp.name} {emp.jobTitle} ({emp.department})</option>
                      ))}
                    </select>
                    <button onClick={handleAddApprover} className="flex items-center gap-1 bg-cyan-50 hover:bg-cyan-100 text-cyan-700 px-3 py-1.5 rounded-lg text-xs font-black transition-colors border border-cyan-200">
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
                      우측 상단에서 결재자를 순서대로 추가해 주세요.
                    </div>
                  ) : (
                    formData.approvers.map((app, idx) => (
                      <React.Fragment key={app.empId}>
                        <ArrowRight size={20} className="text-slate-300 shrink-0 mx-1"/>
                        <div className="flex flex-col items-center shrink-0 relative group">
                          <div className="w-10 h-10 rounded-full bg-cyan-50 text-cyan-700 flex items-center justify-center font-black text-sm shadow-sm z-10 relative border-2 border-white group-hover:bg-cyan-100 transition-colors">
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

              {/* 기안 사유 본문 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3 min-h-[200px]">
                <label className="text-sm font-black text-slate-800 flex items-center gap-2"><FileText size={16} className="text-cyan-600"/> {t.lblContent}</label>
                <textarea rows={5} value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full flex-1 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:border-cyan-500 focus:bg-white resize-none leading-relaxed" placeholder="예산 청구 사유 및 상세 내역을 기재해 주세요."/>
              </div>

              {/* 💡 파일 첨부 영역 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><Paperclip size={16} className="text-cyan-600"/> {t.lblAttachments}</h3>
                  <label htmlFor="file-upload" className="flex items-center gap-1 bg-cyan-50 hover:bg-cyan-100 text-cyan-700 px-3 py-1.5 rounded-lg text-xs font-black transition-colors border border-cyan-200 cursor-pointer">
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
                          <div className="p-2 bg-cyan-100 text-cyan-600 rounded-lg shrink-0"><FileIcon size={16}/></div>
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
              <button onClick={() => handleSaveDraft(true)} className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Send size={16}/> {t.btnSubmit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 상세 내역 및 결재 모달 */}
      {viewModal.isOpen && viewModal.draft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Eye size={20}/> {t.modalViewTitle}</h2>
              <button onClick={() => setViewModal({ isOpen: false, draft: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              {/* 요약 정보 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black border bg-cyan-50 text-cyan-700 border-cyan-200">
                      {getCategoryLabel(viewModal.draft.fundCategory)}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 leading-tight">{viewModal.draft.projectTitle}</h3>
                    <div className="flex gap-2 items-center text-sm font-bold text-slate-500 mt-1">
                      <span><User size={12} className="inline mr-0.5" />{viewModal.draft.drafter.name} ({viewModal.draft.drafter.department})</span>
                      <span>|</span>
                      <span>{viewModal.draft.docNo}</span>
                      <span>|</span>
                      <span>기안일: {viewModal.draft.date}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wider shadow-sm ${getStatusUI(viewModal.draft.status).bg} ${getStatusUI(viewModal.draft.status).text}`}>
                    {getStatusUI(viewModal.draft.status).label}
                  </span>
                </div>

                <div className="flex justify-end items-center gap-4 pt-4 mt-2 border-t border-slate-100">
                  <span className="text-sm font-black text-slate-600">총 기안 요청액:</span>
                  <span className="text-3xl font-black text-cyan-600 tracking-tight">₩{viewModal.draft.amount.toLocaleString()}</span>
                </div>
              </div>

              {/* 💡 결재선 시각화 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                <h4 className="text-xs font-black text-slate-800 mb-4 flex items-center gap-1"><CheckCircle size={16} className="text-cyan-600"/> 결재 현황</h4>
                <div className="flex items-center overflow-x-auto custom-scrollbar pb-4 pt-2 gap-4">
                  <div className="flex flex-col items-center shrink-0 w-24">
                    <div className="p-1 mb-2">
                      <div className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center shadow-md border-4 border-slate-100 relative">
                        <CheckCircle size={20} className="absolute -bottom-1 -right-1 text-emerald-500 bg-white rounded-full"/>
                        기안
                      </div>
                    </div>
                    <span className="text-[11px] font-black text-slate-800">{viewModal.draft.drafter.name}</span>
                  </div>

                  {viewModal.draft.approvers.map((app, idx) => {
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
                <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><FileText size={16} className="text-cyan-600"/> 사유 및 상세 내역</h4>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium text-slate-800 whitespace-pre-wrap leading-relaxed min-h-[100px]">
                  {viewModal.draft.content}
                </div>
              </div>
              
              {/* 💡 첨부 파일 목록 뷰 */}
              {viewModal.draft.attachments && viewModal.draft.attachments.length > 0 && (
                <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                  <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><Paperclip size={16} className="text-cyan-600"/> {t.lblAttachments}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {viewModal.draft.attachments.map(att => (
                      <div key={att.id} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer hover:bg-cyan-50 hover:border-cyan-200 transition-colors">
                        <div className="p-2 bg-white rounded shadow-sm text-cyan-600"><FileIcon size={16}/></div>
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

            {/* 결재 및 정산 처리 버튼 */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setViewModal({ isOpen: false, draft: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              
              {viewModal.draft.status === 'PENDING' && (
                <>
                  <button onClick={() => handleApproval(viewModal.draft!.id, false)} className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <XCircle size={16}/> {t.btnReject}
                  </button>
                  <button onClick={() => handleApproval(viewModal.draft!.id, true)} className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                    <CheckCircle size={16}/> {t.btnApprove}
                  </button>
                </>
              )}

              {/* 💡 결재는 완료되었으나 아직 자금 집행이 안 된 경우 재무팀에서 집행 처리 */}
              {viewModal.draft.status === 'APPROVED' && (
                <button onClick={() => handleSettle(viewModal.draft!.id)} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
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