import React, { useState, useMemo, useEffect } from 'react';
import { 
  Clock, Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Save, Eye, 
  Calendar, DollarSign, FileText, 
  Send, CheckCheck, X, User,
  UserPlus, ArrowRight, Wallet, FileCheck, FlaskConical, Microscope, Coins, Briefcase
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '연구인력지원비 (야근 및 특근)', desc: 'R&D 프로젝트 수행을 위한 연장/휴일 근무를 사전 신청하고 수당 지급을 결재합니다.',
    searchPlaceholder: '프로젝트명, 문서 번호, 신청자 검색',
    btnExport: '목록 다운로드', btnNewDraft: '신규 근무 신청',
    
    kpiTotal: '전체 신청 건수', kpiPending: '결재 진행 중', 
    kpiSettled: '수당 지급/정산 완료', kpiTotalAmount: '당월 수당 지급액',
    
    colDocNo: '문서 번호', colDrafter: '신청자 (소속)', colProject: '관련 프로젝트 및 근무유형', 
    colDate: '근무 일시 (시간)', colApprovers: '결재선 (진행도)', colAmount: '예상 수당액', colStatus: '진행 상태', colAction: '관리',
    
    statusDraft: '임시 저장', statusPending: '결재 대기', statusApproved: '결재 완료(미지급)', statusSettled: '지급/정산 완료', statusRejected: '반려',
    filterAll: '모든 상태', filterTypeAll: '모든 근무 유형',
    
    typeOvertime: '평일 야간/연장 근무', typeWeekend: '주말/휴일 특근',
    
    btnView: '상세 보기', btnApprove: '결재 승인', btnReject: '결재 반려', btnSettle: '수당 지급 처리',
    
    // Modal
    modalNewTitle: '연구인력 연장/특근 신청서 작성', modalViewTitle: '연장/특근 신청 상세 및 결재 현황',
    lblProject: '관련 연구 프로젝트', lblWorkType: '근무 유형',
    lblWorkDate: '근무 일자', lblStartTime: '시작 시간', lblEndTime: '종료 시간', 
    lblTotalHours: '총 근무 시간 (자동계산)', lblAmount: '예상 수당 (원)',
    lblApprover: '결재자 다수 지정 (결재선)', btnAddApprover: '결재자 추가',
    lblContent: '상세 근무 계획 및 사유',
    
    btnCancel: '취소', btnTempSave: '임시 저장', btnSubmit: '결재 상신',
    
    alertMissing: '프로젝트명, 근무 일시, 수당, 결재자 및 사유를 모두 입력해 주세요.',
    alertTimeError: '종료 시간이 시작 시간보다 빠를 수 없습니다.',
    alertApproverDup: '이미 결재선에 추가된 사용자입니다.',
    alertTempSaved: '임시 저장되었습니다.',
    alertSubmitted: '연장/특근 신청이 상신되었습니다.',
    alertApproved: '신청이 승인되었습니다. (재무팀/인사팀 지급 대기)',
    alertSettled: '해당 근무에 대한 수당 지급 처리가 완료되었습니다.',
    alertRejected: '연장/특근 신청이 반려되었습니다.'
  },
  EN: { 
    title: 'R&D Personnel Support (Overtime)', desc: 'Request overtime/weekend work for R&D projects and manage allowance payments.',
    searchPlaceholder: 'Search project, doc no, requester',
    btnExport: 'Export List', btnNewDraft: 'New Request',
    
    kpiTotal: 'Total Requests', kpiPending: 'In Progress', 
    kpiSettled: 'Fully Paid/Settled', kpiTotalAmount: 'Monthly Paid Allowance',
    
    colDocNo: 'Doc No.', colDrafter: 'Requester (Dept)', colProject: 'Project & Work Type', 
    colDate: 'Date & Time (Hrs)', colApprovers: 'Approval Line', colAmount: 'Est. Allowance', colStatus: 'Status', colAction: 'Actions',
    
    statusDraft: 'Draft', statusPending: 'Pending', statusApproved: 'Approved (Unpaid)', statusSettled: 'Paid/Settled', statusRejected: 'Rejected',
    filterAll: 'All Statuses', filterTypeAll: 'All Work Types',
    
    typeOvertime: 'Weekday Overtime', typeWeekend: 'Weekend/Holiday Work',
    
    btnView: 'View Details', btnApprove: 'Approve', btnReject: 'Reject', btnSettle: 'Process Payment',
    
    modalNewTitle: 'Create Overtime/Weekend Request', modalViewTitle: 'Request Details & Approvals',
    lblProject: 'Related R&D Project', lblWorkType: 'Work Type',
    lblWorkDate: 'Work Date', lblStartTime: 'Start Time', lblEndTime: 'End Time', 
    lblTotalHours: 'Total Hours (Auto)', lblAmount: 'Est. Allowance Amount',
    lblApprover: 'Assign Approvers (Line)', btnAddApprover: 'Add Approver',
    lblContent: 'Detailed Work Plan & Reason',
    
    btnCancel: 'Cancel', btnTempSave: 'Save Draft', btnSubmit: 'Submit',
    
    alertMissing: 'Please fill in project, date/time, allowance, approvers, and reason.',
    alertTimeError: 'End time cannot be earlier than start time.',
    alertApproverDup: 'User is already in the approval line.',
    alertTempSaved: 'Saved as draft.',
    alertSubmitted: 'Request submitted for approval.',
    alertApproved: 'Request approved. Pending finance/HR payment.',
    alertSettled: 'Allowance payment has been fully processed.',
    alertRejected: 'Request rejected.'
  },
  VN: { 
    title: 'Hỗ trợ Nhân sự R&D (Tăng ca)', desc: 'Yêu cầu làm thêm giờ/cuối tuần cho các dự án R&D và quản lý chi trả phụ cấp.',
    searchPlaceholder: 'Tìm dự án, số tài liệu, người YC',
    btnExport: 'Xuất Danh sách', btnNewDraft: 'Yêu cầu Mới',
    
    kpiTotal: 'Tổng Yêu cầu', kpiPending: 'Đang xử lý', 
    kpiSettled: 'Đã chi trả/Quyết toán', kpiTotalAmount: 'Phụ cấp đã trả Tháng',
    
    colDocNo: 'Số Tài liệu', colDrafter: 'Người YC (Phòng)', colProject: 'Dự án & Loại ca', 
    colDate: 'Ngày & Giờ (Giờ)', colApprovers: 'Tuyến Phê duyệt', colAmount: 'Phụ cấp DK', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusDraft: 'Bản nháp', statusPending: 'Chờ duyệt', statusApproved: 'Đã duyệt (Chưa chi)', statusSettled: 'Đã chi trả', statusRejected: 'Bị từ chối',
    filterAll: 'Tất cả trạng thái', filterTypeAll: 'Tất cả loại ca',
    
    typeOvertime: 'Tăng ca Ngày thường', typeWeekend: 'Làm Cuối tuần/Ngày lễ',
    
    btnView: 'Xem chi tiết', btnApprove: 'Duyệt', btnReject: 'Từ chối', btnSettle: 'Xử lý Chi trả',
    
    modalNewTitle: 'Tạo Yêu cầu Tăng ca/Cuối tuần', modalViewTitle: 'Chi tiết & Tuyến duyệt',
    lblProject: 'Dự án R&D Liên quan', lblWorkType: 'Loại ca làm việc',
    lblWorkDate: 'Ngày làm việc', lblStartTime: 'Giờ bắt đầu', lblEndTime: 'Giờ kết thúc', 
    lblTotalHours: 'Tổng Giờ (Tự động)', lblAmount: 'Phụ cấp Dự kiến',
    lblApprover: 'Chỉ định Người duyệt (Tuyến)', btnAddApprover: 'Thêm Ng.duyệt',
    lblContent: 'Kế hoạch & Lý do Chi tiết',
    
    btnCancel: 'Hủy bỏ', btnTempSave: 'Lưu Nháp', btnSubmit: 'Trình duyệt',
    
    alertMissing: 'Vui lòng điền dự án, ngày/giờ, phụ cấp, người duyệt và lý do.',
    alertTimeError: 'Giờ kết thúc không thể sớm hơn giờ bắt đầu.',
    alertApproverDup: 'Người dùng đã có trong tuyến phê duyệt.',
    alertTempSaved: 'Đã lưu bản nháp.',
    alertSubmitted: 'Đã trình phê duyệt yêu cầu.',
    alertApproved: 'Đã phê duyệt. Đang chờ nhân sự/tài chính chi trả.',
    alertSettled: 'Phụ cấp đã được chi trả hoàn tất.',
    alertRejected: 'Yêu cầu bị từ chối.'
  }
};

type DraftStatus = 'DRAFT' | 'PENDING' | 'APPROVED' | 'SETTLED' | 'REJECTED';
type WorkType = 'OVERTIME' | 'WEEKEND';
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

interface RndOvertimeRequest {
  id: string;
  docNo: string;
  drafter: Employee;
  projectTitle: string;
  workType: WorkType;
  workDate: string;
  startTime: string;
  endTime: string;
  totalHours: number;
  amount: number;
  content: string;
  status: DraftStatus;
  approvers: ApproverInfo[];
}

const EMPLOYEES: Employee[] = [
  { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사' },
  { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무' },
  { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장' },
  { empId: 'E-004', name: '정기획', department: 'R&D 기획팀', jobTitle: '팀장' },
  { empId: 'E-005', name: '최재무', department: '재무/회계팀', jobTitle: '팀장' },
];

const currentSessionUser: Employee = { empId: 'E-999', name: '최선임', department: 'R&D 1팀', jobTitle: '책임연구원' };

const initialData: RndOvertimeRequest[] = [
  { 
    id: 'RO-001', docNo: 'RND-OT-2606-055', drafter: currentSessionUser, 
    projectTitle: '차세대 AI Vision 결함 탐지 모델 개발', workType: 'OVERTIME',
    workDate: '2026-06-03', startTime: '18:00', endTime: '22:00', totalHours: 4.0, amount: 120000, 
    status: 'PENDING', 
    content: '신규 AI 모델의 학습 데이터셋 라벨링 작업 마감 기한 준수를 위한 야간 연장 근무.',
    approvers: [
      { empId: 'E-004', name: '정기획', department: 'R&D 기획팀', jobTitle: '팀장', status: 'APPROVED', approveDate: '2026-06-03 14:30' },
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'WAITING' },
    ]
  },
  { 
    id: 'RO-002', docNo: 'RND-OT-2605-188', drafter: { empId: 'E-101', name: '강개발', department: 'R&D 2팀', jobTitle: '선임연구원' }, 
    projectTitle: '스마트팩토리 IoT 환경 센서 파일럿 구축', workType: 'WEEKEND', 
    workDate: '2026-05-30', startTime: '09:00', endTime: '18:00', totalHours: 8.0, amount: 250000, 
    status: 'APPROVED', 
    content: '파일럿 라인 주말 셧다운 기간을 활용한 센서 모듈 펌웨어 업데이트 및 통신 테스트 진행.',
    approvers: [
      { empId: 'E-003', name: '박연구', department: 'R&D 센터', jobTitle: '연구소장', status: 'APPROVED', approveDate: '2026-05-28 16:20' }
    ]
  },
  { 
    id: 'RO-003', docNo: 'RND-OT-2605-150', drafter: { empId: 'E-102', name: '이소재', department: 'R&D 소재개발팀', jobTitle: '연구원' }, 
    projectTitle: '친환경 패키징 소재 배합 연구', workType: 'OVERTIME', 
    workDate: '2026-05-10', startTime: '18:00', endTime: '20:00', totalHours: 2.0, amount: 60000, 
    status: 'SETTLED', 
    content: '배합기(Mixer) 연속 가동 테스트 모니터링을 위한 잔업.',
    approvers: [
      { empId: 'E-004', name: '정기획', department: 'R&D 기획팀', jobTitle: '팀장', status: 'APPROVED', approveDate: '2026-05-10 17:00' }
    ]
  },
];

export default function RndOvertimeManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | DraftStatus>('All');
  const [filterType, setFilterType] = useState<'All' | WorkType>('All');
  const [records, setRecords] = useState<RndOvertimeRequest[]>(initialData);

  // 모달 상태
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; request: RndOvertimeRequest | null }>({ isOpen: false, request: null });

  // 폼 상태
  const [formData, setFormData] = useState({
    projectTitle: '',
    workType: 'OVERTIME' as WorkType,
    workDate: new Date().toISOString().split('T')[0],
    startTime: '18:00',
    endTime: '22:00',
    amount: '',
    content: '',
    approvers: [] as Employee[]
  });

  const [selectedEmpId, setSelectedEmpId] = useState<string>(EMPLOYEES[0].empId);
  const [calculatedHours, setCalculatedHours] = useState(4.0);

  // 시간 자동 계산
  useEffect(() => {
    if (formData.startTime && formData.endTime) {
      const start = new Date(`1970-01-01T${formData.startTime}:00`);
      const end = new Date(`1970-01-01T${formData.endTime}:00`);
      let diff = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      if (diff < 0) diff += 24; 
      setCalculatedHours(Math.round(diff * 10) / 10);
    } else {
      setCalculatedHours(0);
    }
  }, [formData.startTime, formData.endTime]);

  const processedData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.docNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.drafter.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      const matchType = filterType === 'All' ? true : item.workType === filterType;
      return matchSearch && matchStatus && matchType;
    });
  }, [searchTerm, filterStatus, filterType, records]);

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

  const getTypeLabel = (type: WorkType) => type === 'OVERTIME' ? t.typeOvertime : t.typeWeekend;

  const handleExport = () => {
    let csvContent = '\uFEFF문서번호,기안자,프로젝트명,근무유형,근무일자,근무시간,상태,지급예상액\n';
    processedData.forEach(r => {
      csvContent += `"${r.docNo}","${r.drafter.name}","${r.projectTitle}","${getTypeLabel(r.workType)}","${r.workDate}","${r.totalHours}Hr","${r.status}",${r.amount}\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
    link.download = `Rnd_Overtime_Requests_${new Date().toISOString().split('T')[0]}.csv`; link.click();
  };

  // 💡 숫자 콤마 포맷팅
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setFormData(prev => ({ ...prev, amount: value }));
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
    const numAmount = Number(formData.amount);
    if (!formData.projectTitle || !formData.workDate || numAmount <= 0 || !formData.content || (isSubmit && formData.approvers.length === 0)) {
      alert(t.alertMissing); return;
    }
    if (calculatedHours <= 0) {
      alert(t.alertTimeError); return;
    }

    const approverInfos: ApproverInfo[] = formData.approvers.map(emp => ({ ...emp, status: 'WAITING' }));

    const newRequest: RndOvertimeRequest = {
      id: `RO-${Date.now()}`,
      docNo: `RND-OT-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth()+1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      drafter: currentSessionUser,
      projectTitle: formData.projectTitle, workType: formData.workType, 
      workDate: formData.workDate, startTime: formData.startTime, endTime: formData.endTime,
      totalHours: calculatedHours, amount: numAmount, content: formData.content,
      approvers: approverInfos,
      status: isSubmit ? 'PENDING' : 'DRAFT'
    };

    setRecords([newRequest, ...records]);
    setIsNewModalOpen(false);
    setFormData({ projectTitle: '', workType: 'OVERTIME', workDate: new Date().toISOString().split('T')[0], startTime: '18:00', endTime: '22:00', amount: '', content: '', approvers: [] });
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

  const handleSettle = (id: string) => {
    setRecords(records.map(r => r.id === id ? { ...r, status: 'SETTLED' } : r));
    setViewModal({ isOpen: false, request: null });
    alert(t.alertSettled);
  };

  return (
    // 💡 전체 화면 자연스러운 스크롤을 위한 레이아웃 적용 (pb-10)
    <div className="w-full flex flex-col gap-6 font-sans text-slate-800 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0] shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-violet-600 text-white rounded-xl shadow-md shadow-violet-600/20"><Clock size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-violet-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-violet-700 transition-colors shadow-md">
            <Plus size={16}/> {t.btnNewDraft}
          </button>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Briefcase size={14} className="text-slate-500"/> {t.kpiTotal}</p>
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
          <p className="text-xs font-black text-violet-300 flex items-center gap-1.5 mb-2 relative z-10"><Coins size={14}/> {t.kpiTotalAmount}</p>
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
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-violet-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          
          <div className="flex gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:flex-none">
              <select value={filterType} onChange={e => setFilterType(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-violet-500 cursor-pointer">
                <option value="All">{t.filterTypeAll}</option>
                <option value="OVERTIME">{t.typeOvertime}</option>
                <option value="WEEKEND">{t.typeWeekend}</option>
              </select>
              <Briefcase size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
            </div>

            <div className="relative flex-1 lg:flex-none">
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-violet-500 cursor-pointer">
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
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1250px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colDocNo}</th>
                <th className="p-4 w-40">{t.colDrafter}</th>
                <th className="p-4 w-[350px]">{t.colProject}</th>
                <th className="p-4 text-center w-48">{t.colDate}</th>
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
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black w-fit border ${item.workType === 'OVERTIME' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>
                          {getTypeLabel(item.workType)}
                        </span>
                        <div className="flex items-center gap-1.5 text-sm font-black text-slate-800 truncate group-hover:text-violet-600 transition-colors">
                          <Microscope size={14} className="text-violet-500 shrink-0"/> {item.projectTitle}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-black text-slate-800 flex items-center gap-1"><Calendar size={12} className="text-slate-400"/> {item.workDate}</span>
                        <span className="text-[11px] font-bold text-slate-500 mt-0.5 mb-1">{item.startTime} ~ {item.endTime}</span>
                        <span className="text-[10px] font-black text-violet-600 bg-violet-50 px-2 py-0.5 rounded-lg border border-violet-100">
                          총 {item.totalHours.toFixed(1)} Hr
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      {item.status === 'DRAFT' ? (
                        <span className="text-xs font-bold text-slate-400 italic">미상신</span>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-1 text-xs font-bold text-slate-600">
                            {item.approvers[0]?.name} 외 {totalApps - 1}명
                            <span className="text-[10px] text-violet-600 font-black">({approvedApps}/{totalApps})</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                            <div className="h-full bg-emerald-400 transition-all" style={{ width: `${(approvedApps/totalApps)*100}%` }}></div>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-right font-black text-violet-700">₩{item.amount.toLocaleString()}</td>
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
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Clock size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 기본 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col gap-1.5 col-span-2 md:col-span-1">
                  <label className="text-xs font-black text-slate-600">{t.lblProject}</label>
                  <input type="text" value={formData.projectTitle} onChange={e => setFormData({...formData, projectTitle: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-violet-500 focus:bg-white transition-colors" placeholder="관련 연구 과제명"/>
                </div>

                <div className="flex flex-col gap-1.5 col-span-2 md:col-span-1">
                  <label className="text-xs font-black text-slate-600">{t.lblWorkType}</label>
                  <select value={formData.workType} onChange={e => setFormData({...formData, workType: e.target.value as WorkType})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-violet-500 focus:bg-white cursor-pointer">
                    <option value="OVERTIME">{t.typeOvertime}</option>
                    <option value="WEEKEND">{t.typeWeekend}</option>
                  </select>
                </div>
              </div>

              {/* 시간 계산 영역 */}
              <div className="bg-violet-50 border border-violet-100 rounded-xl p-5 flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-black text-violet-700">{t.lblWorkDate}</label>
                    <input 
                      type="date" value={formData.workDate} onChange={e => setFormData({...formData, workDate: e.target.value})} 
                      className="w-full px-4 py-2.5 bg-white border border-violet-200 rounded-lg text-sm font-bold focus:outline-none focus:border-violet-500 shadow-sm" 
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-black text-violet-700">{t.lblStartTime}</label>
                    <input 
                      type="time" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} 
                      className="w-full px-4 py-2.5 bg-white border border-violet-200 rounded-lg text-sm font-bold focus:outline-none focus:border-violet-500 shadow-sm" 
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-black text-violet-700">{t.lblEndTime}</label>
                    <input 
                      type="time" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} 
                      className="w-full px-4 py-2.5 bg-white border border-violet-200 rounded-lg text-sm font-bold focus:outline-none focus:border-violet-500 shadow-sm" 
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-violet-200/50">
                  <span className="text-sm font-black text-violet-800">{t.lblTotalHours}</span>
                  <span className="text-2xl font-black text-violet-600">{calculatedHours.toFixed(1)} <span className="text-sm font-bold">Hr</span></span>
                </div>
                
                {/* 예상 수당 입력 */}
                <div className="flex items-center justify-between mt-1">
                  <label className="text-sm font-black text-violet-800">{t.lblAmount}</label>
                  <div className="flex items-center gap-2 bg-white border border-violet-200 rounded-lg px-4 py-1.5 shadow-sm focus-within:border-violet-500 transition-colors w-48">
                    <span className="font-black text-slate-400">₩</span>
                    <input type="text" value={formData.amount === '' ? '' : Number(formData.amount).toLocaleString()} onChange={handleAmountChange} className="w-full bg-transparent text-lg font-black text-violet-700 outline-none text-right" placeholder="0"/>
                  </div>
                </div>
              </div>

              {/* 💡 다중 결재선 지정 영역 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><UserPlus size={16} className="text-violet-600"/> {t.lblApprover}</h3>
                  <div className="flex items-center gap-2">
                    <select 
                      value={selectedEmpId} onChange={e => setSelectedEmpId(e.target.value)}
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:outline-none focus:border-violet-500 cursor-pointer"
                    >
                      {EMPLOYEES.map(emp => (
                        <option key={emp.empId} value={emp.empId}>{emp.name} {emp.jobTitle} ({emp.department})</option>
                      ))}
                    </select>
                    <button onClick={handleAddApprover} className="flex items-center gap-1 bg-violet-50 hover:bg-violet-100 text-violet-700 px-3 py-1.5 rounded-lg text-xs font-black transition-colors border border-violet-200">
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
                      결재자를 추가해 주세요. (팀장, 연구소장 등)
                    </div>
                  ) : (
                    formData.approvers.map((app, idx) => (
                      <React.Fragment key={app.empId}>
                        <ArrowRight size={20} className="text-slate-300 shrink-0 mx-1"/>
                        <div className="flex flex-col items-center shrink-0 relative group">
                          <div className="w-10 h-10 rounded-full bg-violet-50 text-violet-700 flex items-center justify-center font-black text-sm shadow-sm z-10 relative border-2 border-white group-hover:bg-violet-100 transition-colors">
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

              {/* 근무 사유 본문 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3 min-h-[150px]">
                <label className="text-sm font-black text-slate-800 flex items-center gap-2"><FileText size={16} className="text-violet-600"/> {t.lblContent}</label>
                <textarea rows={4} value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full flex-1 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:border-violet-500 focus:bg-white resize-none leading-relaxed" placeholder="상세 근무 내용 및 사유를 기재해 주세요."/>
              </div>

            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={() => handleSaveDraft(false)} className="px-5 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-black shadow-sm flex items-center gap-2">
                <Save size={16}/> {t.btnTempSave}
              </button>
              <button onClick={() => handleSaveDraft(true)} className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Send size={16}/> {t.btnSubmit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 상세 뷰 및 결재/정산 처리 모달 */}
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
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border ${viewModal.request.workType === 'OVERTIME' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>
                        {getTypeLabel(viewModal.request.workType)}
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-slate-900 leading-tight flex items-center gap-2">
                      <Microscope size={20} className="text-violet-500"/> {viewModal.request.projectTitle}
                    </h3>
                    <div className="flex gap-2 items-center text-sm font-bold text-slate-500 mt-1">
                      <span><User size={12} className="inline mr-0.5" />{viewModal.request.drafter.name} ({viewModal.request.drafter.department})</span>
                      <span>|</span>
                      <span>{viewModal.request.docNo}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wider shadow-sm ${getStatusUI(viewModal.request.status).bg} ${getStatusUI(viewModal.request.status).text}`}>
                    {getStatusUI(viewModal.request.status).label}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-6 text-sm bg-slate-50 p-4 rounded-lg border border-slate-100 mt-2">
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">근무 일시</span> <span className="font-bold text-slate-700">{viewModal.request.workDate} {viewModal.request.startTime}~{viewModal.request.endTime}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">총 근무 시간</span> <span className="font-black text-violet-600">{viewModal.request.totalHours.toFixed(1)} Hr</span></div>
                  <div className="flex flex-col gap-1 col-span-2"><span className="text-slate-400 font-bold text-[10px] uppercase">지급 예상 금액</span> <span className="font-black text-violet-600 text-lg">₩{viewModal.request.amount.toLocaleString()}</span></div>
                </div>
              </div>

              {/* 💡 결재선 시각화 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                <h4 className="text-xs font-black text-slate-800 mb-4 flex items-center gap-1"><FileCheck size={16} className="text-violet-600"/> 결재 현황</h4>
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
                <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><FileText size={16} className="text-violet-600"/> 상세 사유</h4>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium text-slate-800 whitespace-pre-wrap leading-relaxed min-h-[100px]">
                  {viewModal.request.content}
                </div>
              </div>
            </div>

            {/* 결재 권한 및 정산 처리 버튼 */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setViewModal({ isOpen: false, request: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              
              {/* 결재 심사 단계 (PENDING) */}
              {viewModal.request.status === 'PENDING' && (
                <>
                  <button onClick={() => handleApproval(viewModal.request!.id, false)} className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <XCircle size={16}/> {t.btnReject}
                  </button>
                  <button onClick={() => handleApproval(viewModal.request!.id, true)} className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                    <CheckCircle size={16}/> {t.btnApprove}
                  </button>
                </>
              )}

              {/* 💡 결재는 완료되었으나 아직 자금 집행(정산)이 안 된 경우 인사/재무팀에서 집행 처리 */}
              {viewModal.request.status === 'APPROVED' && (
                <button onClick={() => handleSettle(viewModal.request!.id)} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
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