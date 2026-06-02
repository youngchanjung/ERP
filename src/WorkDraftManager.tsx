import React, { useState, useMemo } from 'react';
import { 
  FileText, Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Clock, FileSignature, 
  User, Calendar, X, Save, Send, Eye, MessageSquare, 
  ArrowRight, AlertTriangle, Layers, Zap, UserPlus, FileCheck,
  Paperclip, File as FileIcon, UploadCloud, Trash2
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '업무 기안 (Work Draft)', desc: '사내 주요 업무에 대한 기안을 작성하고 다중 결재 진행 상태를 관리합니다.',
    searchPlaceholder: '기안 제목, 문서 번호, 기안자 검색',
    btnExport: '목록 다운로드', btnNewDraft: '신규 기안 작성',
    
    kpiTotal: '전체 기안', kpiPending: '결재 진행 중', 
    kpiApproved: '최종 승인 완료', kpiRejected: '반려됨',
    
    colDocNo: '문서 번호', colTitle: '분류 및 기안 제목', colDrafter: '기안자 (부서)', 
    colDate: '기안 일자', colApprovers: '결재선 (진행도)', colStatus: '최종 상태', colAction: '조치 및 관리',
    
    statusDraft: '임시 저장', statusPending: '진행 중', statusApproved: '승인 완료', statusRejected: '반려',
    priorityHigh: '긴급', priorityNormal: '보통', priorityLow: '낮음',
    
    filterAll: '모든 상태',
    
    btnView: '문서 보기', btnEdit: '수정', btnApprove: '승인', btnReject: '반려',
    
    modalNewTitle: '신규 업무 기안 작성', modalViewTitle: '업무 기안 상세 및 결재 현황',
    lblCategory: '문서 분류', lblPriority: '우선순위',
    lblDocTitle: '기안 제목', lblApprover: '결재자 다수 지정 (결재선)', lblContent: '상세 내용',
    btnAddApprover: '결재자 추가',
    
    lblAttachments: '첨부 파일', btnAddFile: '파일 추가', msgNoFiles: '첨부된 파일이 없습니다.',
    
    catGeneral: '일반 기안', catHR: '인사/노무', catFinance: '재무/회계', catProject: '프로젝트/사업',
    
    btnCancel: '취소', btnTempSave: '임시 저장', btnSubmit: '결재 상신',
    
    alertMissing: '기안 제목, 내용 및 최소 1명의 결재자를 지정해 주세요.',
    alertApproverDup: '이미 결재선에 추가된 사용자입니다.',
    alertTempSaved: '임시 저장되었습니다.',
    alertSubmitted: '결재 상신이 완료되었습니다.',
    alertApproved: '기안을 승인했습니다.',
    alertRejected: '기안을 반려했습니다.'
  },
  EN: { 
    title: 'Work Draft', desc: 'Draft business proposals and manage multi-level approval workflows.',
    searchPlaceholder: 'Search title, doc no, drafter',
    btnExport: 'Export List', btnNewDraft: 'New Draft',
    
    kpiTotal: 'Total Drafts', kpiPending: 'In Progress', 
    kpiApproved: 'Fully Approved', kpiRejected: 'Rejected',
    
    colDocNo: 'Doc No.', colTitle: 'Category & Title', colDrafter: 'Drafter (Dept)', 
    colDate: 'Date', colApprovers: 'Approval Line', colStatus: 'Final Status', colAction: 'Actions',
    
    statusDraft: 'Draft', statusPending: 'Pending', statusApproved: 'Approved', statusRejected: 'Rejected',
    priorityHigh: 'Urgent', priorityNormal: 'Normal', priorityLow: 'Low',
    
    filterAll: 'All Statuses',
    
    btnView: 'View', btnEdit: 'Edit', btnApprove: 'Approve', btnReject: 'Reject',
    
    modalNewTitle: 'Write New Draft', modalViewTitle: 'Draft Details & Approvals',
    lblCategory: 'Category', lblPriority: 'Priority',
    lblDocTitle: 'Document Title', lblApprover: 'Assign Approvers (Line)', lblContent: 'Content',
    btnAddApprover: 'Add Approver',
    
    lblAttachments: 'Attachments', btnAddFile: 'Add File', msgNoFiles: 'No attachments.',
    
    catGeneral: 'General', catHR: 'HR', catFinance: 'Finance', catProject: 'Project',
    
    btnCancel: 'Cancel', btnTempSave: 'Save Draft', btnSubmit: 'Submit',
    
    alertMissing: 'Please enter title, content, and assign at least one approver.',
    alertApproverDup: 'User is already in the approval line.',
    alertTempSaved: 'Saved as draft.',
    alertSubmitted: 'Submitted for approval successfully.',
    alertApproved: 'Draft approved.',
    alertRejected: 'Draft rejected.'
  },
  VN: { 
    title: 'Dự thảo Công việc', desc: 'Soạn thảo đề xuất và quản lý quy trình phê duyệt nhiều cấp.',
    searchPlaceholder: 'Tìm tiêu đề, số tài liệu, người soạn',
    btnExport: 'Xuất Danh sách', btnNewDraft: 'Dự thảo Mới',
    
    kpiTotal: 'Tổng Dự thảo', kpiPending: 'Đang xử lý', 
    kpiApproved: 'Đã Duyệt Toàn bộ', kpiRejected: 'Bị Từ chối',
    
    colDocNo: 'Số Tài liệu', colTitle: 'Phân loại & Tiêu đề', colDrafter: 'Người soạn (Phòng)', 
    colDate: 'Ngày', colApprovers: 'Tuyến Phê duyệt', colStatus: 'Trạng thái Cuối', colAction: 'Hành động',
    
    statusDraft: 'Bản nháp', statusPending: 'Chờ duyệt', statusApproved: 'Đã duyệt', statusRejected: 'Bị từ chối',
    priorityHigh: 'Khẩn cấp', priorityNormal: 'Bình thường', priorityLow: 'Thấp',
    
    filterAll: 'Tất cả trạng thái',
    
    btnView: 'Xem', btnEdit: 'Sửa', btnApprove: 'Duyệt', btnReject: 'Từ chối',
    
    modalNewTitle: 'Soạn Dự thảo Mới', modalViewTitle: 'Chi tiết & Tuyến duyệt',
    lblCategory: 'Danh mục', lblPriority: 'Ưu tiên',
    lblDocTitle: 'Tiêu đề Tài liệu', lblApprover: 'Chỉ định Người duyệt (Tuyến)', lblContent: 'Nội dung',
    btnAddApprover: 'Thêm Ng.duyệt',
    
    lblAttachments: 'Tệp đính kèm', btnAddFile: 'Thêm tệp', msgNoFiles: 'Không có tệp đính kèm.',
    
    catGeneral: 'Chung', catHR: 'Nhân sự', catFinance: 'Tài chính', catProject: 'Dự án',
    
    btnCancel: 'Hủy bỏ', btnTempSave: 'Lưu Nháp', btnSubmit: 'Trình duyệt',
    
    alertMissing: 'Vui lòng nhập tiêu đề, nội dung và chỉ định ít nhất 1 người duyệt.',
    alertApproverDup: 'Người dùng đã có trong tuyến phê duyệt.',
    alertTempSaved: 'Đã lưu bản nháp.',
    alertSubmitted: 'Đã trình phê duyệt thành công.',
    alertApproved: 'Dự thảo đã được duyệt.',
    alertRejected: 'Dự thảo bị từ chối.'
  }
};

type DraftStatus = 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED';
type PriorityType = 'HIGH' | 'NORMAL' | 'LOW';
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

interface WorkDraft {
  id: string;
  docNo: string;
  category: string;
  priority: PriorityType;
  title: string;
  drafter: Employee;
  date: string;
  status: DraftStatus;
  content: string;
  approvers: ApproverInfo[];
  attachments: Attachment[];
}

const EMPLOYEES: Employee[] = [
  { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사' },
  { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무' },
  { empId: 'E-003', name: '박생산', department: '생산본부', jobTitle: '공장장' },
  { empId: 'E-004', name: '최재무', department: '재무/회계팀', jobTitle: '팀장' },
  { empId: 'E-005', name: '정인사', department: '인사/총무팀', jobTitle: '팀장' },
];

const currentSessionUser: Employee = { empId: 'E-999', name: '홍길동', department: '영업1팀', jobTitle: '대리' };

const initialData: WorkDraft[] = [
  { 
    id: 'WD-001', docNo: 'DRF-2606-001', category: 'catProject', priority: 'HIGH', title: '2026년 하반기 생산 라인 증설 예산 기안', 
    drafter: { empId: 'E-101', name: '이생산', department: '생산1팀', jobTitle: '과장' }, date: '2026-06-01', status: 'PENDING', 
    content: '하반기 수주량 증가 대비 생산 라인 2기 증설을 위한 예산 확보 건입니다.\n자세한 내역은 첨부된 견적서 참조 바랍니다.', 
    approvers: [
      { empId: 'E-003', name: '박생산', department: '생산본부', jobTitle: '공장장', status: 'APPROVED', approveDate: '2026-06-01 14:20' },
      { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무', status: 'WAITING' },
      { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사', status: 'WAITING' }
    ],
    attachments: [
      { id: 'A1', name: '설비_증설_견적서_최종.pdf', size: 1048576 * 2.5 }, // 2.5MB
      { id: 'A2', name: '생산라인_도면.dwg', size: 1048576 * 5.2 }
    ]
  },
  { 
    id: 'WD-002', docNo: 'DRF-2605-088', category: 'catGeneral', priority: 'NORMAL', title: '노후 계측기 교체 품의서', 
    drafter: { empId: 'E-102', name: '최품질', department: '품질팀', jobTitle: '대리' }, date: '2026-05-28', status: 'APPROVED', 
    content: '내용 연수가 지난 캘리퍼스 및 마이크로미터 15종 교체 품의.', 
    approvers: [
      { empId: 'E-004', name: '최재무', department: '재무/회계팀', jobTitle: '팀장', status: 'APPROVED', approveDate: '2026-05-29 09:10' },
      { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무', status: 'APPROVED', approveDate: '2026-05-30 11:45' }
    ],
    attachments: []
  },
  { 
    id: 'WD-003', docNo: 'DRF-2605-085', category: 'catHR', priority: 'NORMAL', title: '하계 전사 워크샵 일정 및 예산(안)', 
    drafter: { empId: 'E-103', name: '정인사', department: '인사/총무팀', jobTitle: '팀장' }, date: '2026-05-25', status: 'REJECTED', 
    content: '7월 2주차 1박 2일 워크샵 계획 및 소요 예산.', 
    approvers: [
      { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무', status: 'APPROVED', approveDate: '2026-05-26 10:00' },
      { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사', status: 'REJECTED', approveDate: '2026-05-27 15:30' }
    ],
    attachments: [
      { id: 'A3', name: '워크샵_기획안_v2.pptx', size: 1048576 * 12.1 }
    ]
  },
];

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

export default function WorkDraftManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | DraftStatus>('All');
  const [records, setRecords] = useState<WorkDraft[]>(initialData);

  // 모달 상태
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; draft: WorkDraft | null }>({ isOpen: false, draft: null });

  // 폼 상태
  const [formData, setFormData] = useState({
    category: 'catGeneral',
    priority: 'NORMAL' as PriorityType,
    title: '',
    content: '',
    approvers: [] as Employee[],
    attachments: [] as File[] // 💡 실제 파일 객체를 담는 상태
  });
  
  const [selectedEmpId, setSelectedEmpId] = useState<string>(EMPLOYEES[0].empId);

  const processedData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.docNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.drafter.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [searchTerm, filterStatus, records]);

  const stats = useMemo(() => {
    return {
      total: records.length,
      pending: records.filter(r => r.status === 'PENDING').length,
      approved: records.filter(r => r.status === 'APPROVED').length,
      rejected: records.filter(r => r.status === 'REJECTED').length
    };
  }, [records]);

  const getStatusUI = (status: DraftStatus) => {
    switch(status) {
      case 'DRAFT': return { bg: 'bg-slate-100', text: 'text-slate-600', icon: Save, label: t.statusDraft };
      case 'PENDING': return { bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock, label: t.statusPending, pulse: true };
      case 'APPROVED': return { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCircle, label: t.statusApproved };
      case 'REJECTED': return { bg: 'bg-rose-100', text: 'text-rose-700', icon: XCircle, label: t.statusRejected };
    }
  };

  const getPriorityUI = (priority: PriorityType) => {
    switch(priority) {
      case 'HIGH': return { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200', label: t.priorityHigh, icon: AlertTriangle };
      case 'NORMAL': return { bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-200', label: t.priorityNormal, icon: Zap };
      case 'LOW': return { bg: 'bg-slate-50', text: 'text-slate-400', border: 'border-slate-100', label: t.priorityLow, icon: Layers };
    }
  };

  const getCatLabel = (catKey: string) => {
    switch(catKey) {
      case 'catGeneral': return t.catGeneral;
      case 'catHR': return t.catHR;
      case 'catFinance': return t.catFinance;
      case 'catProject': return t.catProject;
      default: return t.catGeneral;
    }
  };

  const handleAddApprover = () => {
    const emp = EMPLOYEES.find(e => e.empId === selectedEmpId);
    if (emp) {
      if (formData.approvers.find(a => a.empId === emp.empId)) {
        alert(t.alertApproverDup);
        return;
      }
      setFormData(prev => ({ ...prev, approvers: [...prev.approvers, emp] }));
    }
  };

  const handleRemoveApprover = (empId: string) => {
    setFormData(prev => ({ ...prev, approvers: prev.approvers.filter(a => a.empId !== empId) }));
  };

  // 💡 파일 첨부 핸들러
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setFormData(prev => ({ ...prev, attachments: [...prev.attachments, ...filesArray] }));
    }
  };

  const handleRemoveFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  const handleSaveDraft = (isSubmit: boolean) => {
    if (!formData.title || !formData.content || (isSubmit && formData.approvers.length === 0)) {
      alert(t.alertMissing);
      return;
    }

    const approverInfos: ApproverInfo[] = formData.approvers.map(emp => ({
      ...emp,
      status: 'WAITING'
    }));

    // Mock 첨부파일 객체로 변환
    const mockAttachments: Attachment[] = formData.attachments.map((f, idx) => ({
      id: `ATT-${Date.now()}-${idx}`,
      name: f.name,
      size: f.size
    }));

    const newDraft: WorkDraft = {
      id: `WD-${Date.now()}`,
      docNo: `DRF-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth()+1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      category: formData.category,
      priority: formData.priority,
      title: formData.title,
      content: formData.content,
      approvers: approverInfos,
      attachments: mockAttachments,
      drafter: currentSessionUser,
      date: new Date().toISOString().split('T')[0],
      status: isSubmit ? 'PENDING' : 'DRAFT'
    };

    setRecords([newDraft, ...records]);
    setIsNewModalOpen(false);
    setFormData({ category: 'catGeneral', priority: 'NORMAL', title: '', content: '', approvers: [], attachments: [] });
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
    setViewModal({ isOpen: false, draft: null });
    alert(isApprove ? t.alertApproved : t.alertRejected);
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><FileText size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50 transition-colors">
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
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Layers size={14} className="text-slate-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.total} <span className="text-base font-bold text-slate-500">건</span></p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-amber-600 flex items-center gap-1.5 mb-2 relative z-10"><Clock size={14}/> {t.kpiPending}</p>
          <p className="text-3xl font-black text-amber-700 relative z-10">{stats.pending} <span className="text-base font-bold text-amber-500">건</span></p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-emerald-600 flex items-center gap-1.5 mb-2 relative z-10"><CheckCircle size={14}/> {t.kpiApproved}</p>
          <p className="text-3xl font-black text-emerald-700 relative z-10">{stats.approved} <span className="text-base font-bold text-emerald-500">건</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><XCircle size={14}/> {t.kpiRejected}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{stats.rejected} <span className="text-base font-bold text-rose-500">건</span></p>
        </div>
      </div>

      {/* Main List Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 sticky top-0 z-10">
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

        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1250px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colDocNo}</th>
                <th className="p-4 w-[380px]">{t.colTitle}</th>
                <th className="p-4 w-40">{t.colDrafter}</th>
                <th className="p-4 text-center w-32">{t.colDate}</th>
                <th className="p-4 w-48">{t.colApprovers}</th>
                <th className="p-4 text-center w-32">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-36">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const ui = getStatusUI(item.status);
                const priUi = getPriorityUI(item.priority);
                const StatusIcon = ui.icon;
                const PriIcon = priUi.icon;
                const totalApps = item.approvers.length;
                const approvedApps = item.approvers.filter(a => a.status === 'APPROVED').length;
                const hasAttachments = item.attachments && item.attachments.length > 0;

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50 cursor-pointer" onClick={() => setViewModal({ isOpen: true, draft: item })}>
                    <td className="p-4 pl-6">
                      <span className="font-bold text-slate-500 text-xs">{item.docNo}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${priUi.bg} ${priUi.text} ${priUi.border}`}>
                            <PriIcon size={10} className="inline mr-0.5"/> {priUi.label}
                          </span>
                          <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">{getCatLabel(item.category)}</span>
                          {hasAttachments && <span className="flex items-center gap-0.5 text-[9px] font-black text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100"><Paperclip size={10}/> 첨부</span>}
                        </div>
                        <p className="font-black text-slate-900 truncate hover:text-indigo-600 transition-colors">
                          {item.title}
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-800 flex items-center gap-1"><User size={12} className="text-slate-400"/> {item.drafter.name} {item.drafter.jobTitle}</span>
                        <span className="text-[10px] text-slate-400 ml-4">{item.drafter.department}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center text-xs font-bold text-slate-500">
                      {item.date}
                    </td>
                    <td className="p-4">
                      {item.status === 'DRAFT' ? (
                        <span className="text-xs font-bold text-slate-400 italic">결재선 미상신</span>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-1 text-xs font-bold text-slate-600">
                            {item.approvers[0]?.name} 외 {totalApps - 1}명
                            <span className="text-[10px] text-indigo-500 font-black">({approvedApps}/{totalApps})</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                            <div className="h-full bg-emerald-400 transition-all" style={{ width: `${(approvedApps/totalApps)*100}%` }}></div>
                          </div>
                        </div>
                      )}
                    </td>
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
                  <td colSpan={7} className="p-16 text-center">
                    <p className="font-black text-lg text-slate-400">조회된 기안이 없습니다.</p>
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
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><FileSignature size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 기안 기본 설정 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col gap-1.5 col-span-3">
                  <label className="text-xs font-black text-slate-600">{t.lblDocTitle}</label>
                  <input 
                    type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors" 
                    placeholder="명확하고 간결한 기안 제목을 입력하세요."
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblCategory}</label>
                  <select 
                    value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white cursor-pointer"
                  >
                    <option value="catGeneral">{t.catGeneral}</option>
                    <option value="catHR">{t.catHR}</option>
                    <option value="catFinance">{t.catFinance}</option>
                    <option value="catProject">{t.catProject}</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblPriority}</label>
                  <select 
                    value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value as PriorityType})}
                    className={`w-full px-4 py-2.5 border rounded-lg text-sm font-bold focus:outline-none cursor-pointer
                      ${formData.priority === 'HIGH' ? 'bg-rose-50 border-rose-200 text-rose-700' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
                  >
                    <option value="NORMAL">{t.priorityNormal}</option>
                    <option value="HIGH">{t.priorityHigh}</option>
                    <option value="LOW">{t.priorityLow}</option>
                  </select>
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
                      우측 상단에서 결재자를 순서대로 추가해 주세요.
                    </div>
                  ) : (
                    formData.approvers.map((app, idx) => (
                      <React.Fragment key={app.empId}>
                        <ArrowRight size={20} className="text-slate-300 shrink-0 mx-1"/>
                        <div className="flex flex-col items-center shrink-0 relative group">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-sm shadow-sm z-10 relative border-2 border-white group-hover:bg-indigo-200 transition-colors">
                            {idx + 1}
                            <button onClick={() => handleRemoveApprover(app.empId)} className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                              <X size={10}/>
                            </button>
                          </div>
                          <span className="text-[10px] font-bold text-slate-800 mt-1">{app.name}</span>
                          <span className="text-[9px] text-slate-400">{app.jobTitle}</span>
                        </div>
                      </React.Fragment>
                    ))
                  )}
                </div>
              </div>

              {/* 기안 상세 본문 */}
              <div className="flex flex-col gap-1.5 flex-1 bg-white p-5 rounded-xl border border-slate-200 shadow-sm min-h-[200px]">
                <label className="text-sm font-black text-slate-800 flex items-center gap-2 mb-2"><MessageSquare size={16} className="text-indigo-600"/> {t.lblContent}</label>
                <textarea 
                  value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})}
                  className="w-full flex-1 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white resize-none leading-relaxed"
                  placeholder="기안의 상세 내용 및 사유를 작성하세요."
                />
              </div>

              {/* 💡 파일 첨부 (File Attachments) 영역 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><Paperclip size={16} className="text-indigo-600"/> {t.lblAttachments}</h3>
                  <label htmlFor="file-upload" className="flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-black transition-colors border border-indigo-200 cursor-pointer">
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
                          <div className="p-2 bg-indigo-100 text-indigo-500 rounded-lg shrink-0"><FileIcon size={16}/></div>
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
              <button onClick={() => handleSaveDraft(true)} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Send size={16}/> {t.btnSubmit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 상세 보기 및 결재 처리 모달 */}
      {viewModal.isOpen && viewModal.draft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center">
              <h2 className="text-lg font-black flex items-center gap-2"><Eye size={20}/> {t.modalViewTitle}</h2>
              <button onClick={() => setViewModal({ isOpen: false, draft: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors">
                <X size={20}/>
              </button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 상단 정보 요약 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase">{getCatLabel(viewModal.draft.category)}</span>
                      {viewModal.draft.priority === 'HIGH' && <span className="text-[10px] font-black text-rose-600 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">긴급</span>}
                    </div>
                    <h3 className="text-xl font-black text-slate-900 leading-tight">{viewModal.draft.title}</h3>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-black tracking-wider ${getStatusUI(viewModal.draft.status).bg} ${getStatusUI(viewModal.draft.status).text}`}>
                    {getStatusUI(viewModal.draft.status).label}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-6 text-sm bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">문서번호</span> <span className="font-mono font-bold text-slate-700">{viewModal.draft.docNo}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">기안일자</span> <span className="font-bold text-slate-700">{viewModal.draft.date}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">기안자</span> <span className="font-bold text-slate-700">{viewModal.draft.drafter.name} {viewModal.draft.drafter.jobTitle}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">소속 부서</span> <span className="font-bold text-slate-700">{viewModal.draft.drafter.department}</span></div>
                </div>
              </div>

              {/* 💡 결재선 시각화 (Approval Line) */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                <h4 className="text-xs font-black text-slate-800 mb-4 flex items-center gap-1"><FileCheck size={16} className="text-indigo-600"/> 결재 현황</h4>
                <div className="flex items-center overflow-x-auto custom-scrollbar pb-4 pt-2 gap-4">
                  {/* 기안자 블록 */}
                  <div className="flex flex-col items-center shrink-0 w-24">
                    <div className="p-1 mb-2">
                      <div className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center shadow-md border-4 border-slate-100 relative">
                        <CheckCircle size={20} className="absolute -bottom-1 -right-1 text-emerald-500 bg-white rounded-full"/>
                        기안
                      </div>
                    </div>
                    <span className="text-[11px] font-black text-slate-800">{viewModal.draft.drafter.name}</span>
                    <span className="text-[9px] font-bold text-slate-400">{viewModal.draft.date}</span>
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
                <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><MessageSquare size={16} className="text-indigo-600"/> 본문 내용</h4>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium text-slate-800 whitespace-pre-wrap leading-relaxed min-h-[100px]">
                  {viewModal.draft.content}
                </div>
              </div>

              {/* 💡 첨부 파일 목록 뷰 */}
              {viewModal.draft.attachments && viewModal.draft.attachments.length > 0 && (
                <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                  <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><Paperclip size={16} className="text-indigo-600"/> {t.lblAttachments}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {viewModal.draft.attachments.map(att => (
                      <div key={att.id} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 transition-colors">
                        <div className="p-2 bg-white rounded shadow-sm text-indigo-500"><FileIcon size={16}/></div>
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

            {/* 결재 권한 버튼 (PENDING 상태일 때만 보임) */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setViewModal({ isOpen: false, draft: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">닫기</button>
              
              {viewModal.draft.status === 'PENDING' && (
                <>
                  <button onClick={() => handleApproval(viewModal.draft!.id, false)} className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <XCircle size={16}/> 반려 처리
                  </button>
                  <button onClick={() => handleApproval(viewModal.draft!.id, true)} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                    <CheckCircle size={16}/> 승인 처리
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