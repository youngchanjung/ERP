import React, { useState, useMemo } from 'react';
import { 
  Send, Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Clock, FileText, 
  Building2, Calendar, X, Save, Eye, MessageSquare, 
  User, CheckCheck, Printer, ArrowRight, Bold, Italic, Underline, AlignLeft, Paperclip
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '공문 발신 (Official Dispatch)', desc: '대내외 공식 문서 및 협조문을 규격 양식으로 작성하고 결재 및 발송을 관리합니다.',
    searchPlaceholder: '문서 제목, 수신처 검색',
    btnExport: '목록 다운로드', btnNewDispatch: '신규 공문 작성',
    
    kpiTotal: '전체 공문', kpiPending: '결재 진행 중', 
    kpiApproved: '승인/발송 완료', kpiRejected: '반려됨',
    
    colDocNo: '공문 번호', colTitle: '공문 제목', colRecipient: '수신처', 
    colDate: '기안/발송일', colStatus: '상태', colAction: '관리',
    
    statusDraft: '임시 저장', statusPending: '결재 대기', statusApproved: '발송 완료', statusRejected: '반려',
    filterAll: '모든 상태',
    
    btnView: '공문 보기', btnPrint: '공문 인쇄', btnApprove: '승인 및 발송', btnReject: '반려',
    
    // Form & Modal
    modalNewTitle: '신규 공문 작성', modalViewTitle: '공문 상세 및 인쇄',
    lblDocTitle: '제목', lblRecipient: '수 신', lblVia: '경 유', lblCC: '참 조',
    lblApprover: '결재자', lblContent: '내 용', lblStartDate: '시작일', lblEndDate: '종료일',
    
    btnCancel: '취소', btnTempSave: '임시 저장', btnSubmit: '결재 상신',
    
    alertMissing: '공문 제목, 수신처 및 본문 내용을 모두 입력해 주세요.',
    alertTempSaved: '임시 저장되었습니다.',
    alertSubmitted: '결재 상신이 완료되었습니다.',
    alertApproved: '공문 결재가 승인되어 발송 처리되었습니다.',
    alertRejected: '공문 결재가 반려되었습니다.',
    alertPrint: '인쇄를 시작합니다.'
  },
  EN: { 
    title: 'Official Dispatch', desc: 'Draft official letters in standard format, manage approvals, and track dispatches.',
    searchPlaceholder: 'Search title, recipient',
    btnExport: 'Export List', btnNewDispatch: 'New Dispatch',
    
    kpiTotal: 'Total Dispatches', kpiPending: 'Pending Approval', 
    kpiApproved: 'Approved/Sent', kpiRejected: 'Rejected',
    
    colDocNo: 'Doc No.', colTitle: 'Title', colRecipient: 'Recipient', 
    colDate: 'Date', colStatus: 'Status', colAction: 'Actions',
    
    statusDraft: 'Draft', statusPending: 'Pending', statusApproved: 'Sent', statusRejected: 'Rejected',
    filterAll: 'All Statuses',
    
    btnView: 'View', btnPrint: 'Print', btnApprove: 'Approve & Send', btnReject: 'Reject',
    
    modalNewTitle: 'Write New Dispatch', modalViewTitle: 'Dispatch Details & Print',
    lblDocTitle: 'Title', lblRecipient: 'To', lblVia: 'Via', lblCC: 'CC',
    lblApprover: 'Approver', lblContent: 'Content', lblStartDate: 'Start Date', lblEndDate: 'End Date',
    
    btnCancel: 'Cancel', btnTempSave: 'Save Draft', btnSubmit: 'Submit',
    
    alertMissing: 'Please enter title, recipient, and content.',
    alertTempSaved: 'Saved as draft.',
    alertSubmitted: 'Submitted successfully.',
    alertApproved: 'Dispatch approved and sent.',
    alertRejected: 'Dispatch rejected.',
    alertPrint: 'Starting print dialog.'
  },
  VN: { 
    title: 'Công văn đi (Official Dispatch)', desc: 'Soạn công văn theo mẫu, quản lý phê duyệt và gửi.',
    searchPlaceholder: 'Tìm tiêu đề, nơi nhận',
    btnExport: 'Xuất Danh sách', btnNewDispatch: 'Công văn Mới',
    
    kpiTotal: 'Tổng Công văn', kpiPending: 'Chờ Phê duyệt', 
    kpiApproved: 'Đã Duyệt/Gửi', kpiRejected: 'Bị Từ chối',
    
    colDocNo: 'Số CV', colTitle: 'Tiêu đề', colRecipient: 'Nơi nhận', 
    colDate: 'Ngày', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusDraft: 'Bản nháp', statusPending: 'Chờ duyệt', statusApproved: 'Đã gửi', statusRejected: 'Bị từ chối',
    filterAll: 'Tất cả',
    
    btnView: 'Xem', btnPrint: 'In', btnApprove: 'Duyệt & Gửi', btnReject: 'Từ chối',
    
    modalNewTitle: 'Soạn Công văn Mới', modalViewTitle: 'Chi tiết & In Công văn',
    lblDocTitle: 'Tiêu đề', lblRecipient: 'Kính gửi', lblVia: 'Thông qua', lblCC: 'Đồng kính gửi',
    lblApprover: 'Người duyệt', lblContent: 'Nội dung', lblStartDate: 'Từ ngày', lblEndDate: 'Đến ngày',
    
    btnCancel: 'Hủy bỏ', btnTempSave: 'Lưu Nháp', btnSubmit: 'Trình duyệt',
    
    alertMissing: 'Vui lòng nhập tiêu đề, nơi nhận và nội dung.',
    alertTempSaved: 'Đã lưu bản nháp.',
    alertSubmitted: 'Đã trình phê duyệt thành công.',
    alertApproved: 'Công văn đã được duyệt và gửi.',
    alertRejected: 'Công văn bị từ chối.',
    alertPrint: 'Bắt đầu in.'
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

interface OfficialDispatch {
  id: string;
  docNo: string;
  title: string;
  recipient: string;
  via: string;
  cc: string;
  drafter: Employee;
  date: string;
  status: DraftStatus;
  content: string;
  approvers: ApproverInfo[];
}

const EMPLOYEES: Employee[] = [
  { empId: 'E-001', name: '박윤민', department: '경영진', jobTitle: '이사' },
  { empId: 'E-002', name: '이시스템', department: '경영지원본부', jobTitle: '전무' },
];

const currentSessionUser: Employee = { empId: 'E-999', name: '정영찬', department: '총무팀', jobTitle: '대리' };

const initialData: OfficialDispatch[] = [
  { 
    id: 'OD-001', docNo: 'IUES-2606-042', title: '제품 단가 인상에 따른 협조 요청의 건', 
    recipient: 'Vina Tech 구매팀장', via: '영업본부장', cc: '재무팀장',
    drafter: currentSessionUser, date: '2026-06-02', status: 'PENDING', 
    content: '1. 귀사의 무궁한 발전을 기원합니다.\n\n2. 당사 원자재 가격 급등으로 인하여 부득이하게 2026년 7월 1일부로 일부 제품의 공급 단가를 5% 인상하게 되었음을 안내해 드립니다.\n\n3. 상세 품목별 인상 내역은 첨부 문서를 확인해 주시기 바랍니다. 감사합니다.', 
    approvers: [{ ...EMPLOYEES[0], status: 'WAITING' }] 
  },
  { 
    id: 'OD-002', docNo: 'IUES-2605-115', title: '베트남 노동법 개정에 따른 취업규칙 변경 신고', 
    recipient: '호치민시 노동보훈사회국', via: '', cc: '법무법인 한결',
    drafter: { empId: 'E-102', name: '이인사', department: '인사팀', jobTitle: '과장' }, date: '2026-05-28', status: 'APPROVED', 
    content: '1. 관련 법령 개정 및 당사 노사협의회 의결에 따라 취업규칙을 변경 신고합니다.\n\n2. 주요 변경 사항: 근로시간 및 휴게시간 규정 개정.\n\n3. 첨부: 개정 취업규칙 사본 1부. 끝.', 
    approvers: [{ ...EMPLOYEES[0], status: 'APPROVED', approveDate: '2026-05-29 10:00' }] 
  },
];

export default function OfficialDispatchManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [searchStartDate, setSearchStartDate] = useState('');
  const [searchEndDate, setSearchEndDate] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | DraftStatus>('All');
  const [records, setRecords] = useState<OfficialDispatch[]>(initialData);

  // 모달 상태
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; dispatch: OfficialDispatch | null }>({ isOpen: false, dispatch: null });

  // 폼 상태
  const [formData, setFormData] = useState({
    title: '', recipient: '', via: '', cc: '', content: '',
    approvers: [EMPLOYEES[0]] 
  });

  const processedData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.recipient.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      
      let matchDate = true;
      if (searchStartDate && searchEndDate) {
        matchDate = item.date >= searchStartDate && item.date <= searchEndDate;
      }
      return matchSearch && matchStatus && matchDate;
    });
  }, [searchTerm, searchStartDate, searchEndDate, filterStatus, records]);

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
      case 'APPROVED': return { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCheck, label: t.statusApproved };
      case 'REJECTED': return { bg: 'bg-rose-100', text: 'text-rose-700', icon: XCircle, label: t.statusRejected };
    }
  };

  // 💡 탐색기를 이용한 엑셀(CSV) 다운로드
  const handleExport = async () => {
    let csvContent = '\uFEFF공문번호,기안자,수신,제목,상태,기안일\n';
    processedData.forEach(r => {
      csvContent += `"${r.docNo}","${r.drafter.name}","${r.recipient}","${r.title}","${r.status}","${r.date}"\n`;
    });
    
    const exportFileName = `Official_Dispatch_List_${new Date().toISOString().split('T')[0]}.csv`;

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

  // 공문 작성 완료
  const handleSaveDispatch = (isSubmit: boolean) => {
    if (!formData.title || !formData.recipient || !formData.content) {
      alert(t.alertMissing); return;
    }

    const approverInfos: ApproverInfo[] = formData.approvers.map(emp => ({ ...emp, status: 'WAITING' }));

    const newDispatch: OfficialDispatch = {
      id: `OD-${Date.now()}`,
      docNo: `IUES-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth()+1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      title: formData.title, recipient: formData.recipient, via: formData.via, cc: formData.cc,
      content: formData.content,
      approvers: approverInfos,
      drafter: currentSessionUser,
      date: new Date().toISOString().split('T')[0],
      status: isSubmit ? 'PENDING' : 'DRAFT'
    };

    setRecords([newDispatch, ...records]);
    setIsNewModalOpen(false);
    setFormData({ title: '', recipient: '', via: '', cc: '', content: '', approvers: [EMPLOYEES[0]] });
    alert(isSubmit ? t.alertSubmitted : t.alertTempSaved);
  };

  // 결재 승인/반려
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
    setViewModal({ isOpen: false, dispatch: null });
    alert(isApprove ? t.alertApproved : t.alertRejected);
  };

  // 💡 인쇄 로직
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800 print:bg-white print:p-0">
      
      {/* 💡 Header (인쇄 시 숨김) */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><Send size={28}/></div>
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
            <Plus size={16}/> {t.btnNewDispatch}
          </button>
        </div>
      </div>

      {/* 💡 KPI Dashboard (인쇄 시 숨김) */}
      <div className="print:hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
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
          <p className="text-xs font-black text-emerald-600 flex items-center gap-1.5 mb-2 relative z-10"><CheckCheck size={14}/> {t.kpiApproved}</p>
          <p className="text-3xl font-black text-emerald-700 relative z-10">{stats.approved} <span className="text-base font-bold text-emerald-500">건</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><XCircle size={14}/> {t.kpiRejected}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{stats.rejected} <span className="text-base font-bold text-rose-500">건</span></p>
        </div>
      </div>

      {/* 💡 Main List Area (인쇄 시 숨김) */}
      <div className="print:hidden w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 sticky top-0 z-10">
          
          <div className="flex gap-2 items-center w-full lg:w-auto">
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm">
              <Calendar size={16} className="text-slate-400"/>
              <input type="date" value={searchStartDate} onChange={e=>setSearchStartDate(e.target.value)} className="text-sm font-bold text-slate-700 focus:outline-none"/>
              <span className="text-slate-400 font-bold px-1">~</span>
              <input type="date" value={searchEndDate} onChange={e=>setSearchEndDate(e.target.value)} className="text-sm font-bold text-slate-700 focus:outline-none"/>
            </div>
            
            <div className="relative w-full lg:w-64">
              <input 
                type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
                placeholder={t.searchPlaceholder} 
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
              />
              <Search size={18} className="absolute left-3.5 top-2.5 text-slate-400"/>
            </div>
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
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colDocNo}</th>
                <th className="p-4 w-[350px]">{t.colTitle}</th>
                <th className="p-4 w-48">{t.colRecipient}</th>
                <th className="p-4 text-center w-32">{t.colDate}</th>
                <th className="p-4 text-center w-36">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-32">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const ui = getStatusUI(item.status);
                const StatusIcon = ui.icon;

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50">
                    <td className="p-4 pl-6">
                      <span className="font-bold text-slate-500 text-xs">{item.docNo}</span>
                    </td>
                    <td className="p-4">
                      <p className="font-black text-slate-900 truncate cursor-pointer hover:text-indigo-600 transition-colors" onClick={() => setViewModal({ isOpen: true, dispatch: item })}>
                        {item.title}
                      </p>
                      <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-slate-400">
                        <User size={10}/> 기안: {item.drafter.name} ({item.drafter.department})
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Building2 size={14} className="text-indigo-400"/>
                        <span className="text-sm font-bold text-slate-800">{item.recipient}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center text-xs font-bold text-slate-500">
                      {item.date}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wider shadow-sm ${ui.bg} ${ui.text} ${ui?.pulse ? 'animate-pulse border border-amber-300' : 'border border-transparent'}`}>
                        <StatusIcon size={12}/> {ui.label}
                      </span>
                    </td>
                    <td className="p-4 text-center pr-6">
                      <button 
                        onClick={() => setViewModal({ isOpen: true, dispatch: item })}
                        className="flex items-center justify-center gap-1 px-3 py-1.5 mx-auto bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-[11px] font-black shadow-sm transition-colors"
                      >
                        <Eye size={12}/> {t.btnView}
                      </button>
                    </td>
                  </tr>
                );
              })}
              {processedData.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-16 text-center">
                    <p className="font-black text-lg text-slate-400">데이터가 없습니다.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 신규 공문 작성 모달 (A4 스타일 적용) */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 print:hidden">
          <div className="bg-[#f0f2f5] w-full max-w-4xl h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Send size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col items-center overflow-y-auto custom-scrollbar flex-1">
              
              {/* A4 Paper Form */}
              <div className="bg-white w-full max-w-[800px] min-h-[1100px] shadow-lg p-10 flex flex-col border border-slate-300 relative">
                
                {/* 제목 */}
                <h1 className="text-4xl font-black text-center tracking-[0.5em] mb-12 mt-4 text-slate-900">공 문 발 신</h1>

                {/* 입력 폼 라인 */}
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex items-center gap-4">
                    <span className="w-16 text-center font-black text-sm tracking-[0.5em] text-slate-800">{t.lblRecipient}</span>
                    <input type="text" value={formData.recipient} onChange={e=>setFormData({...formData, recipient: e.target.value})} className="flex-1 border border-slate-300 px-3 py-1.5 focus:outline-none focus:border-indigo-500 bg-slate-50 focus:bg-white text-sm font-bold"/>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="w-16 text-center font-black text-sm tracking-[0.5em] text-slate-800">{t.lblVia}</span>
                    <input type="text" value={formData.via} onChange={e=>setFormData({...formData, via: e.target.value})} className="flex-1 border border-slate-300 px-3 py-1.5 focus:outline-none focus:border-indigo-500 bg-slate-50 focus:bg-white text-sm font-bold"/>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="w-16 text-center font-black text-sm tracking-[0.5em] text-slate-800">{t.lblDocTitle}</span>
                    <input type="text" value={formData.title} onChange={e=>setFormData({...formData, title: e.target.value})} className="flex-1 border border-slate-300 px-3 py-1.5 focus:outline-none focus:border-indigo-500 bg-slate-50 focus:bg-white text-sm font-bold"/>
                  </div>
                </div>

                {/* 에디터 툴바 (Mock) */}
                <div className="w-full border border-slate-300 flex flex-col flex-1 min-h-[500px]">
                  <div className="bg-[#f5f6f8] border-b border-slate-300 px-2 py-1.5 flex items-center gap-2">
                    <select className="text-xs border border-slate-300 bg-white px-1 py-0.5"><option>기본서식</option></select>
                    <select className="text-xs border border-slate-300 bg-white px-1 py-0.5"><option>맑은 고딕</option></select>
                    <select className="text-xs border border-slate-300 bg-white px-1 py-0.5"><option>10pt</option></select>
                    <div className="w-px h-4 bg-slate-300 mx-1"></div>
                    <button className="p-1 hover:bg-slate-200 rounded"><Bold size={14}/></button>
                    <button className="p-1 hover:bg-slate-200 rounded"><Italic size={14}/></button>
                    <button className="p-1 hover:bg-slate-200 rounded"><Underline size={14}/></button>
                    <button className="p-1 hover:bg-slate-200 rounded"><AlignLeft size={14}/></button>
                  </div>
                  <textarea 
                    value={formData.content} onChange={e=>setFormData({...formData, content: e.target.value})}
                    className="w-full flex-1 p-4 focus:outline-none resize-none text-sm font-medium text-slate-800 leading-loose bg-white"
                  />
                </div>

                {/* 하단 푸터 영역 */}
                <div className="mt-8 flex flex-col gap-4 text-sm font-bold text-slate-700">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex gap-4 items-center">
                      <span className="w-20">공문발신일</span>
                      <span className="text-slate-400 font-normal">{new Date().toISOString().split('T')[0]}</span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <span className="w-20">문 서 번 호</span>
                      <span className="text-slate-400 font-normal">IUES-자동채번</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex gap-4 items-center">
                      <span className="w-20 tracking-[1em]">기안</span>
                      <span className="font-black text-slate-900">{currentSessionUser.name}</span>
                    </div>
                    <div className="flex gap-4 items-center relative">
                      <span className="w-20 tracking-[1em]">결재</span>
                      <select value={formData.approvers[0].empId} onChange={e => {
                        const emp = EMPLOYEES.find(x => x.empId === e.target.value);
                        if(emp) setFormData({...formData, approvers: [{...emp, status: 'WAITING'}]});
                      }} className="border border-slate-300 px-2 py-1 rounded text-xs bg-slate-50 focus:outline-none">
                        {EMPLOYEES.map(emp => <option key={emp.empId} value={emp.empId}>{emp.name} {emp.jobTitle}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <span className="w-20 tracking-[1em]">참조</span>
                    <input type="text" value={formData.cc} onChange={e=>setFormData({...formData, cc: e.target.value})} className="border-b border-slate-300 w-64 focus:outline-none focus:border-indigo-500 bg-transparent" placeholder="참조부서/담당자 입력"/>
                  </div>

                  {/* 직인 및 주소 */}
                  <div className="border-t border-slate-300 mt-6 pt-4 flex flex-col items-center justify-center gap-1">
                    <p className="text-xs text-slate-500 font-medium">(우)15588 경기도 안산시 상록구 한양대학로55, 703호(사동, 한양대에리카컨벤션)</p>
                    <p className="text-xs text-slate-500 font-medium">TEL: 031-504-4847 FAX: 031-504-4840 Homepage: www.integradnc.com</p>
                    <h2 className="text-2xl font-black mt-3 text-slate-900 tracking-widest relative">
                      (주)인테그라디앤씨 대표이사
                      <div className="absolute -right-12 top-1/2 -translate-y-1/2 w-10 h-10 border-2 border-red-500 text-red-500 rounded-full flex items-center justify-center text-[10px] font-black opacity-30 transform -rotate-12">직인</div>
                    </h2>
                  </div>
                </div> {/* 닫기: 하단 푸터 영역 */}

              </div> {/* 닫기: A4 Paper Form */}
            </div> {/* 닫기: Scrollable Content */}

            <div className="px-6 py-4 border-t border-slate-700 flex justify-end gap-3 bg-slate-800 shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-600 hover:bg-slate-500 text-white rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={() => handleSaveDispatch(false)} className="px-5 py-2.5 bg-slate-500 hover:bg-slate-400 text-white rounded-xl text-sm font-black shadow-sm flex items-center gap-2">
                <Save size={16}/> {t.btnTempSave}
              </button>
              <button onClick={() => handleSaveDispatch(true)} className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Send size={16}/> {t.btnSubmit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 공문 상세 보기 및 인쇄 모달 (Print Optimization) */}
      {viewModal.isOpen && viewModal.dispatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 print:p-0 print:bg-white print:static print:z-auto">
          {/* Modal Container */}
          <div className="bg-[#f0f2f5] w-full max-w-4xl h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-700 print:w-full print:max-w-none print:h-auto print:border-none print:shadow-none print:rounded-none">
            
            {/* Modal Header (Hidden on Print) */}
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0 print:hidden">
              <h2 className="text-lg font-black flex items-center gap-2"><Eye size={20}/> {t.modalViewTitle}</h2>
              <div className="flex items-center gap-3">
                <button onClick={handlePrint} className="flex items-center gap-1.5 bg-slate-600 hover:bg-slate-500 px-3 py-1.5 rounded-lg text-xs font-black transition-colors">
                  <Printer size={14}/> {t.btnPrint}
                </button>
                <div className="w-px h-5 bg-slate-600 mx-1"></div>
                <button onClick={() => setViewModal({ isOpen: false, dispatch: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors">
                  <X size={20}/>
                </button>
              </div>
            </div>
            
            {/* Scrollable Content (Becomes full page on print) */}
            <div className="p-6 flex flex-col items-center overflow-y-auto custom-scrollbar flex-1 print:p-0 print:overflow-visible">
              
              {/* 💡 A4 Paper Layout (The only thing that prints) */}
              <div className="bg-white w-full max-w-[800px] min-h-[1100px] shadow-lg p-10 flex flex-col border border-slate-300 relative print:shadow-none print:border-none print:p-8 print:w-full print:max-w-none">
                
                {/* 💡 결재선 박스 (인쇄 시 숨김 처리됨) */}
                <div className="absolute top-10 right-10 print:hidden">
                  <table className="border-collapse text-center text-xs font-black text-slate-800">
                    <tbody>
                      <tr>
                        <td rowSpan={2} className="border border-slate-400 bg-slate-100 p-1 w-6 writing-vertical-rl">결재선</td>
                        <td className="border border-slate-400 bg-slate-100 py-1 w-20">기안</td>
                        <td className="border border-slate-400 bg-slate-100 py-1 w-20">결재</td>
                      </tr>
                      <tr className="h-16">
                        <td className="border border-slate-400 p-1 relative">
                          <span className="absolute bottom-1 right-1 text-[9px] text-slate-400">{viewModal.dispatch.drafter.name}</span>
                          <CheckCircle size={24} className="text-rose-500 opacity-60 mx-auto"/>
                        </td>
                        <td className="border border-slate-400 p-1 relative">
                          <span className="absolute bottom-1 right-1 text-[9px] text-slate-400">{viewModal.dispatch.approvers[0].name}</span>
                          {viewModal.dispatch.status === 'APPROVED' && <CheckCircle size={24} className="text-rose-500 opacity-60 mx-auto"/>}
                          {viewModal.dispatch.status === 'REJECTED' && <XCircle size={24} className="text-slate-500 opacity-60 mx-auto"/>}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* 제목 */}
                <h1 className="text-4xl font-black text-center tracking-[0.5em] mb-12 mt-4 text-slate-900">공 문 발 신</h1>

                {/* 폼 내역 */}
                <div className="flex flex-col gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <span className="w-16 text-center font-black text-sm tracking-[0.5em] text-slate-800 pt-1">수신</span>
                    <div className="flex-1 border border-slate-300 px-4 py-2 bg-white text-sm font-bold min-h-[36px]">{viewModal.dispatch.recipient}</div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="w-16 text-center font-black text-sm tracking-[0.5em] text-slate-800 pt-1">경유</span>
                    <div className="flex-1 border border-slate-300 px-4 py-2 bg-white text-sm font-bold min-h-[36px]">{viewModal.dispatch.via || '해당 없음'}</div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="w-16 text-center font-black text-sm tracking-[0.5em] text-slate-800 pt-1">제목</span>
                    <div className="flex-1 border border-slate-300 px-4 py-2 bg-white text-sm font-black min-h-[36px] text-slate-900">{viewModal.dispatch.title}</div>
                  </div>
                </div>

                {/* 본문 내용 */}
                <div className="w-full border border-slate-300 flex flex-col flex-1 min-h-[500px] p-6 text-sm font-medium text-slate-800 leading-loose whitespace-pre-wrap">
                  {viewModal.dispatch.content}
                </div>

                {/* 하단 푸터 영역 */}
                <div className="mt-8 flex flex-col gap-4 text-sm font-bold text-slate-700">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex gap-4 items-center">
                      <span className="w-20">공문발신일</span>
                      <span className="font-normal">{viewModal.dispatch.date}</span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <span className="w-20">문 서 번 호</span>
                      <span className="font-normal">{viewModal.dispatch.docNo}</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex gap-4 items-center">
                      <span className="w-20 tracking-[1em]">기안</span>
                      <span className="font-black text-slate-900">{viewModal.dispatch.drafter.name} {viewModal.dispatch.drafter.jobTitle}</span>
                    </div>
                    <div className="flex gap-4 items-center">
                      <span className="w-20 tracking-[1em]">결재</span>
                      <span className="font-black text-slate-900">{viewModal.dispatch.approvers[0].name} {viewModal.dispatch.approvers[0].jobTitle}</span>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <span className="w-20 tracking-[1em]">참조</span>
                    <span className="font-normal">{viewModal.dispatch.cc || '-'}</span>
                  </div>

                  {/* 직인 및 주소 */}
                  <div className="border-t border-slate-300 mt-6 pt-4 flex flex-col items-center justify-center gap-1">
                    <p className="text-xs text-slate-500 font-medium">(우)15588 경기도 안산시 상록구 한양대학로55, 703호(사동, 한양대에리카컨벤션)</p>
                    <p className="text-xs text-slate-500 font-medium">TEL: 031-504-4847 FAX: 031-504-4840 Homepage: www.integradnc.com</p>
                    <h2 className="text-2xl font-black mt-3 text-slate-900 tracking-widest relative">
                      (주)인테그라디앤씨 대표이사
                      <div className="absolute -right-12 top-1/2 -translate-y-1/2 w-10 h-10 border-2 border-red-500 text-red-500 rounded-full flex items-center justify-center text-[10px] font-black opacity-40 transform -rotate-12">직인</div>
                    </h2>
                  </div>
                </div> {/* 닫기: 하단 푸터 영역 */}

              </div> {/* 닫기: A4 Paper Form */}
            </div> {/* 닫기: Scrollable Content */}

            {/* Modal Action Buttons (Hidden on Print) */}
            <div className="px-6 py-4 border-t border-slate-700 flex justify-end gap-3 bg-slate-800 shrink-0 print:hidden">
              <button onClick={() => setViewModal({ isOpen: false, dispatch: null })} className="px-5 py-2.5 bg-slate-600 hover:bg-slate-500 text-white rounded-xl text-sm font-black transition-colors">닫기</button>
              
              {viewModal.dispatch.status === 'PENDING' && (
                <>
                  <button onClick={() => handleApproval(viewModal.dispatch!.id, false)} className="px-5 py-2.5 bg-rose-500 hover:bg-rose-400 text-white rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <XCircle size={16}/> {t.btnReject}
                  </button>
                  <button onClick={() => handleApproval(viewModal.dispatch!.id, true)} className="px-6 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                    <Send size={16}/> {t.btnApprove}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tailwind Print CSS Config */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body * { visibility: hidden; }
          .print\\:fixed, .print\\:fixed * { visibility: visible; }
          .print\\:fixed { position: absolute; left: 0; top: 0; margin: 0; padding: 0; width: 100%; height: 100%; }
        }
      `}} />
    </div>
  );
}