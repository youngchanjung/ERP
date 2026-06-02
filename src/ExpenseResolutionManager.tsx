import React, { useState, useMemo } from 'react';
import { 
  Receipt, Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Clock, Save, Eye, 
  Calendar, DollarSign, FileText, Trash2, 
  Send, CheckCheck, X, User, CreditCard,
  UserPlus, ArrowRight, Paperclip, UploadCloud, File as FileIcon, Wallet, FileCheck
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '지출결의서 (Expense Resolution)', desc: '지출 내역을 결재받고, 승인된 내역에 대해 재무팀에서 대금 지급 및 정산을 처리합니다.',
    searchPlaceholder: '문서 제목, 기안자, 문서 번호 검색',
    btnExport: '목록 다운로드', btnNewDraft: '신규 지출결의서 작성',
    
    kpiTotal: '전체 결의 건', kpiPending: '결재 진행 중', 
    kpiSettled: '최종 정산 완료', kpiTotalAmount: '당월 지급 완료액',
    
    colDocNo: '문서 번호', colDrafter: '기안자 (부서)', colTitle: '지출결의 제목', 
    colDate: '기안 일자', colApprovers: '결재선 (진행도)', colAmount: '청구 총액', colStatus: '진행 상태', colAction: '관리',
    
    statusDraft: '임시 저장', statusPending: '결재 대기', statusApproved: '결재 완료(미지급)', statusSettled: '정산/지급 완료', statusRejected: '반려',
    filterAll: '모든 상태',
    
    btnView: '상세 보기', btnApprove: '결재 승인', btnReject: '결재 반려', btnSettle: '정산 및 지급 처리',
    
    // Modal
    modalNewTitle: '지출결의서 작성', modalViewTitle: '지출결의서 상세 및 결재 현황',
    lblDocTitle: '지출결의 제목', lblApprover: '결재자 다수 지정 (결재선)', btnAddApprover: '결재자 추가',
    lblNote: '전체 적요 및 비고',
    
    secExpenses: '상세 지출 내역 (영수증 건별)', btnAddExpense: '항목 추가',
    colExpDate: '사용 일자', colExpAccount: '계정과목', colExpDesc: '사용처 및 적요', 
    colExpMethod: '결제 수단', colExpAmount: '금액 (원)',
    
    accMeal: '복리후생비(식대)', accTransport: '여비교통비', accSupply: '소모품비', 
    accEntertain: '접대비', accOther: '지급수수료/기타',
    
    payCorpCard: '법인카드', payPersonalCard: '개인카드', payCash: '현금', payTransfer: '계좌이체(세금계산서)',
    
    lblAttachments: '증빙 파일 첨부 (영수증, 견적서, 세금계산서 등)', btnAddFile: '파일 추가', msgNoFiles: '첨부된 증빙 자료가 없습니다.',
    
    btnCancel: '취소', btnTempSave: '임시 저장', btnSubmit: '결재 상신',
    
    alertMissing: '제목, 1명 이상의 결재자, 그리고 최소 1건의 지출 내역을 입력해 주세요.',
    alertApproverDup: '이미 결재선에 추가된 사용자입니다.',
    alertTempSaved: '임시 저장되었습니다.',
    alertSubmitted: '결재 상신이 완료되었습니다.',
    alertApproved: '지출결의가 승인되었습니다. (재무팀 정산 대기 상태)',
    alertSettled: '해당 지출결의의 대금 지급 및 정산이 최종 완료되었습니다.',
    alertRejected: '지출결의가 반려되었습니다.'
  },
  EN: { 
    title: 'Expense Resolution', desc: 'Approve expenses and let the finance team process final reimbursements and payments.',
    searchPlaceholder: 'Search title, drafter, doc no',
    btnExport: 'Export List', btnNewDraft: 'New Resolution',
    
    kpiTotal: 'Total Requests', kpiPending: 'In Progress', 
    kpiSettled: 'Fully Settled', kpiTotalAmount: 'Monthly Paid Total',
    
    colDocNo: 'Doc No.', colDrafter: 'Drafter (Dept)', colTitle: 'Title', 
    colDate: 'Date', colApprovers: 'Approval Line', colAmount: 'Total Amount', colStatus: 'Status', colAction: 'Actions',
    
    statusDraft: 'Draft', statusPending: 'Pending', statusApproved: 'Approved (Unpaid)', statusSettled: 'Settled/Paid', statusRejected: 'Rejected',
    filterAll: 'All Statuses',
    
    btnView: 'View', btnApprove: 'Approve Request', btnReject: 'Reject', btnSettle: 'Process Settlement',
    
    modalNewTitle: 'Create Expense Resolution', modalViewTitle: 'Expense Resolution Details & Approvals',
    lblDocTitle: 'Title', lblApprover: 'Assign Approvers (Line)', btnAddApprover: 'Add Approver',
    lblNote: 'Overall Remarks',
    
    secExpenses: 'Expense Item Details', btnAddExpense: 'Add Item',
    colExpDate: 'Date', colExpAccount: 'Account', colExpDesc: 'Description/Vendor', 
    colExpMethod: 'Payment Method', colExpAmount: 'Amount',
    
    accMeal: 'Meals/Welfare', accTransport: 'Transport', accSupply: 'Supplies', 
    accEntertain: 'Entertainment', accOther: 'Fees/Others',
    
    payCorpCard: 'Corp Card', payPersonalCard: 'Personal Card', payCash: 'Cash', payTransfer: 'Bank Transfer',
    
    lblAttachments: 'Attachments (Receipts, Invoices)', btnAddFile: 'Add File', msgNoFiles: 'No attachments.',
    
    btnCancel: 'Cancel', btnTempSave: 'Save Draft', btnSubmit: 'Submit',
    
    alertMissing: 'Please enter a title, at least one approver, and one expense item.',
    alertApproverDup: 'User is already in the approval line.',
    alertTempSaved: 'Saved as draft.',
    alertSubmitted: 'Submitted for approval.',
    alertApproved: 'Resolution approved. Pending finance settlement.',
    alertSettled: 'Expense has been fully settled and paid.',
    alertRejected: 'Resolution rejected.'
  },
  VN: { 
    title: 'Nghị quyết Chi phí (Expense Resolution)', desc: 'Phê duyệt chi phí và xử lý thanh toán/quyết toán cuối cùng bởi nhóm tài chính.',
    searchPlaceholder: 'Tìm tiêu đề, người lập, số tài liệu',
    btnExport: 'Xuất Danh sách', btnNewDraft: 'Nghị quyết Mới',
    
    kpiTotal: 'Tổng Yêu cầu', kpiPending: 'Đang xử lý', 
    kpiSettled: 'Đã thanh toán', kpiTotalAmount: 'Tổng Chi đã trả Tháng',
    
    colDocNo: 'Số Tài liệu', colDrafter: 'Người lập (Phòng)', colTitle: 'Tiêu đề', 
    colDate: 'Ngày', colApprovers: 'Tuyến Phê duyệt', colAmount: 'Tổng Tiền', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusDraft: 'Bản nháp', statusPending: 'Chờ duyệt', statusApproved: 'Đã duyệt (Chưa TT)', statusSettled: 'Đã thanh toán', statusRejected: 'Bị từ chối',
    filterAll: 'Tất cả trạng thái',
    
    btnView: 'Xem', btnApprove: 'Duyệt Yêu cầu', btnReject: 'Từ chối', btnSettle: 'Xử lý Quyết toán',
    
    modalNewTitle: 'Tạo Nghị quyết Chi phí', modalViewTitle: 'Chi tiết & Tuyến duyệt',
    lblDocTitle: 'Tiêu đề', lblApprover: 'Chỉ định Người duyệt (Tuyến)', btnAddApprover: 'Thêm Ng.duyệt',
    lblNote: 'Ghi chú chung',
    
    secExpenses: 'Chi tiết Hạng mục', btnAddExpense: 'Thêm Hạng mục',
    colExpDate: 'Ngày', colExpAccount: 'Tài khoản', colExpDesc: 'Mô tả/Nhà cung cấp', 
    colExpMethod: 'P.Thức T.Toán', colExpAmount: 'Số tiền',
    
    accMeal: 'Ăn uống/Phúc lợi', accTransport: 'Đi lại', accSupply: 'Vật tư', 
    accEntertain: 'Tiếp khách', accOther: 'Phí/Khác',
    
    payCorpCard: 'Thẻ Công ty', payPersonalCard: 'Thẻ Cá nhân', payCash: 'Tiền mặt', payTransfer: 'Chuyển khoản',
    
    lblAttachments: 'Tệp đính kèm (Biên lai, Hóa đơn)', btnAddFile: 'Thêm tệp', msgNoFiles: 'Không có tệp đính kèm.',
    
    btnCancel: 'Hủy bỏ', btnTempSave: 'Lưu Nháp', btnSubmit: 'Trình duyệt',
    
    alertMissing: 'Vui lòng nhập tiêu đề, người duyệt và ít nhất một hạng mục chi phí.',
    alertApproverDup: 'Người dùng đã có trong tuyến phê duyệt.',
    alertTempSaved: 'Đã lưu bản nháp.',
    alertSubmitted: 'Đã trình phê duyệt.',
    alertApproved: 'Đã phê duyệt. Đang chờ tài chính thanh toán.',
    alertSettled: 'Chi phí đã được quyết toán và thanh toán.',
    alertRejected: 'Yêu cầu bị từ chối.'
  }
};

type DraftStatus = 'DRAFT' | 'PENDING' | 'APPROVED' | 'SETTLED' | 'REJECTED';
type AccountCategory = 'MEAL' | 'TRANSPORT' | 'SUPPLY' | 'ENTERTAIN' | 'OTHER';
type PaymentMethod = 'CORP_CARD' | 'PERSONAL_CARD' | 'CASH' | 'TRANSFER';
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

interface ExpenseItem {
  id: string;
  date: string;
  account: AccountCategory;
  description: string;
  method: PaymentMethod;
  amount: number;
}

interface ExpenseResolution {
  id: string;
  docNo: string;
  drafter: Employee;
  title: string;
  date: string;
  status: DraftStatus;
  approvers: ApproverInfo[];
  note: string;
  expenses: ExpenseItem[];
  attachments: Attachment[];
  totalAmount: number;
}

const EMPLOYEES: Employee[] = [
  { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사' },
  { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무' },
  { empId: 'E-003', name: '박생산', department: '생산본부', jobTitle: '공장장' },
  { empId: 'E-004', name: '최재무', department: '재무/회계팀', jobTitle: '팀장' },
  { empId: 'E-005', name: '정인사', department: '인사/총무팀', jobTitle: '팀장' },
];

const currentSessionUser: Employee = { empId: 'E-999', name: '이인사', department: '경영지원부', jobTitle: '대리' };

const initialData: ExpenseResolution[] = [
  { 
    id: 'ER-001', docNo: 'EXP-2606-033', drafter: currentSessionUser, 
    title: '6월 본사 탕비실 비품 및 소모품 구매 결의', date: '2026-06-03', status: 'PENDING', 
    note: '본사 사무실 및 탕비실 커피, A4 용지 등 소모품 일괄 구매 건입니다.',
    approvers: [
      { empId: 'E-004', name: '최재무', department: '재무/회계팀', jobTitle: '팀장', status: 'APPROVED', approveDate: '2026-06-04 09:30' },
      { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무', status: 'WAITING' },
    ],
    expenses: [
      { id: 'E1', date: '2026-06-02', account: 'SUPPLY', description: 'A4용지 및 복합기 토너 (알파문구)', method: 'CORP_CARD', amount: 155000 },
      { id: 'E2', date: '2026-06-03', account: 'SUPPLY', description: '탕비실 커피 및 다과 (이마트)', method: 'CORP_CARD', amount: 230000 }
    ], 
    attachments: [
      { id: 'A1', name: '알파문구_영수증.jpg', size: 245000 },
      { id: 'A2', name: '이마트_법인카드_매출전표.pdf', size: 1048576 * 1.5 }
    ],
    totalAmount: 385000
  },
  { 
    id: 'ER-002', docNo: 'EXP-2605-188', drafter: { empId: 'E-101', name: '강영업', department: '영업부', jobTitle: '과장' }, 
    title: '베트남 북부 지역 신규 고객사 영업 미팅 접대비', date: '2026-05-28', status: 'APPROVED', 
    note: '신규 프로젝트 수주를 위한 고객사 임원진 만찬.',
    approvers: [
      { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무', status: 'APPROVED', approveDate: '2026-05-30 11:20' }
    ],
    expenses: [
      { id: 'E3', date: '2026-05-27', account: 'ENTERTAIN', description: '고객사 만찬 (하노이 한식당)', method: 'PERSONAL_CARD', amount: 450000 },
      { id: 'E4', date: '2026-05-28', account: 'TRANSPORT', description: '고객사 방문 택시비', method: 'CASH', amount: 35000 }
    ], 
    attachments: [],
    totalAmount: 485000
  },
  { 
    id: 'ER-003', docNo: 'EXP-2605-150', drafter: { empId: 'E-003', name: '박생산', department: '생산본부', jobTitle: '공장장' }, 
    title: '1분기 우수 사원 포상금 지급 품의', date: '2026-05-10', status: 'SETTLED', 
    note: '공정 개선 우수 사원 3명 포상금 현금 지급.',
    approvers: [
      { empId: 'E-001', name: '김대표', department: '경영진', jobTitle: '대표이사', status: 'APPROVED', approveDate: '2026-05-12 10:00' }
    ],
    expenses: [
      { id: 'E5', date: '2026-05-10', account: 'OTHER', description: '우수사원 포상금', method: 'TRANSFER', amount: 1500000 },
    ], 
    attachments: [],
    totalAmount: 1500000
  },
];

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

export default function ExpenseResolutionManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | DraftStatus>('All');
  const [records, setRecords] = useState<ExpenseResolution[]>(initialData);

  // 모달 상태
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; resolution: ExpenseResolution | null }>({ isOpen: false, resolution: null });

  // 폼 상태
  const [formData, setFormData] = useState({
    title: '', note: '', 
    approvers: [] as Employee[],
    expenses: [] as ExpenseItem[],
    attachments: [] as File[]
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
    const settled = records.filter(r => r.status === 'SETTLED');
    const totalAmount = settled.reduce((sum, item) => sum + item.totalAmount, 0); 
    return {
      total: records.length,
      pending: records.filter(r => r.status === 'PENDING').length,
      settled: settled.length,
      totalAmount
    };
  }, [records]);

  // 경비 총액 자동 계산
  const currentTotalAmount = useMemo(() => {
    return formData.expenses.reduce((sum, exp) => sum + (Number(exp.amount) || 0), 0);
  }, [formData.expenses]);

  const getStatusUI = (status: DraftStatus) => {
    switch(status) {
      case 'DRAFT': return { bg: 'bg-slate-100', text: 'text-slate-600', icon: Save, label: t.statusDraft };
      case 'PENDING': return { bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock, label: t.statusPending, pulse: true };
      case 'APPROVED': return { bg: 'bg-blue-100', text: 'text-blue-700', icon: CheckCircle, label: t.statusApproved };
      case 'SETTLED': return { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCheck, label: t.statusSettled };
      case 'REJECTED': return { bg: 'bg-rose-100', text: 'text-rose-700', icon: XCircle, label: t.statusRejected };
    }
  };

  const getAccountLabel = (acc: AccountCategory) => {
    switch(acc) {
      case 'MEAL': return t.accMeal;
      case 'TRANSPORT': return t.accTransport;
      case 'SUPPLY': return t.accSupply;
      case 'ENTERTAIN': return t.accEntertain;
      case 'OTHER': return t.accOther;
    }
  };

  const getMethodLabel = (method: PaymentMethod) => {
    switch(method) {
      case 'CORP_CARD': return t.payCorpCard;
      case 'PERSONAL_CARD': return t.payPersonalCard;
      case 'CASH': return t.payCash;
      case 'TRANSFER': return t.payTransfer;
    }
  };

  // 탐색기 기반 엑셀 다운로드
  const handleExport = async () => {
    let csvContent = '\uFEFF문서번호,기안자,제목,기안일자,상태,총금액\n';
    processedData.forEach(r => {
      csvContent += `"${r.docNo}","${r.drafter.name}","${r.title}","${r.date}","${r.status}",${r.totalAmount}\n`;
    });
    const exportFileName = `Expense_Resolution_${new Date().toISOString().split('T')[0]}.csv`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: exportFileName,
          types: [{ description: 'Excel (CSV)', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
        link.download = exportFileName; link.click();
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error('Export failed:', err);
    }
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

  // 경비 내역 관련 로직
  const handleAddExpense = () => {
    setFormData(prev => ({
      ...prev,
      expenses: [...prev.expenses, { 
        id: `E-${Date.now()}`, date: new Date().toISOString().split('T')[0], 
        account: 'MEAL', description: '', method: 'CORP_CARD', amount: 0 
      }]
    }));
  };
  const handleRemoveExpense = (id: string) => {
    setFormData(prev => ({ ...prev, expenses: prev.expenses.filter(e => e.id !== id) }));
  };
  const handleUpdateExpense = (id: string, field: keyof ExpenseItem, value: string | number) => {
    setFormData(prev => ({ ...prev, expenses: prev.expenses.map(e => e.id === id ? { ...e, [field]: value } : e) }));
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

  // 결의서 작성 저장
  const handleSaveDraft = (isSubmit: boolean) => {
    if (!formData.title || formData.expenses.length === 0 || (isSubmit && formData.approvers.length === 0)) {
      alert(t.alertMissing); return;
    }

    const approverInfos: ApproverInfo[] = formData.approvers.map(emp => ({ ...emp, status: 'WAITING' }));
    const mockAttachments: Attachment[] = formData.attachments.map((f, idx) => ({ id: `ATT-${Date.now()}-${idx}`, name: f.name, size: f.size }));

    const newResolution: ExpenseResolution = {
      id: `ER-${Date.now()}`,
      docNo: `EXP-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth()+1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      drafter: currentSessionUser, department: currentSessionUser.department,
      title: formData.title, date: new Date().toISOString().split('T')[0],
      approvers: approverInfos, note: formData.note, expenses: formData.expenses, attachments: mockAttachments, 
      totalAmount: currentTotalAmount, status: isSubmit ? 'PENDING' : 'DRAFT'
    };

    setRecords([newResolution, ...records]);
    setIsNewModalOpen(false);
    setFormData({ title: '', note: '', approvers: [], expenses: [], attachments: [] });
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
    setViewModal({ isOpen: false, resolution: null });
    alert(isApprove ? t.alertApproved : t.alertRejected);
  };

  // 정산 처리 완료 (2단계)
  const handleSettle = (id: string) => {
    setRecords(records.map(r => r.id === id ? { ...r, status: 'SETTLED' } : r));
    setViewModal({ isOpen: false, resolution: null });
    alert(t.alertSettled);
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><Receipt size={28}/></div>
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
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-emerald-600 flex items-center gap-1.5 mb-2 relative z-10"><CheckCheck size={14}/> {t.kpiSettled}</p>
          <p className="text-3xl font-black text-emerald-700 relative z-10">{stats.settled} <span className="text-base font-bold text-emerald-500">건</span></p>
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-slate-300 flex items-center gap-1.5 mb-2 relative z-10"><Wallet size={14}/> {t.kpiTotalAmount}</p>
          <p className="text-2xl font-black text-white relative z-10 truncate">₩{stats.totalAmount.toLocaleString()}</p>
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
              <option value="SETTLED">{t.statusSettled}</option>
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
                <th className="p-4 w-40">{t.colDrafter}</th>
                <th className="p-4 w-[320px]">{t.colTitle}</th>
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
                  <tr key={item.id} className="transition-colors hover:bg-slate-50 cursor-pointer" onClick={() => setViewModal({ isOpen: true, resolution: item })}>
                    <td className="p-4 pl-6"><span className="font-bold text-slate-500 text-xs">{item.docNo}</span></td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-slate-900 flex items-center gap-1"><User size={12} className="text-slate-400"/> {item.drafter.name}</span>
                        <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded w-fit mt-0.5">{item.drafter.department}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <p className="font-black text-slate-800 hover:text-indigo-600 transition-colors truncate max-w-[300px]">
                          {item.title}
                        </p>
                        {hasAttachments && <span className="flex items-center gap-0.5 w-fit text-[9px] font-black text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100"><Paperclip size={10}/> 증빙 첨부</span>}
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
                            <span className="text-[10px] text-indigo-500 font-black">({approvedApps}/{totalApps})</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                            <div className="h-full bg-emerald-400 transition-all" style={{ width: `${(approvedApps/totalApps)*100}%` }}></div>
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-right font-black text-indigo-700">₩{item.totalAmount.toLocaleString()}</td>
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
          <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Receipt size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 1. 지출결의 개요 입력 */}
              <div className="grid grid-cols-1 gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblDocTitle}</label>
                  <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors" placeholder="예: 6월 본사 사무용품 및 탕비실 비품 구매 건"/>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblNote}</label>
                  <textarea rows={2} value={formData.note} onChange={e => setFormData({...formData, note: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white resize-none" placeholder="지출에 대한 전체적인 사유나 비고를 작성하세요."/>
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

              {/* 2. 지출 상세 항목 동적 폼 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><CreditCard size={16} className="text-indigo-600"/> {t.secExpenses}</h3>
                  <button onClick={handleAddExpense} className="flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg text-[11px] font-black transition-colors border border-indigo-200">
                    <Plus size={14}/> {t.btnAddExpense}
                  </button>
                </div>

                {formData.expenses.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                    <p className="text-sm font-bold">등록된 지출 내역이 없습니다. 항목 추가 버튼을 눌러주세요.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <div className="hidden md:grid grid-cols-12 gap-2 text-[10px] font-black text-slate-400 uppercase px-2 pb-1 border-b border-slate-100">
                      <div className="col-span-2">{t.colExpDate}</div>
                      <div className="col-span-2">{t.colExpAccount}</div>
                      <div className="col-span-3">{t.colExpDesc}</div>
                      <div className="col-span-2">{t.colExpMethod}</div>
                      <div className="col-span-2 text-right">{t.colExpAmount}</div>
                      <div className="col-span-1"></div>
                    </div>
                    {formData.expenses.map((exp) => (
                      <div key={exp.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center bg-slate-50 p-2 rounded-lg border border-slate-200">
                        <input type="date" value={exp.date} onChange={e => handleUpdateExpense(exp.id, 'date', e.target.value)} className="col-span-1 md:col-span-2 px-2 py-1.5 bg-white border border-slate-300 rounded text-xs font-bold focus:outline-none focus:border-indigo-500 w-full"/>
                        <select value={exp.account} onChange={e => handleUpdateExpense(exp.id, 'account', e.target.value)} className="col-span-1 md:col-span-2 px-2 py-1.5 bg-white border border-slate-300 rounded text-xs font-bold focus:outline-none focus:border-indigo-500 w-full">
                          <option value="MEAL">{t.accMeal}</option>
                          <option value="TRANSPORT">{t.accTransport}</option>
                          <option value="SUPPLY">{t.accSupply}</option>
                          <option value="ENTERTAIN">{t.accEntertain}</option>
                          <option value="OTHER">{t.accOther}</option>
                        </select>
                        <input type="text" placeholder="적요 및 사용처" value={exp.description} onChange={e => handleUpdateExpense(exp.id, 'description', e.target.value)} className="col-span-1 md:col-span-3 px-2 py-1.5 bg-white border border-slate-300 rounded text-xs font-bold focus:outline-none focus:border-indigo-500 w-full"/>
                        <select value={exp.method} onChange={e => handleUpdateExpense(exp.id, 'method', e.target.value)} className="col-span-1 md:col-span-2 px-2 py-1.5 bg-white border border-slate-300 rounded text-xs font-bold focus:outline-none focus:border-indigo-500 w-full">
                          <option value="CORP_CARD">{t.payCorpCard}</option>
                          <option value="PERSONAL_CARD">{t.payPersonalCard}</option>
                          <option value="CASH">{t.payCash}</option>
                          <option value="TRANSFER">{t.payTransfer}</option>
                        </select>
                        <div className="col-span-1 md:col-span-2 flex items-center gap-1 bg-white border border-slate-300 rounded px-2 overflow-hidden focus-within:border-indigo-500">
                          <span className="text-xs font-black text-slate-400">₩</span>
                          <input type="number" min="0" value={exp.amount || ''} onChange={e => handleUpdateExpense(exp.id, 'amount', Number(e.target.value))} className="w-full py-1.5 text-sm font-black text-right outline-none text-indigo-700 bg-transparent"/>
                        </div>
                        <button onClick={() => handleRemoveExpense(exp.id)} className="col-span-1 flex justify-center p-1.5 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"><Trash2 size={16}/></button>
                      </div>
                    ))}
                    
                    <div className="flex justify-end items-center gap-4 pt-4 mt-2 border-t border-slate-200">
                      <span className="text-sm font-black text-slate-600">총 지출 청구 금액:</span>
                      <span className="text-2xl font-black text-indigo-600 tracking-tight">₩{currentTotalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 💡 첨부 파일 영역 */}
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

      {/* 💡 상세 내역 및 결재 모달 */}
      {viewModal.isOpen && viewModal.resolution && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Eye size={20}/> {t.modalViewTitle}</h2>
              <button onClick={() => setViewModal({ isOpen: false, resolution: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              {/* 요약 정보 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-black text-slate-900 leading-tight">{viewModal.resolution.title}</h3>
                    <div className="flex gap-2 items-center text-sm font-bold text-slate-500 mt-1">
                      <span><User size={12} className="inline mr-0.5" />{viewModal.resolution.drafter.name} ({viewModal.resolution.drafter.department})</span>
                      <span>|</span>
                      <span>{viewModal.resolution.docNo}</span>
                      <span>|</span>
                      <span>{viewModal.resolution.date}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-black tracking-wider ${getStatusUI(viewModal.resolution.status).bg} ${getStatusUI(viewModal.resolution.status).text}`}>
                    {getStatusUI(viewModal.resolution.status).label}
                  </span>
                </div>
                
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex flex-col gap-3 text-sm">
                  <div className="flex items-start gap-4">
                    <span className="w-20 shrink-0 text-[10px] font-black text-slate-400 uppercase tracking-wider">전체 비고</span>
                    <span className="font-bold text-slate-800 whitespace-pre-wrap">{viewModal.resolution.note || '특이사항 없음'}</span>
                  </div>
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
                    <span className="text-[11px] font-black text-slate-800">{viewModal.resolution.drafter.name}</span>
                  </div>

                  {viewModal.resolution.approvers.map((app, idx) => {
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

              {/* 지출 내역 테이블 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 mb-4 border-b border-slate-100 pb-2"><CreditCard size={16} className="text-indigo-600"/> {t.secExpenses}</h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse mb-4 min-w-[700px]">
                    <thead className="bg-slate-50 text-[10px] font-black text-slate-500 uppercase border-y border-slate-200">
                      <tr>
                        <th className="p-2 w-28">{t.colExpDate}</th>
                        <th className="p-2 w-32">{t.colExpAccount}</th>
                        <th className="p-2">{t.colExpDesc}</th>
                        <th className="p-2 w-36 text-center">{t.colExpMethod}</th>
                        <th className="p-2 text-right w-36">{t.colExpAmount}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {viewModal.resolution.expenses.map(exp => (
                        <tr key={exp.id}>
                          <td className="p-2 font-bold text-slate-600">{exp.date}</td>
                          <td className="p-2">
                            <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[10px] font-black">{getAccountLabel(exp.account)}</span>
                          </td>
                          <td className="p-2 font-bold text-slate-800">{exp.description}</td>
                          <td className="p-2 text-center text-xs font-bold text-slate-500">{getMethodLabel(exp.method)}</td>
                          <td className="p-2 text-right font-black text-slate-700">₩{exp.amount.toLocaleString()}</td>
                        </tr>
                      ))}
                      {viewModal.resolution.expenses.length === 0 && (
                        <tr><td colSpan={5} className="p-4 text-center text-xs font-bold text-slate-400">내역 없음</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
                
                <div className="flex justify-end items-center gap-4 pt-2">
                  <span className="text-sm font-black text-slate-600">총 지급 요청액:</span>
                  <span className="text-2xl font-black text-indigo-600 tracking-tight">₩{viewModal.resolution.totalAmount.toLocaleString()}</span>
                </div>
              </div>

              {/* 💡 첨부 파일 목록 뷰 */}
              {viewModal.resolution.attachments && viewModal.resolution.attachments.length > 0 && (
                <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                  <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><Paperclip size={16} className="text-indigo-600"/> {t.lblAttachments}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {viewModal.resolution.attachments.map(att => (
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

            {/* 결재 권한 및 정산 처리 버튼 */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setViewModal({ isOpen: false, resolution: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">닫기</button>
              
              {viewModal.resolution.status === 'PENDING' && (
                <>
                  <button onClick={() => handleApproval(viewModal.resolution!.id, false)} className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <XCircle size={16}/> {t.btnReject}
                  </button>
                  <button onClick={() => handleApproval(viewModal.resolution!.id, true)} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                    <CheckCircle size={16}/> {t.btnApprove}
                  </button>
                </>
              )}
              
              {/* 💡 결재는 완료되었으나 정산이 아직 안 된 경우 재무팀에서 정산 처리 */}
              {viewModal.resolution.status === 'APPROVED' && (
                <button onClick={() => handleSettle(viewModal.resolution!.id)} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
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