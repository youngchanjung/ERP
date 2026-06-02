import React, { useState, useMemo } from 'react';
import { 
  Calculator, Search, Download, CheckCircle, Send, 
  Lock, AlertCircle, Users, DollarSign, FileText, 
  ChevronRight, ArrowRightLeft, CheckSquare
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '급여 대장 마감 및 회계 연동', desc: '월별 급여 대장을 최종 마감하고 ERP 회계 모듈로 전표를 연동합니다.',
    searchPlaceholder: '마감 월 검색 (예: 2026-05)',
    btnExport: '급여 대장 다운로드',
    emptyTitle: '좌측에서 마감할 월을 선택해주세요', emptyDesc: '목록에서 특정 월을 선택하시면 상세 급여 내역을 확인하고 마감할 수 있습니다.',
    summaryGross: '총 지급액 (Gross Pay)', summaryDeduct: '총 공제액 (Deductions)', summaryNet: '실 지급액 (Net Pay)',
    lblEmpName: '성명', lblDept: '부서', lblGrossPay: '지급 총액', lblDeductions: '공제 총액', lblNetPay: '실 지급액',
    statusPending: '마감 대기', statusClosed: '마감 완료', statusSynced: '회계 연동됨',
    btnClosePayroll: '급여 대장 마감하기', btnSyncAcc: '회계 전표 연동 (ERP)',
    alertClosed: '급여 대장이 성공적으로 마감되었습니다. 이제 회계 연동이 가능합니다.',
    alertSynced: '회계 전표 연동이 완료되었습니다.',
    msgLocked: '해당 월의 급여 대장이 마감되었습니다. 수정이 불가능합니다.',
    msgSynced: '회계 시스템으로 전표 이관이 완료되어 데이터가 완전히 잠겼습니다.',
    csvTitle: '급여 대장',
    csvHeaders: '사번,성명,부서,지급총액,공제총액,실지급액',
    csvFileName: '급여대장'
  },
  EN: { 
    title: 'Payroll Closing & Accounting Sync', desc: 'Finalize monthly payroll ledgers and sync journal entries to the ERP accounting module.',
    searchPlaceholder: 'Search month (e.g., 2026-05)',
    btnExport: 'Download Ledger',
    emptyTitle: 'Please select a month', emptyDesc: 'Select a month from the list to view details and close payroll.',
    summaryGross: 'Total Gross Pay', summaryDeduct: 'Total Deductions', summaryNet: 'Total Net Pay',
    lblEmpName: 'Name', lblDept: 'Department', lblGrossPay: 'Gross Pay', lblDeductions: 'Deductions', lblNetPay: 'Net Pay',
    statusPending: 'Pending', statusClosed: 'Closed', statusSynced: 'Accounting Synced',
    btnClosePayroll: 'Close Payroll Ledger', btnSyncAcc: 'Sync to Accounting (ERP)',
    alertClosed: 'Payroll ledger has been successfully closed. You can now sync to accounting.',
    alertSynced: 'Journal entries have been successfully synced to accounting.',
    msgLocked: 'The payroll ledger for this month is closed and cannot be modified.',
    msgSynced: 'Data is completely locked as journal entries have been transferred to the accounting system.',
    csvTitle: 'Payroll Ledger',
    csvHeaders: 'Emp ID,Name,Department,Gross Pay,Deductions,Net Pay',
    csvFileName: 'PayrollLedger'
  },
  VN: { 
    title: 'Chốt Lương & Đồng bộ Kế toán', desc: 'Chốt sổ lương hàng tháng và đồng bộ bút toán sang phân hệ kế toán ERP.',
    searchPlaceholder: 'Tìm tháng (VD: 2026-05)',
    btnExport: 'Tải xuống Sổ lương',
    emptyTitle: 'Vui lòng chọn một tháng', emptyDesc: 'Chọn một tháng từ danh sách để xem chi tiết và chốt lương.',
    summaryGross: 'Tổng lương Gross', summaryDeduct: 'Tổng khấu trừ', summaryNet: 'Thực lãnh (Net)',
    lblEmpName: 'Họ tên', lblDept: 'Phòng ban', lblGrossPay: 'Tổng thu nhập', lblDeductions: 'Khấu trừ', lblNetPay: 'Thực lãnh',
    statusPending: 'Chờ chốt', statusClosed: 'Đã chốt', statusSynced: 'Đã đồng bộ KT',
    btnClosePayroll: 'Chốt Sổ Lương', btnSyncAcc: 'Đồng bộ Kế toán (ERP)',
    alertClosed: 'Sổ lương đã được chốt thành công. Bây giờ bạn có thể đồng bộ kế toán.',
    alertSynced: 'Bút toán đã được đồng bộ thành công sang hệ thống kế toán.',
    msgLocked: 'Sổ lương của tháng này đã được chốt và không thể sửa đổi.',
    msgSynced: 'Dữ liệu đã bị khóa hoàn toàn do bút toán đã được chuyển sang hệ thống kế toán.',
    csvTitle: 'Sổ Lương',
    csvHeaders: 'Mã NV,Họ tên,Phòng ban,Tổng lương,Khấu trừ,Thực lãnh',
    csvFileName: 'SoLuong'
  }
};

interface PayrollRecord {
  id: string;
  empId: string;
  empName: string;
  dept: string;
  grossPay: number;
  deductions: number;
  netPay: number;
}

interface PayrollMonth {
  id: string;
  month: string;
  currency: string;
  status: '대기' | '마감 완료' | '회계 연동됨';
  records: PayrollRecord[];
}

// 💡 가상 급여 데이터 (2026-05, 2026-04)
const mockPayrollData: PayrollMonth[] = [
  {
    id: 'PR-2605', month: '2026-05', currency: 'KRW', status: '대기',
    records: [
      { id: '1', empId: 'EMP-21045', empName: '김팀장', dept: '해외영업본부', grossPay: 6500000, deductions: 850000, netPay: 5650000 },
      { id: '2', empId: 'EMP-25088', empName: '이대리', dept: '해외영업본부', grossPay: 4500000, deductions: 550000, netPay: 3950000 },
      { id: '3', empId: 'EMP-26001', empName: 'Nguyen Van A', dept: '생산부', grossPay: 1500000, deductions: 120000, netPay: 1380000 },
      { id: '4', empId: 'EMP-23012', empName: 'Tran Van C', dept: '물류팀', grossPay: 1800000, deductions: 150000, netPay: 1650000 },
    ]
  },
  {
    id: 'PR-2604', month: '2026-04', currency: 'KRW', status: '회계 연동됨',
    records: [
      { id: '1', empId: 'EMP-21045', empName: '김팀장', dept: '해외영업본부', grossPay: 6500000, deductions: 850000, netPay: 5650000 },
      { id: '2', empId: 'EMP-25088', empName: '이대리', dept: '해외영업본부', grossPay: 4300000, deductions: 520000, netPay: 3780000 },
      { id: '3', empId: 'EMP-26001', empName: 'Nguyen Van A', dept: '생산부', grossPay: 1450000, deductions: 110000, netPay: 1340000 },
      { id: '4', empId: 'EMP-23012', empName: 'Tran Van C', dept: '물류팀', grossPay: 1750000, deductions: 145000, netPay: 1605000 },
    ]
  }
];

export default function PayrollClosing({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [payrollMonths, setPayrollMonths] = useState<PayrollMonth[]>(mockPayrollData);
  const [selectedMonth, setSelectedMonth] = useState<PayrollMonth | null>(null);

  const filteredMonths = useMemo(() => {
    return payrollMonths.filter(pm => pm.month.includes(searchTerm));
  }, [searchTerm, payrollMonths]);

  const formatMoney = (val: number, currency: string) => {
    if (currency === 'USD') return `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (currency === 'VND') return `${Math.round(val).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  const calcTotals = (records: PayrollRecord[]) => {
    return records.reduce((acc, curr) => ({
      gross: acc.gross + curr.grossPay,
      deduct: acc.deduct + curr.deductions,
      net: acc.net + curr.netPay
    }), { gross: 0, deduct: 0, net: 0 });
  };

  const handleClosePayroll = () => {
    if (!selectedMonth) return;
    if (confirm(`[${selectedMonth.month}] 급여 대장을 마감하시겠습니까?\n마감 후에는 개별 급여 내역을 수정할 수 없습니다.`)) {
      const updated = payrollMonths.map(pm => pm.id === selectedMonth.id ? { ...pm, status: '마감 완료' as const } : pm);
      setPayrollMonths(updated);
      setSelectedMonth({ ...selectedMonth, status: '마감 완료' });
      alert(t.alertClosed);
    }
  };

  const handleSyncAccounting = () => {
    if (!selectedMonth) return;
    if (confirm(`[${selectedMonth.month}] 급여 데이터를 재무/회계 시스템으로 연동(전표 생성)하시겠습니까?\n이 작업은 되돌릴 수 없습니다.`)) {
      const updated = payrollMonths.map(pm => pm.id === selectedMonth.id ? { ...pm, status: '회계 연동됨' as const } : pm);
      setPayrollMonths(updated);
      setSelectedMonth({ ...selectedMonth, status: '회계 연동됨' });
      alert(t.alertSynced);
    }
  };

  const handleExportLedger = async () => {
    if (!selectedMonth) return;
    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvTitle} - ${selectedMonth.month}\n\n`;
    csvContent += `${t.csvHeaders}\n`;

    selectedMonth.records.forEach(r => {
      csvContent += `${r.empId},"${r.empName}","${r.dept}",${r.grossPay},${r.deductions},${r.netPay}\n`;
    });

    const exportFileName = `${t.csvFileName}_${selectedMonth.month}.csv`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: exportFileName,
          types: [{ description: 'CSV File', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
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
    // 💡 전체 화면 스크롤: min-h-screen 적용, overflow-hidden 제거
    <div className="w-full min-h-screen flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Calculator size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      {/* Main Content Area (전체 화면 스크롤 기반 Split Layout) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0 flex-1">
        
        {/* Left Side: 마감 월 목록 */}
        <div className={`md:w-[350px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedMonth ? 'hidden md:flex' : 'flex'}`}>
          {/* 💡 검색바 Sticky 상단 고정 */}
          <div className="p-5 bg-slate-50 border-b border-slate-100 rounded-tl-2xl md:sticky md:top-0 md:z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50 h-full">
            {filteredMonths.map(pm => {
              const isPending = pm.status === '대기';
              const isClosed = pm.status === '마감 완료';
              const isSynced = pm.status === '회계 연동됨';
              const statusColor = isPending ? 'bg-amber-100 text-amber-700' : isClosed ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700';
              const statusText = isPending ? t.statusPending : isClosed ? t.statusClosed : t.statusSynced;
              const totals = calcTotals(pm.records);

              return (
                <div 
                  key={pm.id} 
                  onClick={() => setSelectedMonth(pm)} 
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedMonth?.id === pm.id ? 'shadow-md ring-2 ring-indigo-500/30 border-indigo-300 bg-indigo-50/30' : 'hover:border-indigo-300 shadow-sm bg-white border-slate-200'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-base font-black text-slate-900">{pm.month}</span>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-md ${statusColor}`}>{statusText}</span>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-end">
                    <div className="text-[10px] font-bold text-slate-400">{t.summaryNet}</div>
                    <span className="text-sm font-black text-indigo-700">
                      {formatMoney(totals.net, pm.currency)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 상세 급여 대장 및 마감 작업 뷰 */}
        <div className={`flex-1 flex flex-col bg-slate-50 print:bg-white print:overflow-visible rounded-r-2xl ${!selectedMonth ? 'hidden md:flex' : 'flex'}`}>
          {selectedMonth ? (
            <div className="flex flex-col">
              
              {/* 💡 Detail Toolbar (Sticky 상단 고정) */}
              <div className="bg-slate-800 px-5 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white shrink-0 print:hidden shadow-md md:rounded-tr-2xl md:sticky md:top-0 md:z-20">
                <div className="flex items-center gap-3">
                  <FileText size={20} className="shrink-0 text-indigo-400"/>
                  <h3 className="font-bold truncate text-lg">{selectedMonth.month} <span className="text-sm font-normal text-slate-400 ml-2">급여 대장</span></h3>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button onClick={handleExportLedger} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm flex-1 sm:flex-none">
                    <Download size={14}/> <span className="hidden sm:inline">{t.btnExport}</span>
                  </button>
                  
                  {selectedMonth.status === '대기' && (
                    <button onClick={handleClosePayroll} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-black transition-colors shadow-sm animate-pulse flex-1 sm:flex-none">
                      <CheckSquare size={14}/> {t.btnClosePayroll}
                    </button>
                  )}
                  {selectedMonth.status === '마감 완료' && (
                    <button onClick={handleSyncAccounting} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs font-black transition-colors shadow-sm animate-pulse flex-1 sm:flex-none">
                      <ArrowRightLeft size={14}/> {t.btnSyncAcc}
                    </button>
                  )}
                </div>
              </div>

              {/* Detail Content (자연스러운 페이지 스크롤) */}
              <div className="p-6 sm:p-10 flex flex-col gap-8">
                
                {/* 💡 상태 안내 배너 */}
                {selectedMonth.status === '마감 완료' && (
                  <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl flex items-start gap-4">
                    <CheckCircle size={20} className="text-blue-600 mt-0.5 shrink-0"/>
                    <div>
                      <h3 className="text-base font-black text-blue-900">{t.msgLocked}</h3>
                      <p className="text-sm font-bold text-blue-700 mt-1">회계 부서로 전표를 이관하려면 우측 상단의 [회계 전표 연동] 버튼을 클릭하십시오.</p>
                    </div>
                  </div>
                )}
                {selectedMonth.status === '회계 연동됨' && (
                  <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl flex items-start gap-4">
                    <Lock size={20} className="text-emerald-600 mt-0.5 shrink-0"/>
                    <div>
                      <h3 className="text-base font-black text-emerald-900">{t.msgSynced}</h3>
                    </div>
                  </div>
                )}

                {/* Dashboard Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.summaryGross}</p>
                      <p className="text-xl font-black text-slate-800 mt-1">{formatMoney(calcTotals(selectedMonth.records).gross, selectedMonth.currency)}</p>
                    </div>
                    <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400"><DollarSign size={20}/></div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-rose-200 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black text-rose-500 uppercase tracking-widest">{t.summaryDeduct}</p>
                      <p className="text-xl font-black text-rose-700 mt-1">- {formatMoney(calcTotals(selectedMonth.records).deduct, selectedMonth.currency)}</p>
                    </div>
                    <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center text-rose-500"><AlertCircle size={20}/></div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-indigo-200 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black text-indigo-600 uppercase tracking-widest">{t.summaryNet}</p>
                      <p className="text-xl font-black text-indigo-700 mt-1">{formatMoney(calcTotals(selectedMonth.records).net, selectedMonth.currency)}</p>
                    </div>
                    <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600"><CheckCircle size={20}/></div>
                  </div>
                </div>

                {/* Payroll Data Table */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-slate-50 px-6 py-4 flex items-center gap-2 border-b border-slate-200">
                    <Users size={18} className="text-slate-500"/>
                    <h3 className="text-sm font-black text-slate-700 tracking-widest">임직원별 급여 명세 목록</h3>
                  </div>
                  <div className="overflow-x-auto w-full p-0">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                      <thead className="bg-slate-100 border-b-2 border-slate-200 text-xs font-black text-slate-500 uppercase">
                        <tr>
                          <th className="p-4">사번</th>
                          <th className="p-4">{t.lblEmpName}</th>
                          <th className="p-4">{t.lblDept}</th>
                          <th className="p-4 text-right">{t.lblGrossPay}</th>
                          <th className="p-4 text-right text-rose-500">{t.lblDeductions}</th>
                          <th className="p-4 text-right text-indigo-600">{t.lblNetPay}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedMonth.records.map((record) => (
                          <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                            <td className="p-4 text-xs font-bold text-slate-400">{record.empId}</td>
                            <td className="p-4 font-black text-slate-800">{record.empName}</td>
                            <td className="p-4 text-xs font-bold text-slate-500">{record.dept}</td>
                            <td className="p-4 text-right font-bold text-slate-700">{formatMoney(record.grossPay, selectedMonth.currency)}</td>
                            <td className="p-4 text-right font-bold text-rose-500">- {formatMoney(record.deductions, selectedMonth.currency)}</td>
                            <td className="p-4 text-right font-black text-indigo-700">{formatMoney(record.netPay, selectedMonth.currency)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-slate-50 border-t-2 border-slate-300">
                        <tr>
                          <th colSpan={3} className="p-4 text-right font-black text-slate-600">합계 (Totals):</th>
                          <td className="p-4 text-right font-black text-slate-800">{formatMoney(calcTotals(selectedMonth.records).gross, selectedMonth.currency)}</td>
                          <td className="p-4 text-right font-black text-rose-600">- {formatMoney(calcTotals(selectedMonth.records).deduct, selectedMonth.currency)}</td>
                          <td className="p-4 text-right font-black text-xl text-indigo-700">{formatMoney(calcTotals(selectedMonth.records).net, selectedMonth.currency)}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50/50 rounded-r-2xl">
              <Calculator size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}