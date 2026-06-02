import React, { useState, useMemo, useEffect } from 'react';
import { 
  Clock, Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Calendar, X, Save, Send, Eye, MessageSquare, 
  User, Briefcase, ArrowRight, UserPlus, FileCheck, Paperclip, 
  File as FileIcon, UploadCloud, Trash2, ToggleRight, ToggleLeft, Coins
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '연장근무 신청 (Overtime)', desc: '연장 및 특근 계획을 작성하고 다중 결재선 및 급여 연동 상태를 관리합니다.',
    searchPlaceholder: '문서 번호, 신청자, 부서 검색',
    btnExport: '목록 다운로드', btnNewRequest: '신규 연장근무 신청',
    
    kpiTotal: '전체 신청 건', kpiPending: '결재 진행 중', 
    kpiApproved: '최종 승인 완료', kpiPayroll: '급여 연동 대기',
    
    colDocNo: '문서 번호', colRequester: '신청자 (부서)', colType: '근무 유형 및 급여',
    colDateTime: '근무 일시 (시간)', colApprovers: '결재선 (진행도)', colStatus: '최종 상태', colAction: '관리',
    
    typeOvertime: '연장/야간 근무', typeWeekend: '휴일/주말 특근',
    
    statusDraft: '임시 저장', statusPending: '진행 중', statusApproved: '승인 완료', statusRejected: '반려',
    
    filterAll: '모든 상태', filterTypeAll: '모든 유형',
    
    btnView: '상세 보기', btnApprove: '승인', btnReject: '반려',
    
    // Modal
    modalNewTitle: '연장근무 신청서 작성', modalViewTitle: '연장근무 신청 및 결재 현황',
    lblWorkDate: '근무 일자', lblStartTime: '시작 시간', lblEndTime: '종료 시간', 
    lblTotalHours: '총 연장 시간 (자동계산)', lblWorkType: '근무 유형', lblReason: '상세 근무 계획 및 사유',
    lblApprover: '결재자 다수 지정 (결재선)', btnAddApprover: '결재자 추가',
    lblPayrollSync: '급여 자동 연동 (Payroll Sync)', descPayrollSync: '승인 시 초과 수당이 급여 대장에 자동 합산됩니다.',
    lblAttachments: '첨부 파일 (작업 지시서 등)', btnAddFile: '파일 추가', msgNoFiles: '첨부된 파일이 없습니다.',
    
    btnCancel: '취소', btnTempSave: '임시 저장', btnSubmit: '결재 상신',
    
    alertMissing: '근무 일시, 사유 및 최소 1명의 결재자를 지정해 주세요.',
    alertTimeError: '종료 시간이 시작 시간보다 빠를 수 없습니다.',
    alertApproverDup: '이미 결재선에 추가된 사용자입니다.',
    alertTempSaved: '임시 저장되었습니다.',
    alertSubmitted: '결재 상신이 완료되었습니다.',
    alertApproved: '연장근무 신청을 승인했습니다.',
    alertRejected: '연장근무 신청을 반려했습니다.'
  },
  EN: { 
    title: 'Overtime Request', desc: 'Request overtime, manage multi-level approvals, and track payroll sync status.',
    searchPlaceholder: 'Search doc no, requester, dept',
    btnExport: 'Export List', btnNewRequest: 'New Request',
    
    kpiTotal: 'Total Requests', kpiPending: 'In Progress', 
    kpiApproved: 'Fully Approved', kpiPayroll: 'Pending Payroll Sync',
    
    colDocNo: 'Doc No.', colRequester: 'Requester (Dept)', colType: 'Type & Payroll',
    colDateTime: 'Date & Time', colApprovers: 'Approval Line', colStatus: 'Final Status', colAction: 'Actions',
    
    typeOvertime: 'Weekday Overtime', typeWeekend: 'Weekend Work',
    
    statusDraft: 'Draft', statusPending: 'Pending', statusApproved: 'Approved', statusRejected: 'Rejected',
    
    filterAll: 'All Statuses', filterTypeAll: 'All Types',
    
    btnView: 'View', btnApprove: 'Approve', btnReject: 'Reject',
    
    modalNewTitle: 'Create Overtime Request', modalViewTitle: 'Request Details & Approvals',
    lblWorkDate: 'Work Date', lblStartTime: 'Start Time', lblEndTime: 'End Time', 
    lblTotalHours: 'Total Hours (Auto)', lblWorkType: 'Work Type', lblReason: 'Work Plan & Reason',
    lblApprover: 'Assign Approvers (Line)', btnAddApprover: 'Add Approver',
    lblPayrollSync: 'Auto Payroll Sync', descPayrollSync: 'Overtime pay will be automatically added to the payroll upon approval.',
    lblAttachments: 'Attachments (Work Order, etc.)', btnAddFile: 'Add File', msgNoFiles: 'No attachments.',
    
    btnCancel: 'Cancel', btnTempSave: 'Save Draft', btnSubmit: 'Submit',
    
    alertMissing: 'Please enter date/time, reason, and assign at least one approver.',
    alertTimeError: 'End time cannot be earlier than start time.',
    alertApproverDup: 'User is already in the approval line.',
    alertTempSaved: 'Saved as draft.',
    alertSubmitted: 'Submitted for approval successfully.',
    alertApproved: 'Request approved.',
    alertRejected: 'Request rejected.'
  },
  VN: { 
    title: 'Yêu cầu Tăng ca (Overtime)', desc: 'Yêu cầu tăng ca, quản lý phê duyệt nhiều cấp và đồng bộ bảng lương.',
    searchPlaceholder: 'Tìm số tài liệu, người yc, phòng',
    btnExport: 'Xuất Danh sách', btnNewRequest: 'Yêu cầu Mới',
    
    kpiTotal: 'Tổng Yêu cầu', kpiPending: 'Đang xử lý', 
    kpiApproved: 'Đã Duyệt Toàn bộ', kpiPayroll: 'Chờ Đồng bộ Lương',
    
    colDocNo: 'Số Tài liệu', colRequester: 'Người YC (Phòng)', colType: 'Loại & Lương',
    colDateTime: 'Ngày & Giờ', colApprovers: 'Tuyến Phê duyệt', colStatus: 'Trạng thái Cuối', colAction: 'Hành động',
    
    typeOvertime: 'Tăng ca ngày thường', typeWeekend: 'Làm cuối tuần',
    
    statusDraft: 'Bản nháp', statusPending: 'Chờ duyệt', statusApproved: 'Đã duyệt', statusRejected: 'Bị từ chối',
    
    filterAll: 'Tất cả trạng thái', filterTypeAll: 'Tất cả loại',
    
    btnView: 'Xem', btnApprove: 'Duyệt', btnReject: 'Từ chối',
    
    modalNewTitle: 'Tạo Yêu cầu Tăng ca', modalViewTitle: 'Chi tiết & Tuyến duyệt',
    lblWorkDate: 'Ngày làm việc', lblStartTime: 'Giờ bắt đầu', lblEndTime: 'Giờ kết thúc', 
    lblTotalHours: 'Tổng Giờ (Tự động)', lblWorkType: 'Loại ca', lblReason: 'Lý do & Kế hoạch',
    lblApprover: 'Chỉ định Người duyệt', btnAddApprover: 'Thêm Ng.duyệt',
    lblPayrollSync: 'Đồng bộ Lương Tự động', descPayrollSync: 'Lương tăng ca sẽ tự động cộng vào bảng lương sau khi duyệt.',
    lblAttachments: 'Tệp đính kèm (Lệnh làm việc, v.v.)', btnAddFile: 'Thêm tệp', msgNoFiles: 'Không có tệp đính kèm.',
    
    btnCancel: 'Hủy bỏ', btnTempSave: 'Lưu Nháp', btnSubmit: 'Trình duyệt',
    
    alertMissing: 'Vui lòng nhập ngày/giờ, lý do và chỉ định ít nhất 1 người duyệt.',
    alertTimeError: 'Giờ kết thúc không thể sớm hơn giờ bắt đầu.',
    alertApproverDup: 'Người dùng đã có trong tuyến phê duyệt.',
    alertTempSaved: 'Đã lưu bản nháp.',
    alertSubmitted: 'Đã trình phê duyệt thành công.',
    alertApproved: 'Yêu cầu đã được duyệt.',
    alertRejected: 'Yêu cầu bị từ chối.'
  }
};

type DraftStatus = 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED';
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

interface Attachment {
  id: string;
  name: string;
  size: number;
}

interface OvertimeRequest {
  id: string;
  docNo: string;
  requester: Employee;
  workDate: string;
  startTime: string;
  endTime: string;
  totalHours: number;
  workType: WorkType;
  reason: string;
  status: DraftStatus;
  isPayrollSync: boolean; // 💡 급여 자동 연동 여부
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

const currentSessionUser: Employee = { empId: 'E-999', name: '홍길동', department: '생산1팀', jobTitle: '대리' };

const initialData: OvertimeRequest[] = [
  { 
    id: 'OT-001', docNo: 'OVT-2606-015', requester: { empId: 'E-101', name: '홍길동', department: '생산1팀', jobTitle: '대리' },
    workDate: '2026-06-03', startTime: '18:00', endTime: '21:00', totalHours: 3.0, workType: 'OVERTIME', 
    reason: 'A라인 긴급 수주 물량 납기 준수를 위한 연장 생산 작업.', status: 'PENDING', isPayrollSync: true,
    approvers: [
      { empId: 'E-003', name: '박생산', department: '생산본부', jobTitle: '공장장', status: 'APPROVED', approveDate: '2026-06-02 10:30' },
      { empId: 'E-005', name: '정인사', department: '인사/총무팀', jobTitle: '팀장', status: 'WAITING' }
    ],
    attachments: [{ id: 'A1', name: '긴급_생산지시서.pdf', size: 1048576 * 1.2 }]
  },
  { 
    id: 'OT-002', docNo: 'OVT-2606-012', requester: { empId: 'E-102', name: '최품질', department: '품질보증부', jobTitle: '과장' },
    workDate: '2026-06-06', startTime: '09:00', endTime: '18:00', totalHours: 8.0, workType: 'WEEKEND', 
    reason: '토요일 고객사(Vina Tech) 현장 실사 대비 전수 검사 진행.', status: 'APPROVED', isPayrollSync: true,
    approvers: [
      { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무', status: 'APPROVED', approveDate: '2026-06-04 16:45' }
    ],
    attachments: []
  },
  { 
    id: 'OT-003', docNo: 'OVT-2605-098', requester: { empId: 'E-103', name: '정자재', department: '구매/자재부', jobTitle: '사원' },
    workDate: '2026-05-30', startTime: '18:00', endTime: '20:00', totalHours: 2.0, workType: 'OVERTIME', 
    reason: '월말 자재 재고 실사 마감 업무 연장.', status: 'REJECTED', isPayrollSync: false,
    approvers: [
      { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무', status: 'REJECTED', approveDate: '2026-05-29 09:10' }
    ],
    attachments: []
  },
];

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

export default function OvertimeRequestManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | DraftStatus>('All');
  const [filterType, setFilterType] = useState<'All' | WorkType>('All');
  const [records, setRecords] = useState<OvertimeRequest[]>(initialData);

  // 모달 상태
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; request: OvertimeRequest | null }>({ isOpen: false, request: null });

  // 폼 상태
  const [formData, setFormData] = useState({
    workDate: new Date().toISOString().split('T')[0],
    startTime: '18:00',
    endTime: '20:00',
    workType: 'OVERTIME' as WorkType,
    reason: '',
    isPayrollSync: true,
    approvers: [] as Employee[],
    attachments: [] as File[]
  });

  const [selectedEmpId, setSelectedEmpId] = useState<string>(EMPLOYEES[0].empId);
  const [calculatedHours, setCalculatedHours] = useState(2.0);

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
      const matchSearch = item.requester.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.docNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.requester.department.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      const matchType = filterType === 'All' ? true : item.workType === filterType;
      return matchSearch && matchStatus && matchType;
    });
  }, [searchTerm, filterStatus, filterType, records]);

  const stats = useMemo(() => {
    return {
      total: records.length,
      pending: records.filter(r => r.status === 'PENDING').length,
      approved: records.filter(r => r.status === 'APPROVED').length,
      payrollPending: records.filter(r => r.status === 'APPROVED' && r.isPayrollSync).length // 승인되었으나 아직 급여 지급 전인 상태 가상화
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

  const getTypeLabel = (type: WorkType) => type === 'OVERTIME' ? t.typeOvertime : t.typeWeekend;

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

  const handleSaveRequest = (isSubmit: boolean) => {
    if (!formData.workDate || !formData.startTime || !formData.endTime || !formData.reason || (isSubmit && formData.approvers.length === 0)) {
      alert(t.alertMissing); return;
    }
    if (calculatedHours <= 0) {
      alert(t.alertTimeError); return;
    }

    const approverInfos: ApproverInfo[] = formData.approvers.map(emp => ({ ...emp, status: 'WAITING' }));
    const mockAttachments: Attachment[] = formData.attachments.map((f, idx) => ({ id: `ATT-${Date.now()}-${idx}`, name: f.name, size: f.size }));

    const newRequest: OvertimeRequest = {
      id: `OT-${Date.now()}`,
      docNo: `OVT-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth()+1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      requester: currentSessionUser,
      workDate: formData.workDate, startTime: formData.startTime, endTime: formData.endTime,
      totalHours: calculatedHours, workType: formData.workType, reason: formData.reason,
      isPayrollSync: formData.isPayrollSync,
      approvers: approverInfos, attachments: mockAttachments,
      status: isSubmit ? 'PENDING' : 'DRAFT'
    };

    setRecords([newRequest, ...records]);
    setIsNewModalOpen(false);
    setFormData({ workDate: new Date().toISOString().split('T')[0], startTime: '18:00', endTime: '20:00', workType: 'OVERTIME', reason: '', isPayrollSync: true, approvers: [], attachments: [] });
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
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><Clock size={28}/></div>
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
            <Plus size={16}/> {t.btnNewRequest}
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
          <p className="text-xs font-black text-emerald-600 flex items-center gap-1.5 mb-2 relative z-10"><CheckCircle size={14}/> {t.kpiApproved}</p>
          <p className="text-3xl font-black text-emerald-700 relative z-10">{stats.approved} <span className="text-base font-bold text-emerald-500">건</span></p>
        </div>
        <div className="bg-indigo-900 p-6 rounded-2xl shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-indigo-300 flex items-center gap-1.5 mb-2 relative z-10"><Coins size={14}/> {t.kpiPayroll}</p>
          <p className="text-3xl font-black text-white relative z-10">{stats.payrollPending} <span className="text-base font-bold text-indigo-400">건</span></p>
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
          
          <div className="flex gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:flex-none">
              <select value={filterType} onChange={e => setFilterType(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer">
                <option value="All">{t.filterTypeAll}</option>
                <option value="OVERTIME">{t.typeOvertime}</option>
                <option value="WEEKEND">{t.typeWeekend}</option>
              </select>
              <Briefcase size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
            </div>

            <div className="relative flex-1 lg:flex-none">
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
        </div>

        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1250px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colDocNo}</th>
                <th className="p-4 w-40">{t.colRequester}</th>
                <th className="p-4 w-48">{t.colType}</th>
                <th className="p-4 text-center w-48">{t.colDateTime}</th>
                <th className="p-4 w-48">{t.colApprovers}</th>
                <th className="p-4 text-center w-32">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-32">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const ui = getStatusUI(item.status);
                const StatusIcon = ui.icon;
                const totalApps = item.approvers?.length || 0;
                const approvedApps = item.approvers?.filter(a => a.status === 'APPROVED').length || 0;

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50 cursor-pointer" onClick={() => setViewModal({ isOpen: true, request: item })}>
                    <td className="p-4 pl-6">
                      <span className="font-bold text-slate-500 text-xs">{item.docNo}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-slate-900 flex items-center gap-1"><User size={12} className="text-slate-400"/> {item.requester.name} {item.requester.jobTitle}</span>
                        <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded w-fit mt-0.5">{item.requester.department}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black w-fit ${item.workType === 'OVERTIME' ? 'bg-indigo-100 text-indigo-700' : 'bg-rose-100 text-rose-700'}`}>
                          {getTypeLabel(item.workType)}
                        </span>
                        {item.isPayrollSync && (
                          <span className="flex items-center gap-1 text-[9px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded w-fit">
                            <Coins size={10}/> 급여 자동 연동
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-black text-slate-800 flex items-center gap-1"><Calendar size={12} className="text-slate-400"/> {item.workDate}</span>
                        <span className="text-[11px] font-bold text-slate-500 mt-0.5 mb-1">{item.startTime} ~ {item.endTime}</span>
                        <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-100">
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
                    <p className="font-black text-lg text-slate-400">데이터가 없습니다.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 신규 연장근무 신청 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Clock size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblWorkType}</label>
                  <select 
                    value={formData.workType} onChange={e => setFormData({...formData, workType: e.target.value as WorkType})}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm cursor-pointer"
                  >
                    <option value="OVERTIME">{t.typeOvertime}</option>
                    <option value="WEEKEND">{t.typeWeekend}</option>
                  </select>
                </div>
                
                {/* 💡 급여 연동 옵션 */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblPayrollSync}</label>
                  <div 
                    onClick={() => setFormData({...formData, isPayrollSync: !formData.isPayrollSync})}
                    className={`flex items-center gap-3 w-full px-4 py-3 border rounded-xl cursor-pointer transition-colors ${formData.isPayrollSync ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-300'}`}
                  >
                    {formData.isPayrollSync ? <ToggleRight size={24} className="text-emerald-500"/> : <ToggleLeft size={24} className="text-slate-400"/>}
                    <div className="flex flex-col">
                      <span className={`text-sm font-black ${formData.isPayrollSync ? 'text-emerald-700' : 'text-slate-600'}`}>{formData.isPayrollSync ? '급여 자동 연동 (ON)' : '연동 안함 (OFF)'}</span>
                      <span className="text-[10px] font-bold text-slate-500">{t.descPayrollSync}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 시간 계산 영역 */}
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-black text-indigo-700">{t.lblWorkDate}</label>
                    <input 
                      type="date" value={formData.workDate} onChange={e => setFormData({...formData, workDate: e.target.value})} 
                      className="w-full px-4 py-2.5 bg-white border border-indigo-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm" 
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-black text-indigo-700">{t.lblStartTime}</label>
                    <input 
                      type="time" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} 
                      className="w-full px-4 py-2.5 bg-white border border-indigo-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm" 
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-black text-indigo-700">{t.lblEndTime}</label>
                    <input 
                      type="time" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} 
                      className="w-full px-4 py-2.5 bg-white border border-indigo-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm" 
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-indigo-200/50">
                  <span className="text-sm font-black text-indigo-800">{t.lblTotalHours}</span>
                  <span className="text-2xl font-black text-indigo-600">{calculatedHours.toFixed(1)} <span className="text-sm font-bold">Hr</span></span>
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

              <div className="flex flex-col gap-1.5 flex-1 bg-white p-5 rounded-xl border border-slate-200 shadow-sm min-h-[150px]">
                <label className="text-sm font-black text-slate-800 flex items-center gap-2 mb-2"><MessageSquare size={16} className="text-indigo-600"/> {t.lblReason}</label>
                <textarea 
                  value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})}
                  className="w-full flex-1 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white resize-none leading-relaxed"
                  placeholder="연장/특근에 대한 상세 업무 계획 및 사유를 작성하세요."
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
              <button onClick={() => handleSaveRequest(false)} className="px-5 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-black shadow-sm flex items-center gap-2">
                <Save size={16}/> {t.btnTempSave}
              </button>
              <button onClick={() => handleSaveRequest(true)} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Send size={16}/> {t.btnSubmit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 상세 보기 및 결재 처리 모달 */}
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
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${viewModal.request.workType === 'OVERTIME' ? 'bg-indigo-100 text-indigo-700' : 'bg-rose-100 text-rose-700'}`}>
                        {getTypeLabel(viewModal.request.workType)}
                      </span>
                      {viewModal.request.isPayrollSync && (
                        <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                          <Coins size={12}/> 급여 자동 연동
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-black text-slate-900 leading-tight">
                      <User size={18} className="text-slate-400 inline mr-1 -mt-1"/> 
                      {viewModal.request.requester.name} {viewModal.request.requester.jobTitle}
                    </h3>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-black tracking-wider ${getStatusUI(viewModal.request.status).bg} ${getStatusUI(viewModal.request.status).text}`}>
                    {getStatusUI(viewModal.request.status).label}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-6 text-sm bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">문서번호</span> <span className="font-mono font-bold text-slate-700">{viewModal.request.docNo}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">소속 부서</span> <span className="font-bold text-slate-700">{viewModal.request.requester.department}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">근무 일시</span> <span className="font-bold text-slate-700">{viewModal.request.workDate} {viewModal.request.startTime}~{viewModal.request.endTime}</span></div>
                  <div className="flex flex-col gap-1"><span className="text-slate-400 font-bold text-[10px] uppercase">총 연장 시간</span> <span className="font-black text-indigo-600">{viewModal.request.totalHours.toFixed(1)} Hr</span></div>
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
                    <span className="text-[11px] font-black text-slate-800">{viewModal.request.requester.name}</span>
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

              {/* 상세 사유 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm min-h-[150px]">
                <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><MessageSquare size={16} className="text-indigo-600"/> 상세 사유</h4>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium text-slate-800 whitespace-pre-wrap leading-relaxed min-h-[100px]">
                  {viewModal.request.reason}
                </div>
              </div>

              {/* 💡 첨부 파일 목록 뷰 */}
              {viewModal.request.attachments && viewModal.request.attachments.length > 0 && (
                <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                  <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><Paperclip size={16} className="text-indigo-600"/> {t.lblAttachments}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {viewModal.request.attachments.map(att => (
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
              <button onClick={() => setViewModal({ isOpen: false, request: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">닫기</button>
              
              {viewModal.request.status === 'PENDING' && (
                <>
                  <button onClick={() => handleApproval(viewModal.request!.id, false)} className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <XCircle size={16}/> 반려 처리
                  </button>
                  <button onClick={() => handleApproval(viewModal.request!.id, true)} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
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