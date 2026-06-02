import { useState, useMemo } from 'react';
import { 
  CalendarDays, Search, Download, Building, FileText, 
  Printer, X, CheckCircle, Clock, UserCheck, 
  CalendarX2, XCircle, AlertCircle
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '근태 및 휴가 관리 (Attendance & PTO)', desc: '임직원의 출퇴근 기록 및 휴가(연차, 병가 등) 신청 내역을 관리하고 결재합니다.',
    searchPlaceholder: '사원명, 부서 또는 신청번호 검색',
    btnExport: '근태 대장 다운로드', btnPrint: '신청서 인쇄',
    emptyTitle: '좌측에서 신청 건을 선택해주세요', emptyDesc: '목록에서 휴가 신청 건을 선택하시면 상세 사유를 확인하고 결재할 수 있습니다.',
    summaryToday: '금일 출근 인원', summaryPending: '휴가 결재 대기', summaryAbsent: '금일 휴가/결근',
    lblReqNo: '신청 번호', lblEmpName: '신청자', lblDept: '소속 부서', lblReqDate: '신청일자', 
    lblType: '휴가 구분', lblPeriod: '휴가 기간', lblDuration: '사용 일수', lblReason: '상세 사유',
    lblRemainingPto: '결재 전 잔여 연차', lblStatus: '결재 상태',
    tabBasic: '휴가 신청 상세 정보', tabApproval: '전자 결재 (Approval)',
    btnApprove: '휴가 승인 (Approve)', btnReject: '휴가 반려 (Reject)',
    statusPending: '결재 대기', statusApproved: '승인 완료', statusRejected: '반려됨',
    alertExportSuccess: '근태 및 휴가 대장 엑셀 파일이 성공적으로 저장되었습니다.',
    alertApprove: '해당 휴가 신청이 승인되었습니다.', alertReject: '해당 휴가 신청이 반려되었습니다.',
    csvTitle: '근태 및 휴가 관리 대장',
    csvHeaders: '신청번호,신청자,부서,휴가구분,시작일,종료일,사용일수,상태',
    csvFileName: '휴가관리대장'
  },
  EN: { 
    title: 'Attendance & PTO Management', desc: 'Manage employee time-tracking and process time-off (PTO, sick leave) requests.',
    searchPlaceholder: 'Search Name, Dept, or Req No',
    btnExport: 'Download Ledger', btnPrint: 'Print Request',
    emptyTitle: 'Please select a request', emptyDesc: 'Select a PTO request from the list to view details and process approval.',
    summaryToday: 'Present Today', summaryPending: 'Pending PTO', summaryAbsent: 'Absent / On Leave',
    lblReqNo: 'Req No', lblEmpName: 'Applicant', lblDept: 'Department', lblReqDate: 'Req Date', 
    lblType: 'Leave Type', lblPeriod: 'Period', lblDuration: 'Days Used', lblReason: 'Reason',
    lblRemainingPto: 'Remaining PTO', lblStatus: 'Status',
    tabBasic: 'PTO Request Details', tabApproval: 'Electronic Approval',
    btnApprove: 'Approve', btnReject: 'Reject',
    statusPending: 'Pending', statusApproved: 'Approved', statusRejected: 'Rejected',
    alertExportSuccess: 'The attendance ledger has been successfully saved.',
    alertApprove: 'The PTO request has been approved.', alertReject: 'The PTO request has been rejected.',
    csvTitle: 'Attendance & PTO Ledger',
    csvHeaders: 'Req No,Applicant,Dept,Type,Start Date,End Date,Days,Status',
    csvFileName: 'PTO_Ledger'
  },
  VN: { 
    title: 'Quản lý Chuyên cần & Nghỉ phép', desc: 'Quản lý điểm danh và xử lý các yêu cầu nghỉ phép (phép năm, nghỉ ốm).',
    searchPlaceholder: 'Tìm Tên, Phòng ban hoặc Số Y/C',
    btnExport: 'Tải xuống Sổ cái', btnPrint: 'In Yêu cầu',
    emptyTitle: 'Vui lòng chọn một yêu cầu', emptyDesc: 'Chọn yêu cầu nghỉ phép từ danh sách để xem chi tiết và duyệt.',
    summaryToday: 'Có mặt hôm nay', summaryPending: 'Đang chờ duyệt', summaryAbsent: 'Vắng mặt / Nghỉ phép',
    lblReqNo: 'Số Y/C', lblEmpName: 'Người nộp đơn', lblDept: 'Phòng ban', lblReqDate: 'Ngày nộp', 
    lblType: 'Loại Nghỉ', lblPeriod: 'Thời gian', lblDuration: 'Số ngày', lblReason: 'Lý do',
    lblRemainingPto: 'Phép còn lại', lblStatus: 'Trạng thái',
    tabBasic: 'Chi tiết Yêu cầu Nghỉ phép', tabApproval: 'Phê duyệt Điện tử',
    btnApprove: 'Phê duyệt', btnReject: 'Từ chối',
    statusPending: 'Chờ duyệt', statusApproved: 'Đã duyệt', statusRejected: 'Từ chối',
    alertExportSuccess: 'Sổ cái chuyên cần đã được lưu thành công.',
    alertApprove: 'Yêu cầu nghỉ phép đã được phê duyệt.', alertReject: 'Yêu cầu nghỉ phép đã bị từ chối.',
    csvTitle: 'Sổ cái Chuyên cần & Nghỉ phép',
    csvHeaders: 'Số Y/C,Người nộp,Phòng ban,Loại,Ngày bắt đầu,Ngày kết thúc,Số ngày,Trạng thái',
    csvFileName: 'SoNghiPhep'
  }
};

interface PtoRequest {
  id: string;
  empId: string;
  name: string;
  dept: string;
  type: string;
  startDate: string;
  endDate: string;
  duration: number;
  reason: string;
  status: '대기' | '승인' | '반려';
  reqDate: string;
  remainingPto: number;
}

const initialRequests: PtoRequest[] = [
  { id: 'PTO-260520-01', empId: 'EMP-26001', name: 'Nguyen Van A', dept: '생산부', type: '연차 (Annual Leave)', startDate: '2026-06-01', endDate: '2026-06-03', duration: 3, reason: '개인 사정 및 가족 여행으로 인한 연차 사용', status: '대기', reqDate: '2026-05-20', remainingPto: 12 },
  { id: 'PTO-260519-02', empId: 'EMP-21045', name: '김팀장 (Kim)', dept: '해외영업본부', type: '반차 (Half-Day)', startDate: '2026-05-22', endDate: '2026-05-22', duration: 0.5, reason: '오후 병원 정기 진료', status: '승인', reqDate: '2026-05-19', remainingPto: 8.5 },
  { id: 'PTO-260518-05', empId: 'EMP-25088', name: 'Le Thi B', dept: '품질관리부', type: '병가 (Sick Leave)', startDate: '2026-05-25', endDate: '2026-05-26', duration: 2, reason: '독감 및 고열로 인한 자택 휴식 (진단서 첨부 예정)', status: '반려', reqDate: '2026-05-18', remainingPto: 5 },
  { id: 'PTO-260518-07', empId: 'EMP-23012', name: 'Tran Van C', dept: '물류팀', type: '연차 (Annual Leave)', startDate: '2026-05-29', endDate: '2026-05-29', duration: 1, reason: '은행 업무 및 개인 용무', status: '대기', reqDate: '2026-05-18', remainingPto: 14 }
];

export default function Attendance({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [requests, setRequests] = useState<PtoRequest[]>(initialRequests);
  const [selectedReq, setSelectedReq] = useState<PtoRequest | null>(null);

  const filteredData = useMemo(() => {
    return requests.filter(r => 
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.dept.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, requests]);

  const pendingCount = requests.filter(r => r.status === '대기').length;
  // 가상 수치
  const presentCount = 142;
  const absentCount = 8;

  const handleAction = (status: '승인' | '반려') => {
    if (!selectedReq) return;
    const confirmMsg = status === '승인' ? t.btnApprove : t.btnReject;
    if (confirm(`'${selectedReq.name}'님의 휴가를 ${confirmMsg} 하시겠습니까?`)) {
      const updatedReqs = requests.map(r => r.id === selectedReq.id ? { ...r, status } : r);
      setRequests(updatedReqs);
      setSelectedReq({ ...selectedReq, status });
      alert(status === '승인' ? t.alertApprove : t.alertReject);
    }
  };

  const handleExportLedger = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvTitle}\n\n`;
    csvContent += `${t.csvHeaders}\n`;

    filteredData.forEach(r => {
      const statusText = r.status === '대기' ? t.statusPending : r.status === '승인' ? t.statusApproved : t.statusRejected;
      csvContent += `${r.id},"${r.name}","${r.dept}","${r.type}",${r.startDate},${r.endDate},${r.duration},${statusText}\n`;
    });

    const exportFileName = `${t.csvFileName}_${new Date().toISOString().split('T')[0]}.csv`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: exportFileName,
          types: [{ description: 'CSV File', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
        alert(t.alertExportSuccess);
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = exportFileName;
        link.click();
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error('Export failed:', err);
    }
  };

  return (
    // 💡 전체 스크롤을 위해 min-h-full 적용 및 overflow-hidden 제거
    <div className="w-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px]">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl"><CalendarDays size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <button onClick={handleExportLedger} className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-900 transition-colors shadow-md">
          <Download size={16}/> {t.btnExport}
        </button>
      </div>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0 print:hidden">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.summaryToday}</p>
            <p className="text-2xl font-black text-slate-800 mt-1">{presentCount} <span className="text-sm font-bold text-slate-500">명</span></p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><UserCheck size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-purple-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-purple-500 uppercase tracking-widest">{t.summaryPending}</p>
            <p className="text-2xl font-black text-purple-700 mt-1">{pendingCount} <span className="text-sm font-bold text-purple-500">건</span></p>
          </div>
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600"><Clock size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-rose-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-rose-600 uppercase tracking-widest">{t.summaryAbsent}</p>
            <p className="text-2xl font-black text-rose-700 mt-1">{absentCount} <span className="text-sm font-bold text-rose-500">명</span></p>
          </div>
          <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600"><CalendarX2 size={24}/></div>
        </div>
      </div>

      {/* Main Content Area (전체 화면 스크롤 기반 레이아웃) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0 mt-2">
        
        {/* Left Side: 휴가 신청 목록 */}
        <div className={`md:w-[380px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedReq ? 'hidden md:flex' : 'flex'}`}>
          
          {/* 💡 검색바 Sticky 상단 고정 (스크롤 시 화면 위쪽에 붙음) */}
          <div className="p-5 bg-slate-50 border-b border-slate-100 rounded-tl-2xl md:sticky md:top-0 md:z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-purple-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50">
            {filteredData.map(req => {
              const isPending = req.status === '대기';
              const isApproved = req.status === '승인';
              const statusColor = isPending ? 'bg-purple-100 text-purple-700' : isApproved ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700';
              const statusText = isPending ? t.statusPending : isApproved ? t.statusApproved : t.statusRejected;
              
              return (
                <div 
                  key={req.id} 
                  onClick={() => setSelectedReq(req)} 
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedReq?.id === req.id ? 'shadow-md ring-2 ring-purple-500/30 border-purple-300 bg-purple-50/30' : 'hover:border-purple-300 shadow-sm bg-white border-slate-200'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-black tracking-widest text-slate-500">{req.id}</span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded ${statusColor}`}>{statusText}</span>
                  </div>
                  <p className="text-base font-black text-slate-900 truncate mt-1">{req.name}</p>
                  <p className="text-xs font-bold text-slate-500 mt-1 flex items-center gap-1"><Building size={12}/> {req.dept} - {req.type}</p>
                  
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-xs font-bold text-slate-500">
                    <span className="text-slate-400">{req.startDate}</span>
                    <span className="font-black text-purple-700 bg-purple-100 px-2 rounded-md">{req.duration} Days</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 상세 내역 및 결재 화면 */}
        <div className={`flex-1 flex flex-col bg-slate-50 print:bg-white print:overflow-visible rounded-r-2xl ${!selectedReq ? 'hidden md:flex' : 'flex'}`}>
          {selectedReq ? (
            <div className="flex flex-col">
              
              {/* 💡 상세 정보 툴바 Sticky 상단 고정 */}
              <div className="bg-slate-800 px-5 py-4 flex justify-between items-center text-white shrink-0 print:hidden shadow-md md:rounded-tr-2xl md:sticky md:top-0 md:z-20">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <FileText size={20} className="shrink-0 text-purple-400"/>
                  <h3 className="font-bold truncate text-lg">{selectedReq.id} <span className="text-sm font-normal text-slate-400 ml-2">휴가 신청서</span></h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => setSelectedReq(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                  <button onClick={() => window.print()} className="flex items-center gap-1.5 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm"><Printer size={14}/> <span className="hidden sm:inline">{t.btnPrint}</span></button>
                </div>
              </div>

              {/* Detail Content (페이지 스크롤에 맞춰 자연스럽게 높이 확장) */}
              <div className="p-6 sm:p-10 flex flex-col gap-8">
                
                {/* 결재 상태 헤더 */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                      {selectedReq.name} <span className="text-base text-slate-500 font-bold">({selectedReq.dept})</span>
                    </h2>
                    <p className="text-sm font-bold text-slate-400 mt-2">신청 일자: {selectedReq.reqDate}</p>
                  </div>
                  <div className={`px-4 py-2 rounded-xl border-2 font-black text-lg ${
                    selectedReq.status === '대기' ? 'bg-purple-50 text-purple-600 border-purple-200' :
                    selectedReq.status === '승인' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                    'bg-rose-50 text-rose-600 border-rose-200'
                  }`}>
                    {selectedReq.status === '대기' ? t.statusPending : selectedReq.status === '승인' ? t.statusApproved : t.statusRejected}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* 신청 상세 내역 */}
                  <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden h-fit">
                    <div className="bg-slate-50 px-6 py-4 flex items-center gap-2 border-b border-slate-100">
                      <FileText size={18} className="text-slate-500"/>
                      <h3 className="text-sm font-black text-slate-700 tracking-widest">{t.tabBasic}</h3>
                    </div>
                    <div className="p-6 space-y-6 text-sm">
                      <div className="grid grid-cols-2 gap-6 border-b border-slate-100 pb-6">
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblType}</p>
                          <p className="font-bold text-slate-800">{selectedReq.type}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblRemainingPto}</p>
                          <p className="font-black text-purple-700 bg-purple-50 px-3 py-1 inline-block rounded-lg">{selectedReq.remainingPto} 일 (Days)</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6 border-b border-slate-100 pb-6">
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblPeriod}</p>
                          <p className="font-bold text-slate-800">{selectedReq.startDate} ~ {selectedReq.endDate}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblDuration}</p>
                          <p className="font-black text-slate-800 text-lg">{selectedReq.duration} <span className="text-xs text-slate-500">Days</span></p>
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{t.lblReason}</p>
                        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl font-bold text-slate-700 whitespace-pre-wrap leading-loose">
                          {selectedReq.reason}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 전자 결재 (Approval Workflow) */}
                  <div className="space-y-6">
                    <div className="bg-white border-2 border-purple-100 rounded-2xl shadow-sm overflow-hidden">
                      <div className="bg-purple-50 px-6 py-4 flex items-center gap-2 border-b border-purple-100">
                        <CheckCircle size={18} className="text-purple-600"/>
                        <h3 className="text-sm font-black text-purple-800 tracking-widest">{t.tabApproval}</h3>
                      </div>
                      <div className="p-6">
                        {selectedReq.status === '대기' ? (
                          <div className="space-y-6">
                            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start gap-3">
                              <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5"/>
                              <p className="text-sm font-bold text-amber-800">
                                해당 직원의 잔여 연차({selectedReq.remainingPto}일)에서 {selectedReq.duration}일이 차감됩니다. 내용을 확인 후 결재를 진행해주세요.
                              </p>
                            </div>
                            <div className="flex gap-4">
                              <button onClick={() => handleAction('반려')} className="flex-1 flex items-center justify-center gap-2 py-4 bg-white border-2 border-rose-200 text-rose-600 font-black rounded-xl hover:bg-rose-50 transition-colors">
                                <XCircle size={18}/> {t.btnReject}
                              </button>
                              <button onClick={() => handleAction('승인')} className="flex-1 flex items-center justify-center gap-2 py-4 bg-purple-600 text-white font-black rounded-xl hover:bg-purple-700 shadow-md transition-all">
                                <CheckCircle size={18}/> {t.btnApprove}
                              </button>
                            </div>
                          </div>
                        ) : selectedReq.status === '승인' ? (
                          <div className="text-center py-10 space-y-4">
                            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                              <CheckCircle size={40} className="text-emerald-600"/>
                            </div>
                            <p className="font-black text-xl text-slate-800">승인 완료</p>
                            <p className="text-sm font-bold text-slate-500">해당 휴가 신청이 정상적으로 승인 및 차감 처리되었습니다.</p>
                          </div>
                        ) : (
                          <div className="text-center py-10 space-y-4">
                            <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto">
                              <XCircle size={40} className="text-rose-600"/>
                            </div>
                            <p className="font-black text-xl text-slate-800">반려됨</p>
                            <p className="text-sm font-bold text-slate-500">해당 휴가 신청이 반려 처리되었습니다.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50/50 rounded-r-2xl">
              <CalendarDays size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}