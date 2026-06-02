import { useState, useMemo } from 'react';
import { 
  Wallet, Download, Printer, Search, Calendar, 
  Landmark, Activity, FileText, ArrowRight, ArrowLeft,
  Building2, CreditCard, PiggyBank, Receipt
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '자금 관리 (Fund Management)', desc: '일일 현금 입출금 내역, 금융기관 계좌, 단기투자금 및 차입금 통합 관리',
    tabDaily: '일일 자금표', tabReport: '자금 일보', tabDeposit: '예·적금 및 채권/채무',
    exportExcel: '엑셀 변환', printPdf: 'PDF 출력',
  },
  EN: { 
    title: 'Fund Management', desc: 'Integrated management of daily cash flows, bank accounts, investments, and loans',
    tabDaily: 'Daily Fund Table', tabReport: 'Daily Cash Report', tabDeposit: 'Deposits & Receivables',
    exportExcel: 'Export Excel', printPdf: 'Print PDF',
  },
  VN: { 
    title: 'Quản lý Quỹ', desc: 'Quản lý dòng tiền hàng ngày, tài khoản ngân hàng, đầu tư và khoản vay',
    tabDaily: 'Bảng quỹ ngày', tabReport: 'Báo cáo tiền mặt', tabDeposit: 'Tiền gửi & Khoản thu',
    exportExcel: 'Xuất Excel', printPdf: 'In PDF',
  }
};

// --- Mock Data Interfaces ---
interface BankAccount { bank: string; accNo: string; prevBal: number; deposit: number; withdraw: number; note: string; isForeign?: boolean; currency?: string; }
interface CashFlow { date: string; outDesc: string; outAmt: number; inDesc: string; inAmt: number; balance: number; note: string; }
interface Savings { type: '정기적금' | '정기예금'; bank: string; monthly: number; accumulated: number; maturityAmt: number; rate: number; period: string; maturityDate: string; note: string; }
interface Loan { bank: string; type: string; amount: number; limit: number; maturity: string; }

export default function FundManagement({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [activeTab, setActiveTab] = useState<'DAILY' | 'REPORT' | 'DEPOSIT'>('DAILY');
  const [targetDate, setTargetDate] = useState('2026-05-28'); // 기준일

  const formatNum = (num: number) => num.toLocaleString('ko-KR');

  // 💡 [Data 1] 일일 자금표 계좌 현황 (이미지 참고)
  const bankAccounts: BankAccount[] = [
    { bank: '경남은행', accNo: '682-07-0001864', prevBal: 8837000, deposit: 0, withdraw: 0, note: '' },
    { bank: '국민은행', accNo: '078701-01-003958', prevBal: 966364000, deposit: 0, withdraw: 0, note: '' },
    { bank: '기업은행', accNo: '195-052910-04-011', prevBal: 174681359, deposit: 256000000, withdraw: 157804265, note: '운영자금' },
    { bank: '부산은행', accNo: '143-13-000432-5', prevBal: 50392049, deposit: 0, withdraw: 0, note: '' },
    { bank: '산업은행', accNo: '02271001584784', prevBal: 289159391, deposit: 0, withdraw: 209424774, note: '시설자금' },
    { bank: '신한은행', accNo: '83901000400', prevBal: 4490771, deposit: 0, withdraw: 0, note: '' },
    { bank: '우리은행', accNo: '1005-903-065099', prevBal: 13144384, deposit: 20768179, withdraw: 23802140, note: '급여이체' },
    { bank: '하나은행', accNo: '329-910002-62804', prevBal: 1456655, deposit: 0, withdraw: 0, note: '' },
    // 외화
    { bank: '기업은행(USD)', accNo: '416-019063-56-00017', prevBal: 67136, deposit: 0, withdraw: 0, note: '수출대금', isForeign: true, currency: 'USD' },
    { bank: '신한은행(USD)', accNo: '180-006-033046', prevBal: 75, deposit: 0, withdraw: 0, note: '', isForeign: true, currency: 'USD' },
    { bank: '부산은행(JPY)', accNo: '143-54-004616-3', prevBal: 90242, deposit: 0, withdraw: 0, note: '', isForeign: true, currency: 'JPY' },
  ];

  // 💡 [Data 2] 자금 일보 현황 (이미지 참고)
  const cashFlows: CashFlow[] = [
    { date: '전월이월', outDesc: '', outAmt: 0, inDesc: '', inAmt: 0, balance: 78656000, note: '' },
    { date: '05/01', outDesc: '부서비/직책수당', outAmt: 2485000, inDesc: '', inAmt: 0, balance: 76171000, note: '' },
    { date: '05/02', outDesc: '', outAmt: 0, inDesc: '모비스(받을어음)', inAmt: 2573000, balance: 78744000, note: '' },
    { date: '05/09', outDesc: '', outAmt: 0, inDesc: '정기예금만기이자', inAmt: 1315000, balance: 80003000, note: '2억만기' },
    { date: '05/10', outDesc: '5월 급여(퇴직금 포함)', outAmt: 74770000, inDesc: '', inAmt: 0, balance: 5233000, note: '' },
    { date: '05/10', outDesc: '국민/건강/고용/산재', outAmt: 12121000, inDesc: '', inAmt: 0, balance: -6888000, note: '' },
    { date: '05/11', outDesc: '', outAmt: 0, inDesc: '모비스(받을어음)', inAmt: 3759000, balance: -3129000, note: '' },
    { date: '05/15', outDesc: '', outAmt: 0, inDesc: '한국로버트보쉬 (수금)', inAmt: 23351000, balance: 20222000, note: '' },
    { date: '05/17', outDesc: '정기적금(삼성생명/기업)', outAmt: 14899500, inDesc: '', inAmt: 0, balance: 5322500, note: '' },
    { date: '05/19', outDesc: '외상매입비(원자재)', outAmt: 62700000, inDesc: '', inAmt: 0, balance: -57377500, note: '' },
    { date: '05/25', outDesc: '전력비 및 세금과공과', outAmt: 1800000, inDesc: '', inAmt: 0, balance: -59177500, note: '' },
  ];

  // 💡 [Data 3] 예적금 및 수금 현황
  const savingsData: Savings[] = [
    { type: '정기적금', bank: '삼성생명', monthly: 6599500, accumulated: 257380500, maturityAmt: 422885940, rate: 8.00, period: '-', maturityDate: '2030.03.15', note: '변동금리' },
    { type: '정기적금', bank: '기업은행', monthly: 8300000, accumulated: 49800000, maturityAmt: 101164550, rate: 2.90, period: '12개월', maturityDate: '2026.12.17', note: '확정금리' },
    { type: '정기예금', bank: '기업은행', monthly: 0, accumulated: 300000000, maturityAmt: 302155068, rate: 2.85, period: '3개월', maturityDate: '2026.06.04', note: '일반정기예금' },
    { type: '정기예금', bank: '기업은행', monthly: 0, accumulated: 200000000, maturityAmt: 201411506, rate: 2.80, period: '3개월', maturityDate: '2026.06.18', note: '일반정기예금' },
  ];

  const loansData: Loan[] = [
    { bank: '산업은행', type: '시설자금', amount: 8500000000, limit: 0, maturity: '2028.10.17' },
    { bank: '기업은행', type: '무역금융', amount: 1500000000, limit: 0, maturity: '2027.03.02' },
    { bank: '우리은행', type: '일반대출', amount: 1200000000, limit: 0, maturity: '2026.12.31' },
    { bank: '마이너스', type: '운전자금', amount: 900000000, limit: 979734617, maturity: '수시' },
  ];

  // 계산 로직
  const krwAccounts = bankAccounts.filter(a => !a.isForeign);
  const forAccounts = bankAccounts.filter(a => a.isForeign);
  const totalPrev = krwAccounts.reduce((a, b) => a + b.prevBal, 0);
  const totalDep = krwAccounts.reduce((a, b) => a + b.deposit, 0);
  const totalWith = krwAccounts.reduce((a, b) => a + b.withdraw, 0);
  const totalBal = totalPrev + totalDep - totalWith;

  // 💡 [기능 1] 인쇄
  const handlePrintPdf = () => window.print();

  // 💡 [기능 2] 엑셀 변환 (탐색기)
  const handleExportExcel = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `자금관리 대시보드 - ${activeTab === 'DAILY' ? '일일 자금표' : activeTab === 'REPORT' ? '자금 일보' : '예적금 현황'}\n`;
    csvContent += `기준일자,${targetDate}\n\n`;

    if (activeTab === 'DAILY') {
      csvContent += `구분,금융기관,계좌번호,이월,입금,출금,잔액,비고\n`;
      krwAccounts.forEach(acc => {
        csvContent += `보통예금(원화),${acc.bank},${acc.accNo},${acc.prevBal},${acc.deposit},${acc.withdraw},${acc.prevBal + acc.deposit - acc.withdraw},${acc.note}\n`;
      });
      csvContent += `합계,,,${totalPrev},${totalDep},${totalWith},${totalBal},\n`;
    } else if (activeTab === 'REPORT') {
      csvContent += `날짜,소요자금 내역,출금액,조달자금 내역,입금액,잔액,비고\n`;
      cashFlows.forEach(cf => {
        csvContent += `${cf.date},${cf.outDesc},${cf.outAmt},${cf.inDesc},${cf.inAmt},${cf.balance},${cf.note}\n`;
      });
    } else {
      csvContent += `내역,금융기관,월 불입액,불입 누계,만기시 금액,이율(%),예치기간,만기일,비고\n`;
      savingsData.forEach(s => {
        csvContent += `${s.type},${s.bank},${s.monthly},${s.accumulated},${s.maturityAmt},${s.rate},${s.period},${s.maturityDate},${s.note}\n`;
      });
    }

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `자금관리_${activeTab}_${targetDate}.csv`,
          types: [{ description: 'CSV 엑셀 파일', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
        alert('엑셀 파일이 성공적으로 저장되었습니다.');
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `자금관리_${activeTab}.csv`;
        link.click();
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error(err);
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* Header (Print Hidden) */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><Wallet size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportExcel} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-2 transition-colors"><Download size={14}/> {t.exportExcel}</button>
          <button onClick={handlePrintPdf} className="px-4 py-2 bg-[#1d4f82] hover:bg-[#153a61] text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-colors shadow-sm"><Printer size={14}/> {t.printPdf}</button>
        </div>
      </div>

      {/* Control Panel (Print Hidden) */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-4 shrink-0 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex bg-slate-100 p-1 rounded-xl gap-1">
          <button onClick={() => setActiveTab('DAILY')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'DAILY' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Landmark size={16}/> {t.tabDaily}</button>
          <button onClick={() => setActiveTab('REPORT')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'REPORT' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Activity size={16}/> {t.tabReport}</button>
          <button onClick={() => setActiveTab('DEPOSIT')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'DEPOSIT' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><PiggyBank size={16}/> {t.tabDeposit}</button>
        </div>
        
        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
          <Calendar size={16} className="text-slate-400 ml-2" />
          <input type="date" value={targetDate} onChange={e=>setTargetDate(e.target.value)} className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer px-2" />
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-y-auto custom-scrollbar p-6 print:p-0 print:border-none print:shadow-none">
        
        {/* Print Header */}
        <div className="hidden print:block text-center border-b-4 border-slate-800 pb-4 mb-6">
          <h1 className="text-3xl font-black text-slate-900 tracking-widest">
            {activeTab === 'DAILY' ? '◈ 일 일 자 금 표 ◈' : activeTab === 'REPORT' ? '* 자 금 일 보 *' : '예·적금 및 수금 현황'}
          </h1>
          <p className="text-sm font-bold text-slate-600 mt-2">기준일: {targetDate}</p>
          <div className="flex justify-between items-end mt-4">
            <p className="text-sm font-black text-slate-800">법인명: (주) IUES 글로벌</p>
            <p className="text-xs font-bold text-slate-500">(단위: 원)</p>
          </div>
        </div>

        {/* 💡 탭 1: 일일 자금표 */}
        {activeTab === 'DAILY' && (
          <div className="space-y-6">
            <div className="border-2 border-slate-800 rounded-xl overflow-hidden print:rounded-none">
              <table className="w-full text-left text-sm print:text-xs">
                <thead className="bg-slate-100 border-b-2 border-slate-800">
                  <tr>
                    <th className="p-3 font-black text-center w-28 border-r border-slate-300">구 분</th>
                    <th className="p-3 font-black text-center w-32 border-r border-slate-300">금융기관</th>
                    <th className="p-3 font-black text-center w-48 border-r border-slate-300">계좌번호</th>
                    <th className="p-3 font-black text-center border-r border-slate-300 text-slate-600">이 월 (Prev)</th>
                    <th className="p-3 font-black text-center border-r border-slate-300 text-blue-700">입 금 (In)</th>
                    <th className="p-3 font-black text-center border-r border-slate-300 text-rose-700">출 금 (Out)</th>
                    <th className="p-3 font-black text-center border-r border-slate-300 text-emerald-700">잔 액 (Bal)</th>
                    <th className="p-3 font-black text-center">비 고</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {krwAccounts.map((acc, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 print:hover:bg-transparent">
                      {idx === 0 && <td rowSpan={krwAccounts.length} className="p-3 text-center font-black bg-slate-50 border-r border-slate-300">보통예금<br/>(원화)</td>}
                      <td className="p-2 text-center font-bold border-r border-slate-300">{acc.bank}</td>
                      <td className="p-2 text-center text-slate-500 font-mono border-r border-slate-300">{acc.accNo}</td>
                      <td className="p-2 text-right border-r border-slate-300">{formatNum(acc.prevBal)}</td>
                      <td className="p-2 text-right text-blue-600 border-r border-slate-300">{acc.deposit > 0 ? formatNum(acc.deposit) : ''}</td>
                      <td className="p-2 text-right text-rose-600 border-r border-slate-300">{acc.withdraw > 0 ? formatNum(acc.withdraw) : ''}</td>
                      <td className="p-2 text-right font-black border-r border-slate-300">{formatNum(acc.prevBal + acc.deposit - acc.withdraw)}</td>
                      <td className="p-2 text-center text-xs text-slate-500">{acc.note}</td>
                    </tr>
                  ))}
                  <tr className="bg-amber-50/50 border-y-2 border-slate-800">
                    <td colSpan={3} className="p-3 text-center font-black text-slate-800 border-r border-slate-300">원화 소계</td>
                    <td className="p-3 text-right font-black border-r border-slate-300">{formatNum(totalPrev)}</td>
                    <td className="p-3 text-right font-black text-blue-700 border-r border-slate-300">{formatNum(totalDep)}</td>
                    <td className="p-3 text-right font-black text-rose-700 border-r border-slate-300">{formatNum(totalWith)}</td>
                    <td className="p-3 text-right font-black text-emerald-700 border-r border-slate-300">{formatNum(totalBal)}</td>
                    <td></td>
                  </tr>
                  
                  {/* 외화 */}
                  {forAccounts.map((acc, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 print:hover:bg-transparent bg-slate-50/30">
                      {idx === 0 && <td rowSpan={forAccounts.length} className="p-3 text-center font-black bg-slate-50 border-r border-slate-300">보통예금<br/>(외화)</td>}
                      <td className="p-2 text-center font-bold border-r border-slate-300">{acc.bank}</td>
                      <td className="p-2 text-center text-slate-500 font-mono border-r border-slate-300">{acc.accNo}</td>
                      <td className="p-2 text-right border-r border-slate-300 flex justify-between px-4"><span className="text-slate-400">{acc.currency}</span> {formatNum(acc.prevBal)}</td>
                      <td className="p-2 text-right border-r border-slate-300"></td>
                      <td className="p-2 text-right border-r border-slate-300"></td>
                      <td className="p-2 text-right font-black border-r border-slate-300 flex justify-between px-4"><span className="text-slate-400">{acc.currency}</span> {formatNum(acc.prevBal)}</td>
                      <td className="p-2 text-center text-xs text-slate-500">{acc.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 은행차입금 현황 */}
              <div className="border-2 border-slate-800 rounded-xl overflow-hidden print:rounded-none">
                <div className="bg-slate-800 text-white text-center font-black p-2 text-sm">&lt;은 행 차 입 금 현 황&gt;</div>
                <table className="w-full text-center text-sm print:text-xs">
                  <thead className="bg-slate-100 border-b border-slate-300">
                    <tr><th className="p-2">구 분</th><th className="p-2">금 액</th><th className="p-2">대출가능액</th><th className="p-2">여신만기</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {loansData.map((loan, idx) => (
                      <tr key={idx}>
                        <td className="p-2 border-r border-slate-200 font-bold">{loan.bank}({loan.type})</td>
                        <td className="p-2 border-r border-slate-200 text-right pr-4">{formatNum(loan.amount)}</td>
                        <td className="p-2 border-r border-slate-200 text-right pr-4">{loan.limit > 0 ? formatNum(loan.limit) : '-'}</td>
                        <td className="p-2 text-slate-500 text-xs">{loan.maturity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* 보유어음 현황 */}
              <div className="border-2 border-slate-800 rounded-xl overflow-hidden print:rounded-none">
                <div className="bg-slate-800 text-white text-center font-black p-2 text-sm">&lt;보 유 어 음 현 황&gt;</div>
                <table className="w-full text-center text-sm print:text-xs h-full">
                  <thead className="bg-slate-100 border-b border-slate-300">
                    <tr><th className="p-2">구 분</th><th className="p-2">부산은행</th><th className="p-2">기업은행/기타</th><th className="p-2">합 계</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr><td className="p-3 font-bold border-r border-slate-200">이월액</td><td className="p-3 text-right border-r border-slate-200 pr-4">789,705,985</td><td className="p-3 text-right border-r border-slate-200 pr-4">1,334,142,143</td><td className="p-3 text-right font-black pr-4">2,123,848,128</td></tr>
                    <tr><td className="p-3 font-bold border-r border-slate-200">어음 수취</td><td className="p-3 text-right border-r border-slate-200 pr-4">-</td><td className="p-3 text-right border-r border-slate-200 pr-4">-</td><td className="p-3 text-right font-black pr-4">-</td></tr>
                    <tr><td className="p-3 font-bold border-r border-slate-200">어음 추심/배서</td><td className="p-3 text-right border-r border-slate-200 pr-4">-</td><td className="p-3 text-right border-r border-slate-200 pr-4 text-rose-500">6,000,000</td><td className="p-3 text-right font-black pr-4 text-rose-500">6,000,000</td></tr>
                    <tr className="bg-slate-50"><td className="p-3 font-black border-r border-slate-200">잔 액</td><td className="p-3 text-right border-r border-slate-200 pr-4 font-black">789,705,985</td><td className="p-3 text-right border-r border-slate-200 pr-4 font-black">1,328,142,143</td><td className="p-3 text-right font-black text-indigo-700 pr-4">2,117,848,128</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 💡 탭 2: 자금 일보 */}
        {activeTab === 'REPORT' && (
          <div className="border-2 border-slate-800 rounded-xl overflow-hidden print:rounded-none">
            <table className="w-full text-center text-[13px] print:text-xs">
              <thead className="bg-slate-100 border-b-2 border-slate-800">
                <tr>
                  <th className="p-3 border-r border-slate-300 w-20" rowSpan={2}>날 짜</th>
                  <th className="p-2 border-r border-slate-300 text-rose-800" colSpan={2}>소 요 자 금 (Outflow)</th>
                  <th className="p-2 border-r border-slate-300 text-blue-800" colSpan={2}>조 달 자 금 (Inflow)</th>
                  <th className="p-3 border-r border-slate-300 w-32 text-emerald-800" rowSpan={2}>잔 액 (Bal)</th>
                  <th className="p-3 w-32" rowSpan={2}>비 고</th>
                </tr>
                <tr className="border-t border-slate-300">
                  <th className="p-2 border-r border-slate-300 w-64">내 역</th>
                  <th className="p-2 border-r border-slate-300 w-32">금 액</th>
                  <th className="p-2 border-r border-slate-300 w-64">내 역</th>
                  <th className="p-2 border-r border-slate-300 w-32">금 액</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {cashFlows.map((cf, idx) => (
                  <tr key={idx} className={`${idx === 0 ? 'bg-slate-50 font-black' : 'hover:bg-slate-50'} print:hover:bg-transparent`}>
                    <td className="p-2 border-r border-slate-300 text-slate-600">{cf.date}</td>
                    <td className="p-2 border-r border-slate-300 text-left pl-4 font-bold">{cf.outDesc}</td>
                    <td className="p-2 border-r border-slate-300 text-right pr-4 text-rose-600">{cf.outAmt > 0 ? formatNum(cf.outAmt) : ''}</td>
                    <td className="p-2 border-r border-slate-300 text-left pl-4 font-bold">{cf.inDesc}</td>
                    <td className="p-2 border-r border-slate-300 text-right pr-4 text-blue-600">{cf.inAmt > 0 ? formatNum(cf.inAmt) : ''}</td>
                    <td className={`p-2 border-r border-slate-300 text-right pr-4 font-black ${cf.balance < 0 ? 'text-rose-600' : 'text-slate-800'}`}>
                      {cf.balance < 0 ? `△${formatNum(Math.abs(cf.balance))}` : formatNum(cf.balance)}
                    </td>
                    <td className="p-2 text-xs text-slate-500">{cf.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 💡 탭 3: 예/적금 및 채권채무 현황 */}
        {activeTab === 'DEPOSIT' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-base font-black text-slate-800 mb-3 flex items-center gap-2 border-b-2 border-slate-800 pb-2">1) 예·적금 내역</h3>
              <div className="border border-slate-300 rounded-xl overflow-hidden print:border-slate-800 print:border-2">
                <table className="w-full text-center text-sm print:text-xs">
                  <thead className="bg-slate-100 border-b border-slate-300">
                    <tr><th className="p-2">내 역</th><th className="p-2">금융기관</th><th className="p-2">월 불입액</th><th className="p-2">불입 누계</th><th className="p-2">만기시 금액</th><th className="p-2">이율(%)</th><th className="p-2">기간</th><th className="p-2">만기일</th><th className="p-2">비고</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {savingsData.map((s, idx) => (
                      <tr key={idx}>
                        <td className="p-2 border-r border-slate-200 font-bold">{s.type}</td>
                        <td className="p-2 border-r border-slate-200">{s.bank}</td>
                        <td className="p-2 border-r border-slate-200 text-right pr-4">{s.monthly > 0 ? formatNum(s.monthly) : '-'}</td>
                        <td className="p-2 border-r border-slate-200 text-right pr-4 font-black text-indigo-700">{formatNum(s.accumulated)}</td>
                        <td className="p-2 border-r border-slate-200 text-right pr-4 font-bold">{formatNum(s.maturityAmt)}</td>
                        <td className="p-2 border-r border-slate-200 text-rose-600 font-bold">{s.rate.toFixed(2)}</td>
                        <td className="p-2 border-r border-slate-200">{s.period}</td>
                        <td className="p-2 border-r border-slate-200 text-slate-600">{s.maturityDate}</td>
                        <td className="p-2 text-xs text-slate-500">{s.note}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50 border-t-2 border-slate-800 font-black">
                    <tr>
                      <td colSpan={2} className="p-3 border-r border-slate-300">합 계</td>
                      <td className="p-3 text-right pr-4 border-r border-slate-300">{formatNum(savingsData.reduce((a,b)=>a+b.monthly,0))}</td>
                      <td className="p-3 text-right pr-4 border-r border-slate-300 text-indigo-800">{formatNum(savingsData.reduce((a,b)=>a+b.accumulated,0))}</td>
                      <td className="p-3 text-right pr-4 border-r border-slate-300">{formatNum(savingsData.reduce((a,b)=>a+b.maturityAmt,0))}</td>
                      <td colSpan={4}></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-2 flex items-center gap-2">2) 미수금(외상매출금) 보유내역 요약</h3>
                <div className="border border-slate-300 rounded-xl overflow-hidden print:border-slate-800 print:border-2 h-40 flex items-center justify-center bg-slate-50 text-slate-400 font-bold text-sm">
                  영업/수금 모듈과 실시간 연동되어 표기됩니다.
                </div>
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-800 mb-2 flex items-center gap-2">3) 미지급(외상매입금) 잔액 요약</h3>
                <div className="border border-slate-300 rounded-xl overflow-hidden print:border-slate-800 print:border-2 h-40 flex items-center justify-center bg-slate-50 text-slate-400 font-bold text-sm">
                  구매/매입 모듈과 실시간 연동되어 표기됩니다.
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}