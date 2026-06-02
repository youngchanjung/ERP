import { useState, useMemo } from 'react';
import { 
  Wallet, Search, Download, Building, DollarSign, 
  AlertCircle, TrendingDown, BrainCircuit, X, 
  CheckCircle, FileSearch, AlertTriangle, FileText, Hash 
} from 'lucide-react'; // 💡 Hash 아이콘 import 추가됨!

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '여신 및 미수금 분석 센터 (Sales Credit)', desc: '계정별 원장의 거래처별 미수금을 확인하고, AI 계약 분석을 통해 연체 리스크를 파악합니다.',
    searchPlaceholder: '거래처명 또는 사업자번호 검색',
    btnExport: '미수금 대장 다운로드', btnReport: '추심 보고서 인쇄',
    emptyTitle: '좌측에서 거래처를 선택해주세요', emptyDesc: '거래처를 클릭하시면 상세 미수 내역과 AI 기반 계약서 분석 리포트가 안전하게 로드됩니다.',
    summaryTotalAR: '총 미수금 (Total A/R)', summaryOverdue: '총 연체 금액 (Overdue)', summaryRisk: '위험/주의 거래처',
    lblCreditLimit: '여신 한도 (Credit Limit)', lblUsedCredit: '여신 사용율',
    lblInvoiceList: '미수금 및 청구 내역 (Account Receivables)', lblAiAnalysis: 'AI 채권 및 계약서 종합 분석 리포트',
    colInvoiceNo: '청구(SO) 번호', colIssueDate: '청구 일자', colDueDate: '결제 기한', colAmount: '청구 금액', colBalance: '미수 잔액', colStatus: '상태',
    statusNormal: '정상 대기', statusOverdue: '연체중', statusPaid: '결제 완료',
    alertExportSuccess: '미수금 현황 대장 엑셀 파일이 성공적으로 저장되었습니다.',
    csvTitle: '여신 및 미수금 대장',
    csvHeaders: '거래처,여신한도,총미수금,연체금액,사용율,상태',
    csvFileName: '미수금현황대장'
  },
  EN: { 
    title: 'Sales Credit & A/R Analysis', desc: 'Check A/R by partner and manage overdue credit risks through AI contract analysis.',
    searchPlaceholder: 'Search Customer Name or Reg No',
    btnExport: 'Download Ledger', btnReport: 'Print Report',
    emptyTitle: 'Please select a customer', emptyDesc: 'Click a customer to safely load detailed A/R records and AI-driven analysis reports.',
    summaryTotalAR: 'Total A/R', summaryOverdue: 'Total Overdue', summaryRisk: 'Risk Customers',
    lblCreditLimit: 'Credit Limit', lblUsedCredit: 'Credit Usage',
    lblInvoiceList: 'Invoices & Receivables', lblAiAnalysis: 'AI Credit & Contract Analysis Report',
    colInvoiceNo: 'Invoice (SO) No', colIssueDate: 'Issue Date', colDueDate: 'Due Date', colAmount: 'Amount', colBalance: 'Balance', colStatus: 'Status',
    statusNormal: 'Normal', statusOverdue: 'Overdue', statusPaid: 'Paid',
    alertExportSuccess: 'The A/R ledger has been successfully saved.',
    csvTitle: 'A/R Ledger',
    csvHeaders: 'Customer,Credit Limit,Total A/R,Overdue,Usage(%),Status',
    csvFileName: 'AR_Ledger'
  },
  VN: { 
    title: 'Phân tích Tín dụng & Công nợ', desc: 'Kiểm tra công nợ theo đối tác và quản lý rủi ro thông qua phân tích hợp đồng AI.',
    searchPlaceholder: 'Tìm tên Khách hàng hoặc MST',
    btnExport: 'Tải xuống Sổ cái', btnReport: 'In Báo cáo',
    emptyTitle: 'Vui lòng chọn một khách hàng', emptyDesc: 'Nhấp vào khách hàng để tải an toàn chi tiết công nợ và báo cáo phân tích AI.',
    summaryTotalAR: 'Tổng Công nợ (A/R)', summaryOverdue: 'Tổng Quá hạn', summaryRisk: 'KH Rủi ro',
    lblCreditLimit: 'Hạn mức Tín dụng', lblUsedCredit: 'Tỷ lệ Sử dụng',
    lblInvoiceList: 'Hóa đơn & Công nợ', lblAiAnalysis: 'Báo cáo Phân tích Tín dụng & Hợp đồng AI',
    colInvoiceNo: 'Số Hóa đơn (SO)', colIssueDate: 'Ngày xuất', colDueDate: 'Hạn thanh toán', colAmount: 'Số tiền', colBalance: 'Còn lại', colStatus: 'Trạng thái',
    statusNormal: 'Bình thường', statusOverdue: 'Quá hạn', statusPaid: 'Đã thanh toán',
    alertExportSuccess: 'Sổ công nợ đã được lưu thành công.',
    csvTitle: 'Sổ Công nợ Khách hàng',
    csvHeaders: 'Khách hàng,Hạn mức,Tổng Công nợ,Quá hạn,Sử dụng(%),Trạng thái',
    csvFileName: 'SoCongNo'
  }
};

interface Invoice {
  id: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  balance: number;
  status: '정상' | '연체' | '완료';
}

interface CustomerAR {
  id: string;
  name: string;
  regNo: string;
  currency: string;
  creditLimit: number;
  invoices: Invoice[];
  aiAnalysis: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
}

const mockARData: CustomerAR[] = [
  {
    id: 'CUST-001', name: '하노이 R&D 센터', regNo: '0101234567', currency: 'VND', creditLimit: 20000000000, riskLevel: 'LOW',
    invoices: [
      { id: 'INV-2026-0501', issueDate: '2026-05-01', dueDate: '2026-06-15', amount: 4500000000, balance: 4500000000, status: '정상' },
      { id: 'INV-2026-0415', issueDate: '2026-04-15', dueDate: '2026-05-15', amount: 1500000000, balance: 0, status: '완료' }
    ],
    aiAnalysis: "💡 [AI 계약 및 채권 분석 결과]\n• 계약 조항 적용: 물품공급계약서 제12조 대금 지급 조건 (선금 30% / 중도금 40% / 잔금 30%) 정상 준수 중\n• 채권 상태: 잔여 여신 한도가 충분하며(약 77.5% 여유), 과거 결제 이력이 매우 우수합니다.\n• 조치 권고: 현재 미수금은 모두 결제 기한 내에 존재합니다. 지속적인 최우수 거래처로 분류하여 안정적인 출하를 유지하십시오."
  },
  {
    id: 'CUST-002', name: '한국 스마트건축', regNo: '123-45-67890', currency: 'KRW', creditLimit: 500000000, riskLevel: 'HIGH',
    invoices: [
      { id: 'INV-2026-0310', issueDate: '2026-03-10', dueDate: '2026-04-30', amount: 250000000, balance: 250000000, status: '연체' },
      { id: 'INV-2026-0420', issueDate: '2026-04-20', dueDate: '2026-05-20', amount: 180000000, balance: 180000000, status: '연체' }
    ],
    aiAnalysis: "⚠️ [AI 연체 리스크 경고]\n• 계약 조항 적용: 공급계약서 제4조 및 제7조 (지체상금 및 손해배상) 발동 조건 충족\n• 채권 상태: 총 2건의 청구가 연체 중이며, 미수 잔액이 여신 한도의 86.0%에 도달하여 재무적 위험이 매우 높습니다. (최장 연체일: 29일)\n• 조치 권고: 지연 이자(12%/년)가 발생 중입니다. 즉각적인 내용증명 발송 및 신규 제품 출하 전면 보류 조치가 필요합니다."
  },
  {
    id: 'CUST-003', name: '삼성전자 (박닌)', regNo: '0309876543', currency: 'USD', creditLimit: 500000, riskLevel: 'MEDIUM',
    invoices: [
      { id: 'INV-2026-0405', issueDate: '2026-04-05', dueDate: '2026-05-25', amount: 120000, balance: 120000, status: '연체' },
      { id: 'INV-2026-0510', issueDate: '2026-05-10', dueDate: '2026-06-25', amount: 85000, balance: 85000, status: '정상' }
    ],
    aiAnalysis: "🔍 [AI 채권 모니터링 결과]\n• 계약 조항 적용: 삼성전자 표준 구매계약서 제10조 (검수 후 30일 이내 T/T 결제)\n• 채권 상태: 1건(INV-2026-0405)이 단기 연체(4일 경과) 중이나, 글로벌 우량 기업으로 최종 대손 리스크는 낮습니다.\n• 조치 권고: 내부 결제 품의 지연으로 추정됩니다. 계약상 단기 지연에 대한 페널티 유예가 적용되므로, 강제 추심보다는 영업 담당자를 통한 우호적 지급 독촉을 권장합니다."
  }
];

export default function SalesCredit({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCust, setSelectedCust] = useState<CustomerAR | null>(null);

  const filteredData = useMemo(() => {
    return mockARData.filter(d => 
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      d.regNo.includes(searchTerm)
    );
  }, [searchTerm]);

  const formatMoney = (val: number, currency: string) => {
    const safeVal = val || 0;
    if (currency === 'USD') return `$${safeVal.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (currency === 'VND') return `${Math.round(safeVal).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(safeVal).toLocaleString('ko-KR')}`;
  };

  const calcTotalBalance = (invoices: Invoice[]) => {
    if (!invoices) return 0;
    return invoices.reduce((sum, inv) => sum + (inv.balance || 0), 0);
  };

  const calcOverdueBalance = (invoices: Invoice[]) => {
    if (!invoices) return 0;
    return invoices.filter(i => i.status === '연체').reduce((sum, inv) => sum + (inv.balance || 0), 0);
  };

  const handleSelectCustomer = (cust: CustomerAR) => {
    setSelectedCust(cust);
  };

  const totalRiskCount = mockARData.filter(d => d.riskLevel === 'HIGH').length;

  const handleExportLedger = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvTitle}\n\n`;
    csvContent += `${t.csvHeaders}\n`;

    filteredData.forEach(d => {
      const totalAR = calcTotalBalance(d.invoices);
      const overdue = calcOverdueBalance(d.invoices);
      const usage = d.creditLimit > 0 ? ((totalAR / d.creditLimit) * 100).toFixed(1) : '0.0';
      csvContent += `"${d.name}",${d.creditLimit},${totalAR},${overdue},${usage}%,${d.riskLevel}\n`;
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
    <div className="w-full min-h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px]">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl"><Wallet size={24}/></div>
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
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.summaryTotalAR}</p>
            <p className="text-2xl font-black text-slate-800 mt-1">₩ 8,750,000,000</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><DollarSign size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-rose-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-rose-500 uppercase tracking-widest">{t.summaryOverdue}</p>
            <p className="text-2xl font-black text-rose-700 mt-1">₩ 430,000,000</p>
          </div>
          <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600"><TrendingDown size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-amber-600 uppercase tracking-widest">{t.summaryRisk}</p>
            <p className="text-2xl font-black text-amber-700 mt-1">{totalRiskCount} <span className="text-sm">건</span></p>
          </div>
          <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600"><AlertTriangle size={24}/></div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0 mt-2">
        
        {/* Left Side: 거래처 목록 */}
        <div className={`md:w-[400px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedCust ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-5 bg-slate-50 border-b border-slate-100 sticky top-0 z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-rose-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50">
            {filteredData.map(cust => {
              const totalAR = calcTotalBalance(cust.invoices);
              const isRisk = cust.riskLevel === 'HIGH';
              const riskColor = isRisk ? 'bg-rose-50 border-rose-300' : cust.riskLevel === 'MEDIUM' ? 'bg-amber-50 border-amber-300' : 'bg-white border-slate-200';
              
              return (
                <div 
                  key={cust.id} 
                  onClick={() => handleSelectCustomer(cust)} 
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedCust?.id === cust.id ? 'shadow-md ring-2 ring-rose-500/30' : `hover:border-rose-300 shadow-sm ${riskColor}`}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black tracking-widest text-slate-500">{cust.id}</span>
                    {isRisk && <span className="text-[10px] font-black px-2 py-0.5 rounded bg-rose-100 text-rose-700 animate-pulse">RISK</span>}
                  </div>
                  <p className="text-base font-black text-slate-900 truncate mt-1">{cust.name}</p>
                  
                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-end">
                    <div className="text-[10px] font-bold text-slate-400">총 미수금</div>
                    <span className={`text-sm font-black ${isRisk ? 'text-rose-700' : 'text-slate-800'}`}>
                      {formatMoney(totalAR, cust.currency)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 상세 미수 내역 및 AI 분석 리포트 */}
        <div className={`flex-1 flex flex-col bg-slate-50 print:bg-white print:overflow-visible ${!selectedCust ? 'hidden md:flex' : 'flex'}`}>
          {selectedCust ? (
            <div className="flex flex-col">
              
              <div className="bg-slate-800 px-5 py-4 flex justify-between items-center text-white shrink-0 print:hidden shadow-md sticky top-0 z-20">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <Building size={20} className="shrink-0 text-slate-300"/>
                  <h3 className="font-bold truncate text-lg">{selectedCust.name}</h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => setSelectedCust(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                  <button onClick={() => window.print()} className="flex items-center gap-1.5 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm"><FileText size={14}/> {t.btnReport}</button>
                </div>
              </div>

              <div className="p-6 sm:p-10 flex flex-col gap-8">
                
                {/* Header Info & Credit Progress */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <p className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><Hash size={14}/> 사업자번호: {selectedCust.regNo}</p>
                      <h2 className="text-2xl font-black text-slate-800 mt-1">{selectedCust.name}</h2>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblCreditLimit}</p>
                      <p className="text-xl font-black text-slate-900">{formatMoney(selectedCust.creditLimit, selectedCust.currency)}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-black text-slate-600">
                      <span>{t.lblUsedCredit}</span>
                      <span>
                        {selectedCust.creditLimit > 0 
                          ? ((calcTotalBalance(selectedCust.invoices) / selectedCust.creditLimit) * 100).toFixed(1) 
                          : '0.0'}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
                      <div className={`h-full rounded-full transition-all duration-1000 ${selectedCust.riskLevel === 'HIGH' ? 'bg-rose-500' : selectedCust.riskLevel === 'MEDIUM' ? 'bg-amber-400' : 'bg-blue-500'}`} 
                           style={{ width: `${selectedCust.creditLimit > 0 ? Math.min((calcTotalBalance(selectedCust.invoices) / selectedCust.creditLimit) * 100, 100) : 0}%` }}></div>
                    </div>
                  </div>
                </div>

                {/* AI 채권 및 계약 분석 리포트 */}
                <div className="bg-white border-2 border-indigo-100 rounded-2xl shadow-sm overflow-hidden">
                  <div className="bg-indigo-50 px-6 py-4 flex items-center gap-2 border-b border-indigo-100">
                    <BrainCircuit size={20} className="text-indigo-600"/>
                    <h3 className="text-sm font-black text-indigo-900 tracking-widest">{t.lblAiAnalysis}</h3>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-white to-indigo-50/30">
                    <div className="flex items-start gap-4">
                      {selectedCust.riskLevel === 'HIGH' ? (
                        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0"><AlertTriangle size={24}/></div>
                      ) : selectedCust.riskLevel === 'MEDIUM' ? (
                        <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0"><AlertCircle size={24}/></div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"><CheckCircle size={24}/></div>
                      )}
                      
                      <div className="flex-1">
                        <p className="font-bold text-sm text-slate-700 leading-loose whitespace-pre-wrap">
                          {selectedCust.aiAnalysis}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Invoices Table */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white shrink-0">
                    <FileSearch size={18} className="text-slate-300"/>
                    <h3 className="text-sm font-black tracking-widest">{t.lblInvoiceList}</h3>
                  </div>
                  <div className="overflow-x-auto w-full p-0">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                      <thead className="bg-slate-50 border-b-2 border-slate-200 text-xs font-black text-slate-500 uppercase">
                        <tr>
                          <th className="p-4">{t.colInvoiceNo}</th>
                          <th className="p-4 text-center">{t.colIssueDate}</th>
                          <th className="p-4 text-center">{t.colDueDate}</th>
                          <th className="p-4 text-right">{t.colAmount}</th>
                          <th className="p-4 text-right">{t.colBalance}</th>
                          <th className="p-4 text-center">{t.colStatus}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedCust.invoices.map((inv) => {
                          const isOverdue = inv.status === '연체';
                          const statusColor = isOverdue ? 'bg-rose-100 text-rose-700' : inv.status === '완료' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600';
                          const statusText = isOverdue ? t.statusOverdue : inv.status === '완료' ? t.statusPaid : t.statusNormal;

                          return (
                            <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                              <td className="p-4 font-black text-slate-800">{inv.id}</td>
                              <td className="p-4 text-center font-bold text-slate-500">{inv.issueDate}</td>
                              <td className={`p-4 text-center font-black ${isOverdue ? 'text-rose-600' : 'text-slate-500'}`}>{inv.dueDate}</td>
                              <td className="p-4 text-right font-bold text-slate-500">{formatMoney(inv.amount, selectedCust.currency)}</td>
                              <td className={`p-4 text-right font-black ${isOverdue ? 'text-rose-700' : 'text-slate-900'}`}>{formatMoney(inv.balance, selectedCust.currency)}</td>
                              <td className="p-4 text-center">
                                <span className={`text-[10px] font-black px-2.5 py-1 rounded-md ${statusColor}`}>{statusText}</span>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                      <tfoot className="bg-slate-100 border-t-2 border-slate-300">
                        <tr>
                          <th colSpan={4} className="p-4 text-right font-black text-slate-600">총 미수 잔액:</th>
                          <td className="p-4 text-right font-black text-xl text-slate-900">{formatMoney(calcTotalBalance(selectedCust.invoices), selectedCust.currency)}</td>
                          <td></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50/50 rounded-r-2xl">
              <Wallet size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}