import React, { useState, useMemo } from 'react';
import { 
  Landmark, Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Clock, Save, Eye, 
  Calendar, DollarSign, FileText, Trash2, 
  Send, CheckCheck, X, User, Building2,
  PieChart, ArrowRight, Wallet, Microscope, 
  Receipt, FileCheck, Layers
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '정부 R&D 예산 및 정산 관리 (rERP)', desc: '정부/국책 연구개발 과제의 예산을 비목별로 관리하고 RCMS/IRIS와 연계하여 연구비를 집행/정산합니다.',
    searchPlaceholder: '과제번호, 과제명, 주관부처 검색',
    btnExport: '목록 다운로드', btnNewProject: '신규 과제/예산 등록',
    
    kpiTotal: '수행 중인 과제 수', kpiTotalBudget: '총 정부지원금(예산)', 
    kpiExecuted: '총 집행 완료액', kpiExecutionRate: '평균 집행률',
    
    colPrjNo: '과제 번호 (IRIS)', colAgency: '주관부처 / 전문기관', colProject: '과제명 및 연구책임자', 
    colPeriod: '수행 기간', colBudget: '총 예산액 (원)', colRate: '집행률', colStatus: '상태', colAction: '관리',
    
    statusPlan: '협약/계획', statusExecuting: '집행 중', statusSettled: '정산 완료',
    filterAll: '모든 상태',
    
    btnView: '상세 및 예산 현황', btnExecute: '연구비 집행 등록',
    
    // Modal: New Project
    modalNewTitle: '신규 정부 R&D 과제 등록 (협약)',
    lblPrjNo: '과제 고유번호', lblPrjName: '과제명', lblAgency: '주관부처 (예: 산업통상자원부)',
    lblLeader: '연구책임자 (PI)', lblPeriod: '과제 수행 기간',
    secBudget: '비목별 예산 편성 (단위: 원)',
    catLabor: '인건비', catEquip: '연구시설/장비/재료비', catActivity: '연구활동비', catAllowance: '연구수당', catIndirect: '간접비',
    
    // Modal: Execution
    modalExecTitle: '연구비 집행 등록 (RCMS 연동)',
    lblExecDate: '집행/결제 일자', lblExecCat: '집행 비목', lblExecAmount: '집행 금액',
    lblExecDesc: '사용처 및 적요', lblExecMethod: '증빙/결제 수단',
    payCard: '연구비카드', payTax: '전자세금계산서', payTransfer: '계좌이체(인건비 등)',
    btnRcmsSend: 'RCMS 전송 및 집행',
    
    // Modal: View Details
    modalViewTitle: '과제 예산 현황 및 집행 내역 상세',
    secSummary: '예산 집행 요약', secHistory: '최근 집행 내역',
    colDate: '집행일', colDesc: '적요 (사용처)', colCat: '비목', colAmount: '금액',
    
    btnCancel: '취소', btnSave: '저장',
    
    alertMissing: '과제 정보 및 예산 금액을 정확히 입력해 주세요.',
    alertSaved: '신규 과제 및 예산 편성이 저장되었습니다.',
    alertExecMissing: '집행 비목, 금액, 일자, 적요를 확인해 주세요.',
    alertExecExceed: '예산 잔액을 초과하여 집행할 수 없습니다.',
    alertExecuted: '연구비 집행 등록 및 RCMS 전송이 완료되었습니다.'
  },
  EN: { 
    title: 'Gov R&D Budget & Settlement', desc: 'Manage government R&D project budgets by category and execute/settle funds via RCMS/IRIS integration.',
    searchPlaceholder: 'Search project no, title, agency',
    btnExport: 'Export List', btnNewProject: 'New Project/Budget',
    
    kpiTotal: 'Active Projects', kpiTotalBudget: 'Total Gov Funding', 
    kpiExecuted: 'Total Executed', kpiExecutionRate: 'Avg Execution Rate',
    
    colPrjNo: 'Project No.', colAgency: 'Funding Agency', colProject: 'Project Title & PI', 
    colPeriod: 'Period', colBudget: 'Total Budget', colRate: 'Execution Rate', colStatus: 'Status', colAction: 'Actions',
    
    statusPlan: 'Planned', statusExecuting: 'Executing', statusSettled: 'Settled',
    filterAll: 'All Statuses',
    
    btnView: 'Details & Budget', btnExecute: 'Execute Fund',
    
    // Modal: New Project
    modalNewTitle: 'Register New Gov R&D Project',
    lblPrjNo: 'Project ID', lblPrjName: 'Project Title', lblAgency: 'Funding Agency',
    lblLeader: 'Principal Investigator (PI)', lblPeriod: 'Project Period',
    secBudget: 'Budget Allocation by Category',
    catLabor: 'Labor Cost', catEquip: 'Equipment/Materials', catActivity: 'R&D Activities', catAllowance: 'R&D Allowance', catIndirect: 'Indirect Cost',
    
    // Modal: Execution
    modalExecTitle: 'Execute R&D Fund (RCMS Sync)',
    lblExecDate: 'Execution Date', lblExecCat: 'Budget Category', lblExecAmount: 'Amount',
    lblExecDesc: 'Description/Vendor', lblExecMethod: 'Payment Method',
    payCard: 'R&D Card', payTax: 'E-Tax Invoice', payTransfer: 'Bank Transfer',
    btnRcmsSend: 'Sync to RCMS & Execute',
    
    // Modal: View Details
    modalViewTitle: 'Project Budget Status & Execution History',
    secSummary: 'Budget Execution Summary', secHistory: 'Recent Execution History',
    colDate: 'Date', colDesc: 'Description', colCat: 'Category', colAmount: 'Amount',
    
    btnCancel: 'Cancel', btnSave: 'Save',
    
    alertMissing: 'Please fill in all project and budget information.',
    alertSaved: 'New project and budget allocation saved.',
    alertExecMissing: 'Please check the execution category, amount, date, and description.',
    alertExecExceed: 'Execution amount cannot exceed the remaining budget balance.',
    alertExecuted: 'Fund execution registered and synced to RCMS.'
  },
  VN: { 
    title: 'Quản lý NS & Quyết toán R&D Chính phủ', desc: 'Quản lý ngân sách dự án theo danh mục và giải ngân qua tích hợp RCMS/IRIS.',
    searchPlaceholder: 'Tìm số dự án, tiêu đề, cơ quan',
    btnExport: 'Xuất Danh sách', btnNewProject: 'Dự án/Ngân sách Mới',
    
    kpiTotal: 'Dự án Đang chạy', kpiTotalBudget: 'Tổng NS Chính phủ', 
    kpiExecuted: 'Tổng Giải ngân', kpiExecutionRate: 'Tỷ lệ Giải ngân TB',
    
    colPrjNo: 'Số Dự án', colAgency: 'Cơ quan Tài trợ', colProject: 'Tên Dự án & PI', 
    colPeriod: 'Thời gian', colBudget: 'Tổng NS', colRate: 'Tỷ lệ Giải ngân', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusPlan: 'Kế hoạch', statusExecuting: 'Đang giải ngân', statusSettled: 'Đã Quyết toán',
    filterAll: 'Tất cả trạng thái',
    
    btnView: 'Chi tiết & Ngân sách', btnExecute: 'Giải ngân NS',
    
    // Modal: New Project
    modalNewTitle: 'Đăng ký Dự án R&D Chính phủ Mới',
    lblPrjNo: 'Mã Dự án', lblPrjName: 'Tên Dự án', lblAgency: 'Cơ quan Tài trợ',
    lblLeader: 'Người Quản lý (PI)', lblPeriod: 'Thời gian Dự án',
    secBudget: 'Phân bổ Ngân sách theo Danh mục',
    catLabor: 'Chi phí Nhân công', catEquip: 'Thiết bị/Vật tư', catActivity: 'Hoạt động R&D', catAllowance: 'Phụ cấp R&D', catIndirect: 'Chi phí Gián tiếp',
    
    // Modal: Execution
    modalExecTitle: 'Giải ngân NS R&D (Đồng bộ RCMS)',
    lblExecDate: 'Ngày Giải ngân', lblExecCat: 'Danh mục NS', lblExecAmount: 'Số tiền',
    lblExecDesc: 'Mô tả/Nhà cung cấp', lblExecMethod: 'Phương thức TT',
    payCard: 'Thẻ R&D', payTax: 'Hóa đơn Điện tử', payTransfer: 'Chuyển khoản',
    btnRcmsSend: 'Đồng bộ RCMS & Giải ngân',
    
    // Modal: View Details
    modalViewTitle: 'Trạng thái Ngân sách & Lịch sử Giải ngân',
    secSummary: 'Tóm tắt Giải ngân NS', secHistory: 'Lịch sử Giải ngân Gần đây',
    colDate: 'Ngày', colDesc: 'Mô tả', colCat: 'Danh mục', colAmount: 'Số tiền',
    
    btnCancel: 'Hủy bỏ', btnSave: 'Lưu',
    
    alertMissing: 'Vui lòng điền đầy đủ thông tin dự án và ngân sách.',
    alertSaved: 'Đã lưu dự án mới và phân bổ ngân sách.',
    alertExecMissing: 'Vui lòng kiểm tra danh mục, số tiền, ngày và mô tả.',
    alertExecExceed: 'Số tiền giải ngân không được vượt quá số dư ngân sách.',
    alertExecuted: 'Đã đăng ký giải ngân và đồng bộ lên RCMS.'
  }
};

type PrjStatus = 'PLAN' | 'EXECUTING' | 'SETTLED';
type BudgetCategory = 'LABOR' | 'EQUIPMENT' | 'ACTIVITY' | 'ALLOWANCE' | 'INDIRECT';

interface FundHistory {
  id: string;
  date: string;
  category: BudgetCategory;
  amount: number;
  description: string;
  method: string;
}

interface Budget {
  category: BudgetCategory;
  allocated: number;
  executed: number;
}

interface GovProject {
  id: string;
  prjNo: string;
  title: string;
  agency: string;
  leader: string;
  startDate: string;
  endDate: string;
  status: PrjStatus;
  budgets: Budget[];
  history: FundHistory[];
  totalAllocated: number;
  totalExecuted: number;
}

const initialData: GovProject[] = [
  {
    id: 'GP-001', prjNo: 'RS-2026-0012345', title: '초정밀 비전 검사기기 핵심 모듈 국산화 기술 개발', 
    agency: '산업통상자원부 (KEIT)', leader: '박연구 소장', startDate: '2026-01-01', endDate: '2027-12-31', status: 'EXECUTING',
    budgets: [
      { category: 'LABOR', allocated: 250000000, executed: 125000000 },
      { category: 'EQUIPMENT', allocated: 400000000, executed: 350000000 },
      { category: 'ACTIVITY', allocated: 50000000, executed: 25000000 },
      { category: 'ALLOWANCE', allocated: 30000000, executed: 10000000 },
      { category: 'INDIRECT', allocated: 70000000, executed: 35000000 }
    ],
    totalAllocated: 800000000, totalExecuted: 545000000,
    history: [
      { id: 'H1', date: '2026-06-01', category: 'EQUIPMENT', amount: 45000000, description: '광학 렌즈 및 비전 센서 모듈 (세금계산서)', method: 'TAX' },
      { id: 'H2', date: '2026-05-25', category: 'LABOR', amount: 25000000, description: '5월 참여연구원 인건비 이체', method: 'TRANSFER' }
    ]
  },
  {
    id: 'GP-002', prjNo: 'RS-2026-0098765', title: '친환경 생분해성 패키징 신소재 상용화 연구', 
    agency: '중소벤처기업부 (TIPA)', leader: '최선임 수석', startDate: '2026-05-01', endDate: '2028-04-30', status: 'EXECUTING',
    budgets: [
      { category: 'LABOR', allocated: 150000000, executed: 15000000 },
      { category: 'EQUIPMENT', allocated: 200000000, executed: 50000000 },
      { category: 'ACTIVITY', allocated: 30000000, executed: 2000000 },
      { category: 'ALLOWANCE', allocated: 15000000, executed: 0 },
      { category: 'INDIRECT', allocated: 40000000, executed: 0 }
    ],
    totalAllocated: 435000000, totalExecuted: 67000000,
    history: [
      { id: 'H3', date: '2026-05-15', category: 'EQUIPMENT', amount: 50000000, description: '교반기 및 시약 재료비 (세금계산서)', method: 'TAX' }
    ]
  },
  {
    id: 'GP-003', prjNo: 'RS-2025-0045612', title: '배터리 팩 불량 검출을 위한 AI 알고리즘 개발', 
    agency: '과학기술정보통신부 (NRF)', leader: '이시스템 전무', startDate: '2025-03-01', endDate: '2026-02-28', status: 'SETTLED',
    budgets: [
      { category: 'LABOR', allocated: 100000000, executed: 100000000 },
      { category: 'EQUIPMENT', allocated: 50000000, executed: 50000000 },
      { category: 'ACTIVITY', allocated: 20000000, executed: 20000000 },
      { category: 'ALLOWANCE', allocated: 10000000, executed: 10000000 },
      { category: 'INDIRECT', allocated: 20000000, executed: 20000000 }
    ],
    totalAllocated: 200000000, totalExecuted: 200000000,
    history: [
      { id: 'H4', date: '2026-02-28', category: 'ALLOWANCE', amount: 10000000, description: '연구 종료에 따른 성과 수당 지급', method: 'TRANSFER' }
    ]
  }
];

export default function GovRndManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | PrjStatus>('All');
  const [records, setRecords] = useState<GovProject[]>(initialData);

  // 모달 상태
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [execModal, setExecModal] = useState<{ isOpen: boolean; project: GovProject | null }>({ isOpen: false, project: null });
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; project: GovProject | null }>({ isOpen: false, project: null });

  // 신규 과제 폼 상태
  const [formData, setFormData] = useState({
    prjNo: '', title: '', agency: '', leader: '', startDate: '', endDate: '',
    bgLabor: '', bgEquip: '', bgActivity: '', bgAllowance: '', bgIndirect: ''
  });

  // 집행 폼 상태
  const [execData, setExecData] = useState({
    date: new Date().toISOString().split('T')[0],
    category: 'EQUIPMENT' as BudgetCategory,
    amount: '',
    description: '',
    method: 'CARD'
  });

  const processedData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.prjNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.agency.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [searchTerm, filterStatus, records]);

  const stats = useMemo(() => {
    const totalProjects = records.length;
    const totalBudget = records.reduce((sum, r) => sum + r.totalAllocated, 0);
    const totalExecuted = records.reduce((sum, r) => sum + r.totalExecuted, 0);
    const avgRate = totalBudget === 0 ? 0 : (totalExecuted / totalBudget) * 100;
    return { totalProjects, totalBudget, totalExecuted, avgRate };
  }, [records]);

  const getStatusUI = (status: PrjStatus) => {
    switch(status) {
      case 'PLAN': return { bg: 'bg-slate-100', text: 'text-slate-600', icon: Save, label: t.statusPlan };
      case 'EXECUTING': return { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock, label: t.statusExecuting, pulse: true };
      case 'SETTLED': return { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCheck, label: t.statusSettled };
    }
  };

  const getCatLabel = (cat: BudgetCategory) => {
    switch(cat) {
      case 'LABOR': return t.catLabor;
      case 'EQUIPMENT': return t.catEquip;
      case 'ACTIVITY': return t.catActivity;
      case 'ALLOWANCE': return t.catAllowance;
      case 'INDIRECT': return t.catIndirect;
    }
  };

  const handleExport = () => {
    let csvContent = '\uFEFF과제번호,주관부처,과제명,연구책임자,수행기간,총예산,집행액,집행률,상태\n';
    processedData.forEach(r => {
      const rate = r.totalAllocated === 0 ? 0 : (r.totalExecuted / r.totalAllocated * 100).toFixed(1);
      csvContent += `"${r.prjNo}","${r.agency}","${r.title}","${r.leader}","${r.startDate}~${r.endDate}",${r.totalAllocated},${r.totalExecuted},${rate}%,"${r.status}"\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
    link.download = `Gov_Rnd_Projects_${new Date().toISOString().split('T')[0]}.csv`; link.click();
  };

  const handleNumChange = (val: string, setter: React.Dispatch<React.SetStateAction<any>>, field: string) => {
    setter((prev: any) => ({ ...prev, [field]: val.replace(/[^0-9]/g, '') }));
  };

  // 신규 과제 저장
  const handleSaveProject = () => {
    const l = Number(formData.bgLabor)||0;
    const e = Number(formData.bgEquip)||0;
    const a = Number(formData.bgActivity)||0;
    const al = Number(formData.bgAllowance)||0;
    const i = Number(formData.bgIndirect)||0;
    const total = l + e + a + al + i;

    if (!formData.prjNo || !formData.title || !formData.agency || !formData.leader || !formData.startDate || !formData.endDate || total <= 0) {
      alert(t.alertMissing); return;
    }

    const newPrj: GovProject = {
      id: `GP-${Date.now()}`,
      prjNo: formData.prjNo, title: formData.title, agency: formData.agency, leader: formData.leader,
      startDate: formData.startDate, endDate: formData.endDate, status: 'EXECUTING',
      budgets: [
        { category: 'LABOR', allocated: l, executed: 0 },
        { category: 'EQUIPMENT', allocated: e, executed: 0 },
        { category: 'ACTIVITY', allocated: a, executed: 0 },
        { category: 'ALLOWANCE', allocated: al, executed: 0 },
        { category: 'INDIRECT', allocated: i, executed: 0 },
      ],
      history: [], totalAllocated: total, totalExecuted: 0
    };

    setRecords([newPrj, ...records]);
    setIsNewModalOpen(false);
    setFormData({ prjNo: '', title: '', agency: '', leader: '', startDate: '', endDate: '', bgLabor: '', bgEquip: '', bgActivity: '', bgAllowance: '', bgIndirect: '' });
    alert(t.alertSaved);
  };

  // 집행 내역 등록 (RCMS 전송 가상)
  const handleExecuteFund = () => {
    if (!execModal.project) return;
    const amt = Number(execData.amount);

    if (!execData.date || !execData.description || amt <= 0) {
      alert(t.alertExecMissing); return;
    }

    const targetCat = execModal.project.budgets.find(b => b.category === execData.category);
    if (!targetCat || (targetCat.allocated - targetCat.executed) < amt) {
      alert(t.alertExecExceed); return;
    }

    const newHistory: FundHistory = {
      id: `H-${Date.now()}`, date: execData.date, category: execData.category, amount: amt, description: execData.description, method: execData.method
    };

    const updatedBudgets = execModal.project.budgets.map(b => 
      b.category === execData.category ? { ...b, executed: b.executed + amt } : b
    );

    const updatedPrj: GovProject = {
      ...execModal.project,
      budgets: updatedBudgets,
      history: [newHistory, ...execModal.project.history],
      totalExecuted: execModal.project.totalExecuted + amt
    };

    setRecords(records.map(r => r.id === updatedPrj.id ? updatedPrj : r));
    setExecModal({ isOpen: false, project: null });
    setExecData({ date: new Date().toISOString().split('T')[0], category: 'EQUIPMENT', amount: '', description: '', method: 'CARD' });
    alert(t.alertExecuted);
  };

  return (
    // 💡 전체 화면 자연스러운 스크롤을 위한 레이아웃 적용 (pb-10)
    <div className="w-full flex flex-col gap-6 font-sans text-slate-800 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0] shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-700 text-white rounded-xl shadow-md shadow-blue-700/20"><Landmark size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-blue-800 transition-colors shadow-md">
            <Plus size={16}/> {t.btnNewProject}
          </button>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Layers size={14} className="text-slate-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.totalProjects} <span className="text-base font-bold text-slate-500">건</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Landmark size={14} className="text-slate-500"/> {t.kpiTotalBudget}</p>
          <p className="text-2xl font-black text-slate-800 truncate">₩{stats.totalBudget.toLocaleString()}</p>
        </div>
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-blue-600 flex items-center gap-1.5 mb-2 relative z-10"><Wallet size={14}/> {t.kpiExecuted}</p>
          <p className="text-2xl font-black text-blue-700 relative z-10 truncate">₩{stats.totalExecuted.toLocaleString()}</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-blue-300 flex items-center gap-1.5 mb-2 relative z-10"><PieChart size={14}/> {t.kpiExecutionRate}</p>
          <p className="text-3xl font-black text-white relative z-10">{stats.avgRate.toFixed(1)} <span className="text-base font-bold">%</span></p>
        </div>
      </div>

      {/* Main List Area */}
      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 rounded-t-2xl">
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
              <option value="PLAN">{t.statusPlan}</option>
              <option value="EXECUTING">{t.statusExecuting}</option>
              <option value="SETTLED">{t.statusSettled}</option>
            </select>
            <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1300px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colPrjNo}</th>
                <th className="p-4 w-48">{t.colAgency}</th>
                <th className="p-4 w-[350px]">{t.colProject}</th>
                <th className="p-4 text-center w-36">{t.colPeriod}</th>
                <th className="p-4 text-right w-36">{t.colBudget}</th>
                <th className="p-4 w-40">{t.colRate}</th>
                <th className="p-4 text-center w-28">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-32">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const ui = getStatusUI(item.status);
                const StatusIcon = ui.icon;
                const rate = item.totalAllocated === 0 ? 0 : (item.totalExecuted / item.totalAllocated) * 100;

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50 cursor-pointer group" onClick={() => setViewModal({ isOpen: true, project: item })}>
                    <td className="p-4 pl-6"><span className="font-mono font-bold text-slate-600 text-xs">{item.prjNo}</span></td>
                    <td className="p-4">
                      <div className="flex items-center gap-1.5 text-sm font-bold text-slate-700">
                        <Building2 size={14} className="text-slate-400"/> {item.agency}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-sm font-black text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                          <Microscope size={14} className="text-blue-500 shrink-0"/> {item.title}
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded w-fit flex items-center gap-1"><User size={10}/> PI: {item.leader}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] font-bold text-slate-600">{item.startDate}</span>
                        <span className="text-[10px] font-medium text-slate-400">~ {item.endDate}</span>
                      </div>
                    </td>
                    <td className="p-4 text-right font-black text-blue-700">₩{item.totalAllocated.toLocaleString()}</td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                          <span>₩{item.totalExecuted.toLocaleString()}</span>
                          <span className="text-blue-600 font-black">{rate.toFixed(1)}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex">
                          <div className={`h-full transition-all ${rate >= 100 ? 'bg-rose-400' : 'bg-blue-500'}`} style={{ width: `${Math.min(rate, 100)}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider shadow-sm ${ui.bg} ${ui.text} ${ui?.pulse ? 'animate-pulse border border-blue-300' : 'border border-transparent'}`}>
                        <StatusIcon size={12}/> {ui.label}
                      </span>
                    </td>
                    <td className="p-4 text-center pr-6">
                      <div className="flex items-center justify-center gap-1">
                        {item.status === 'EXECUTING' && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); setExecModal({ isOpen: true, project: item }); }}
                            className="p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded shadow-sm transition-colors" title={t.btnExecute}
                          >
                            <Wallet size={14}/>
                          </button>
                        )}
                        <button 
                          onClick={(e) => { e.stopPropagation(); setViewModal({ isOpen: true, project: item }); }}
                          className="p-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 rounded shadow-sm transition-colors" title={t.btnView}
                        >
                          <Eye size={14}/>
                        </button>
                      </div>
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

      {/* 💡 신규 과제 등록 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Landmark size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 기본 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblPrjNo}</label>
                  <input type="text" value={formData.prjNo} onChange={e => setFormData({...formData, prjNo: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono font-bold focus:outline-none focus:border-blue-500 focus:bg-white" placeholder="예: RS-2026-0012345"/>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblAgency}</label>
                  <input type="text" value={formData.agency} onChange={e => setFormData({...formData, agency: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white" placeholder="산업통상자원부 등"/>
                </div>
                
                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblPrjName}</label>
                  <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white" placeholder="협약서 기준 정확한 과제명 입력"/>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblLeader}</label>
                  <input type="text" value={formData.leader} onChange={e => setFormData({...formData, leader: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white" placeholder="연구책임자 성명"/>
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblPeriod}</label>
                  <div className="flex items-center gap-2">
                    <input type="date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white" />
                    <span className="text-slate-400 font-black">~</span>
                    <input type="date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white" />
                  </div>
                </div>
              </div>

              {/* 예산 편성 (비목별) */}
              <div className="bg-blue-50 border border-blue-100 p-5 rounded-xl flex flex-col gap-4 shadow-sm">
                <h3 className="text-sm font-black text-blue-800 flex items-center gap-2 border-b border-blue-200 pb-2"><PieChart size={16}/> {t.secBudget}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: t.catLabor, field: 'bgLabor' },
                    { label: t.catEquip, field: 'bgEquip' },
                    { label: t.catActivity, field: 'bgActivity' },
                    { label: t.catAllowance, field: 'bgAllowance' },
                    { label: t.catIndirect, field: 'bgIndirect' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded-lg border border-blue-100 shadow-sm focus-within:border-blue-500">
                      <span className="text-xs font-bold text-slate-600 w-28 truncate">{item.label}</span>
                      <div className="flex items-center gap-1 flex-1">
                        <span className="text-xs font-black text-slate-300">₩</span>
                        <input type="text" value={(formData as any)[item.field] ? Number((formData as any)[item.field]).toLocaleString() : ''} onChange={e => handleNumChange(e.target.value, setFormData, item.field)} className="w-full text-right text-sm font-black text-blue-700 outline-none" placeholder="0" />
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-2 bg-slate-800 px-3 py-2 rounded-lg border border-slate-700 shadow-sm">
                    <span className="text-xs font-black text-slate-300">총 예산 (자동계산)</span>
                    <span className="text-sm font-black text-white">₩{(Number(formData.bgLabor||0) + Number(formData.bgEquip||0) + Number(formData.bgActivity||0) + Number(formData.bgAllowance||0) + Number(formData.bgIndirect||0)).toLocaleString()}</span>
                  </div>
                </div>
              </div>

            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSaveProject} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Save size={16}/> {t.btnSave}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 집행 등록 모달 (RCMS 전송) */}
      {execModal.isOpen && execModal.project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Wallet size={20}/> {t.modalExecTitle}</h2>
              <button onClick={() => setExecModal({ isOpen: false, project: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                <div className="text-sm font-black text-slate-800 mb-1">{execModal.project.title}</div>
                <div className="text-xs font-bold text-slate-500 font-mono">[{execModal.project.prjNo}]</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblExecCat}</label>
                  <select value={execData.category} onChange={e => setExecData({...execData, category: e.target.value as BudgetCategory})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 cursor-pointer">
                    <option value="LABOR">{t.catLabor}</option>
                    <option value="EQUIPMENT">{t.catEquip}</option>
                    <option value="ACTIVITY">{t.catActivity}</option>
                    <option value="ALLOWANCE">{t.catAllowance}</option>
                    <option value="INDIRECT">{t.catIndirect}</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblExecDate}</label>
                  <input type="date" value={execData.date} onChange={e => setExecData({...execData, date: e.target.value})} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500" />
                </div>
                
                <div className="flex flex-col gap-1.5 col-span-1 sm:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblExecAmount}</label>
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-4 focus-within:border-blue-500 focus-within:bg-white transition-colors">
                    <span className="font-black text-slate-400">₩</span>
                    <input type="text" value={execData.amount ? Number(execData.amount).toLocaleString() : ''} onChange={e => handleNumChange(e.target.value, setExecData, 'amount')} className="w-full py-3 bg-transparent text-lg font-black text-blue-700 outline-none" placeholder="0"/>
                  </div>
                  {/* 선택된 비목의 잔액 표시 */}
                  <div className="text-[10px] font-bold text-slate-400 text-right mt-1">
                    {t.catLabor.split(' ')[0]} 잔액: ₩
                    {((execModal.project.budgets.find(b => b.category === execData.category)?.allocated || 0) - (execModal.project.budgets.find(b => b.category === execData.category)?.executed || 0)).toLocaleString()}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 col-span-1 sm:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblExecDesc}</label>
                  <input type="text" value={execData.description} onChange={e => setExecData({...execData, description: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white" placeholder="사용처 및 구체적인 집행 사유"/>
                </div>

                <div className="flex flex-col gap-1.5 col-span-1 sm:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblExecMethod}</label>
                  <div className="flex gap-4 p-2 bg-slate-50 rounded-lg border border-slate-200">
                    <label className="flex items-center gap-2 text-sm font-bold cursor-pointer"><input type="radio" name="method" value="CARD" checked={execData.method === 'CARD'} onChange={e => setExecData({...execData, method: e.target.value})} className="accent-blue-600"/> {t.payCard}</label>
                    <label className="flex items-center gap-2 text-sm font-bold cursor-pointer"><input type="radio" name="method" value="TAX" checked={execData.method === 'TAX'} onChange={e => setExecData({...execData, method: e.target.value})} className="accent-blue-600"/> {t.payTax}</label>
                    <label className="flex items-center gap-2 text-sm font-bold cursor-pointer"><input type="radio" name="method" value="TRANSFER" checked={execData.method === 'TRANSFER'} onChange={e => setExecData({...execData, method: e.target.value})} className="accent-blue-600"/> {t.payTransfer}</label>
                  </div>
                </div>
              </div>

            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setExecModal({ isOpen: false, project: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleExecuteFund} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Send size={16}/> {t.btnRcmsSend}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 상세 보기 및 예산 현황 뷰어 */}
      {viewModal.isOpen && viewModal.project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Eye size={20}/> {t.modalViewTitle}</h2>
              <button onClick={() => setViewModal({ isOpen: false, project: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black border bg-slate-100 text-slate-600 border-slate-200">
                      {viewModal.project.agency}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 leading-tight">
                      <Microscope size={20} className="text-blue-500 inline mr-1 -mt-1"/> 
                      {viewModal.project.title}
                    </h3>
                    <div className="flex gap-2 items-center text-sm font-bold text-slate-500 mt-1">
                      <span><User size={12} className="inline mr-0.5" />PI: {viewModal.project.leader}</span>
                      <span>|</span>
                      <span className="font-mono">{viewModal.project.prjNo}</span>
                      <span>|</span>
                      <span>{viewModal.project.startDate} ~ {viewModal.project.endDate}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wider shadow-sm ${getStatusUI(viewModal.project.status).bg} ${getStatusUI(viewModal.project.status).text}`}>
                    {getStatusUI(viewModal.project.status).label}
                  </span>
                </div>
              </div>

              {/* 예산 요약 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col gap-4">
                <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2"><PieChart size={16} className="text-blue-600"/> {t.secSummary}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {viewModal.project.budgets.map((b, idx) => {
                    const rate = b.allocated === 0 ? 0 : (b.executed / b.allocated) * 100;
                    return (
                      <div key={idx} className="bg-slate-50 border border-slate-100 p-3 rounded-lg flex flex-col gap-2">
                        <span className="text-[10px] font-black text-slate-500 truncate">{getCatLabel(b.category)}</span>
                        <div className="flex items-end justify-between">
                          <span className="text-sm font-black text-slate-800">₩{b.executed.toLocaleString()}</span>
                          <span className={`text-[10px] font-black ${rate >= 100 ? 'text-rose-500' : 'text-blue-600'}`}>{rate.toFixed(1)}%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                          <div className={`h-full ${rate >= 100 ? 'bg-rose-400' : 'bg-blue-500'}`} style={{ width: `${Math.min(rate, 100)}%` }}></div>
                        </div>
                        <span className="text-[9px] font-bold text-slate-400 text-right">예산: ₩{b.allocated.toLocaleString()}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* 최근 집행 내역 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col gap-4">
                <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2"><FileCheck size={16} className="text-blue-600"/> {t.secHistory}</h3>
                
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead className="bg-slate-50 text-[10px] font-black text-slate-500 uppercase border-y border-slate-200">
                      <tr>
                        <th className="p-2 w-28">{t.colDate}</th>
                        <th className="p-2 w-36">{t.colCat}</th>
                        <th className="p-2">{t.colDesc}</th>
                        <th className="p-2 text-center w-28">결제 수단</th>
                        <th className="p-2 text-right w-36">{t.colAmount}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {viewModal.project.history.map(h => (
                        <tr key={h.id}>
                          <td className="p-2 font-bold text-slate-600">{h.date}</td>
                          <td className="p-2">
                            <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[10px] font-black">{getCatLabel(h.category)}</span>
                          </td>
                          <td className="p-2 font-bold text-slate-800">{h.description}</td>
                          <td className="p-2 text-center text-[10px] font-bold text-slate-400">
                            {h.method === 'CARD' ? t.payCard : h.method === 'TAX' ? t.payTax : t.payTransfer}
                          </td>
                          <td className="p-2 text-right font-black text-slate-700">₩{h.amount.toLocaleString()}</td>
                        </tr>
                      ))}
                      {viewModal.project.history.length === 0 && (
                        <tr><td colSpan={5} className="p-4 text-center text-xs font-bold text-slate-400">집행 내역이 없습니다.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setViewModal({ isOpen: false, project: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">닫기</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}