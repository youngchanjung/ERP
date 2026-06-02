import { useState, useMemo } from 'react';
import { 
  BookOpen, Search, Download, Printer, Calendar, 
  Filter, Landmark 
} from 'lucide-react'; // 💡 에러를 유발한 ArrowRightRight 및 미사용 아이콘 제거 완료

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '총계정원장 (General Ledger)', desc: '전사 결재 완료 전표 데이터 기반 계정별 거래 내역 및 잔액 흐름 조회',
    search: '조회', exportExcel: '엑셀 변환', printPdf: 'PDF 출력',
    date: '일자', descInput: '적요', debit: '차변', credit: '대변', balance: '잔액',
    account: '계정과목', allAccounts: '전체 계정',
  },
  EN: { 
    title: 'General Ledger', desc: 'View transaction history and running balances by account based on approved slips',
    search: 'Search', exportExcel: 'Export Excel', printPdf: 'Print PDF',
    date: 'Date', descInput: 'Description', debit: 'Debit', credit: 'Credit', balance: 'Balance',
    account: 'Account', allAccounts: 'All Accounts',
  },
  VN: { 
    title: 'Sổ cái chung', desc: 'Xem lịch sử giao dịch và số dư theo tài khoản dựa trên các phiếu đã duyệt',
    search: 'Tìm kiếm', exportExcel: 'Xuất Excel', printPdf: 'In PDF',
    date: 'Ngày', descInput: 'Diễn giải', debit: 'Nợ', credit: 'Có', balance: 'Số dư',
    account: 'Tài khoản', allAccounts: 'Tất cả TK',
  }
};

type AccountType = '자산' | '부채' | '자본' | '수익' | '비용(판관)' | '비용(제조)';
interface AccountMaster { code: string; name: string; type: AccountType; }
interface SlipLine { id: string; code: string; name: string; amount: number; }
interface JournalEntry {
  id: string; date: string; type: string; description: string; totalAmount: number;
  drAccounts: SlipLine[]; crAccounts: SlipLine[]; status: string;
}

export default function GeneralLedger({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  // 💡 [마스터 데이터] K-GAAP 표준 계정
  const accounts: AccountMaster[] = [
    { code: '103', name: '보통예금', type: '자산' }, { code: '108', name: '외상매출금', type: '자산' }, { code: '153', name: '원재료', type: '자산' }, 
    { code: '251', name: '외상매입금', type: '부채' }, { code: '253', name: '미지급금', type: '부채' }, { code: '254', name: '예수금(원천세등)', type: '부채' }, { code: '255', name: '부가세예수금', type: '부채' },
    { code: '311', name: '자본금', type: '자본' }, 
    { code: '401', name: '상품매출', type: '수익' }, { code: '404', name: '제품매출', type: '수익' },
    { code: '501', name: '원재료비', type: '비용(제조)' }, { code: '504', name: '임금(제조)', type: '비용(제조)' }, { code: '519', name: '지급임차료(제조)', type: '비용(제조)' },
    { code: '801', name: '급여(판관)', type: '비용(판관)' }, { code: '811', name: '복리후생비(판관)', type: '비용(판관)' }, { code: '813', name: '기업업무추진비(접대비)', type: '비용(판관)' }
  ];

  // 💡 [전표 데이터] 시뮬레이션용 결재 완료(확정) 전표 목록
  const entries: JournalEntry[] = [
    { id: 'SLIP-001', date: '2026-05-01', type: '일반대체', description: '법인 설립 자본금 납입', totalAmount: 100000000, drAccounts: [{ id: 'dr1', code: '103', name: '보통예금', amount: 100000000 }], crAccounts: [{ id: 'cr1', code: '311', name: '자본금', amount: 100000000 }], status: '전표확정' },
    { id: 'SLIP-002', date: '2026-05-10', type: '매입매출', description: '원재료(철판) 매입', totalAmount: 5500000, drAccounts: [{ id: 'dr1', code: '153', name: '원재료', amount: 5000000 }, { id: 'dr2', code: '135', name: '부가세대급금', amount: 500000 }], crAccounts: [{ id: 'cr1', code: '251', name: '외상매입금', amount: 5500000 }], status: '전표확정' },
    { id: 'SLIP-003', date: '2026-05-15', type: '매입매출', description: '제품(A테크) 매출 발행', totalAmount: 11000000, drAccounts: [{ id: 'dr1', code: '108', name: '외상매출금', amount: 11000000 }], crAccounts: [{ id: 'cr1', code: '404', name: '제품매출', amount: 10000000 }, { id: 'cr2', code: '255', name: '부가세예수금', amount: 1000000 }], status: '전표확정' },
    { id: 'SLIP-004', date: '2026-05-20', type: '매입매출', description: '외상매출금 회수 (보통예금 입금)', totalAmount: 11000000, drAccounts: [{ id: 'dr1', code: '103', name: '보통예금', amount: 11000000 }], crAccounts: [{ id: 'cr1', code: '108', name: '외상매출금', amount: 11000000 }], status: '전표확정' },
    { id: 'SLIP-005', date: '2026-05-25', type: '일반대체', description: '5월 급여/노무비 자동 기표', totalAmount: 14100000, drAccounts: [{ id: 'dr1', code: '801', name: '급여(판관)', amount: 7500000 }, { id: 'dr2', code: '504', name: '임금(제조)', amount: 6600000 }], crAccounts: [{ id: 'cr1', code: '254', name: '예수금(원천세등)', amount: 1380000 }, { id: 'cr2', code: '253', name: '미지급금', amount: 12720000 }], status: '전표확정' },
  ];

  // 필터 상태
  const [startDate, setStartDate] = useState('2026-05-01');
  const [endDate, setEndDate] = useState('2026-05-31');
  const [selectedAccount, setSelectedAccount] = useState('103'); // 기본값: 보통예금

  const formatNum = (num: number) => num.toLocaleString('ko-KR');

  // 💡 선택된 계정의 원장(Ledger) 라인 추출 및 잔액(Balance) 계산 로직
  const ledgerData = useMemo(() => {
    if (!selectedAccount) return [];

    const targetAccount = accounts.find(a => a.code === selectedAccount);
    if (!targetAccount) return [];

    // 잔액의 정상 방향 (자산/비용 = 차변이 +, 부채/자본/수익 = 대변이 +)
    const isDebitNormal = ['자산', '비용(판관)', '비용(제조)'].includes(targetAccount.type);

    let runningBalance = 0; 
    const lines: any[] = [];

    // 확정 전표 중 날짜 필터링 적용 후 날짜순 정렬
    const sortedEntries = entries
      .filter(e => e.status === '전표확정' && e.date >= startDate && e.date <= endDate)
      .sort((a, b) => a.date.localeCompare(b.date));

    sortedEntries.forEach(entry => {
      let drAmount = 0;
      let crAmount = 0;

      entry.drAccounts.forEach(dr => { if (dr.code === selectedAccount) drAmount += dr.amount; });
      entry.crAccounts.forEach(cr => { if (cr.code === selectedAccount) crAmount += cr.amount; });

      if (drAmount > 0 || crAmount > 0) {
        // 잔액 계산
        if (isDebitNormal) {
          runningBalance = runningBalance + drAmount - crAmount;
        } else {
          runningBalance = runningBalance + crAmount - drAmount;
        }

        lines.push({
          id: entry.id,
          date: entry.date,
          description: entry.description,
          drAmount,
          crAmount,
          balance: runningBalance
        });
      }
    });

    return lines;
  }, [entries, selectedAccount, startDate, endDate, accounts]);

  // 상단 요약 카드 데이터
  const summary = useMemo(() => {
    const totalDr = ledgerData.reduce((acc, curr) => acc + curr.drAmount, 0);
    const totalCr = ledgerData.reduce((acc, curr) => acc + curr.crAmount, 0);
    const finalBalance = ledgerData.length > 0 ? ledgerData[ledgerData.length - 1].balance : 0;
    return { totalDr, totalCr, finalBalance };
  }, [ledgerData]);

  // PDF 인쇄
  const handlePrintPdf = () => {
    window.print();
  };

  // 엑셀 변환 (탐색기 저장)
  const handleExportExcel = async () => {
    const targetAcc = accounts.find(a => a.code === selectedAccount);
    const accName = targetAcc ? targetAcc.name : '전체';

    let csvContent = '\uFEFF'; 
    csvContent += `총계정원장 - [${selectedAccount}] ${accName}\n`;
    csvContent += `조회기간,${startDate} ~ ${endDate}\n\n`;
    csvContent += `일자,전표번호,적요,차변,대변,잔액\n`;

    ledgerData.forEach(row => {
      csvContent += `${row.date},${row.id},"${row.description}",${row.drAmount},${row.crAmount},${row.balance}\n`;
    });
    csvContent += `\n합계,, ,${summary.totalDr},${summary.totalCr},${summary.finalBalance}\n`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `총계정원장_${accName}_${new Date().toISOString().split('T')[0]}.csv`,
          types: [{ description: 'CSV 엑셀 파일', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
        alert('엑셀 파일이 지정된 위치에 성공적으로 저장되었습니다.');
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `총계정원장_${accName}.csv`;
        link.click();
        URL.revokeObjectURL(link.href);
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.error(err);
        alert('엑셀 파일 저장 중 오류가 발생했습니다.');
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* Header (인쇄 시 숨김) */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><BookOpen size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportExcel} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-2 transition-colors">
            <Download size={14}/> {t.exportExcel}
          </button>
          <button onClick={handlePrintPdf} className="px-4 py-2 bg-[#1d4f82] hover:bg-[#153a61] text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-colors shadow-sm">
            <Printer size={14}/> {t.printPdf}
          </button>
        </div>
      </div>

      {/* 필터 영역 (인쇄 시 숨김) */}
      <div className="print:hidden flex flex-wrap items-center gap-4 shrink-0 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
          <Calendar size={16} className="text-slate-400 ml-2" />
          <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer" />
          <span className="text-slate-400 font-bold">~</span>
          <input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer" />
        </div>
        
        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200 flex-1 max-w-sm">
          <Filter size={16} className="text-slate-400 ml-2" />
          <select value={selectedAccount} onChange={e=>setSelectedAccount(e.target.value)} className="bg-transparent text-sm font-bold text-violet-700 outline-none w-full cursor-pointer">
            <option value="" disabled>계정과목을 선택하세요</option>
            {accounts.map(acc => (
              <option key={acc.code} value={acc.code}>[{acc.code}] {acc.name} ({acc.type})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-y-auto custom-scrollbar p-6 print:p-0 print:border-none print:shadow-none">
        
        {/* 인쇄 전용 헤더 */}
        <div className="hidden print:block text-center border-b-4 border-slate-800 pb-4 mb-6">
          <h1 className="text-2xl font-black text-slate-900 tracking-widest">총 계 정 원 장 (General Ledger)</h1>
          <p className="text-sm font-bold text-slate-600 mt-2">조회기간: {startDate} ~ {endDate}</p>
          <div className="flex justify-between items-end mt-4">
            <p className="text-base font-black text-indigo-700">계정과목: [{selectedAccount}] {accounts.find(a=>a.code===selectedAccount)?.name}</p>
            <p className="text-xs font-bold text-slate-500">(주) IUES 글로벌 (단위: 원)</p>
          </div>
        </div>

        {/* 요약 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 print:mb-4">
          <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/50 flex flex-col justify-between print:border-slate-300 print:bg-white">
            <span className="text-sm font-bold text-indigo-800 print:text-black">차변 누계 (Total Debit)</span>
            <span className="text-2xl font-black text-indigo-600 mt-2 print:text-black text-right">{formatNum(summary.totalDr)}</span>
          </div>
          <div className="p-4 rounded-xl border border-rose-100 bg-rose-50/50 flex flex-col justify-between print:border-slate-300 print:bg-white">
            <span className="text-sm font-bold text-rose-800 print:text-black">대변 누계 (Total Credit)</span>
            <span className="text-2xl font-black text-rose-600 mt-2 print:text-black text-right">{formatNum(summary.totalCr)}</span>
          </div>
          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 flex flex-col justify-between print:border-slate-800 print:bg-white print:border-2">
            <span className="text-sm font-black text-emerald-900 print:text-black flex items-center gap-2">
              <Landmark size={16} className="print:hidden"/> 기말 잔액 (Ending Balance)
            </span>
            <span className="text-3xl font-black text-emerald-700 mt-2 print:text-black text-right">{formatNum(summary.finalBalance)}</span>
          </div>
        </div>

        {/* 원장 테이블 */}
        <div className="border border-slate-200 rounded-xl overflow-hidden print:border-slate-800 print:border-2">
          <table className="w-full text-left text-sm print:text-xs">
            <thead className="bg-slate-50 border-b-2 border-slate-300 print:bg-slate-100">
              <tr>
                <th className="p-3 font-black text-slate-600 text-center w-28 print:text-black">{t.date}</th>
                <th className="p-3 font-black text-slate-600 w-32 print:hidden">전표번호</th>
                <th className="p-3 font-black text-slate-600 print:text-black">{t.descInput}</th>
                <th className="p-3 font-black text-indigo-700 text-right w-36 print:text-black">{t.debit}</th>
                <th className="p-3 font-black text-rose-700 text-right w-36 print:text-black">{t.credit}</th>
                <th className="p-3 font-black text-emerald-700 text-right w-36 print:text-black bg-emerald-50/30 print:bg-transparent">{t.balance}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 print:divide-slate-400">
              {/* 기초 이월 */}
              <tr className="bg-slate-50/50 print:bg-transparent">
                <td className="p-3 text-center font-bold text-slate-500">{startDate}</td>
                <td className="p-3 print:hidden"></td>
                <td className="p-3 font-black text-slate-500 text-center tracking-widest">[ 기 초 이 월 ]</td>
                <td className="p-3 text-right">0</td>
                <td className="p-3 text-right">0</td>
                <td className="p-3 text-right font-black text-emerald-600 bg-emerald-50/10 print:bg-transparent print:text-black">0</td>
              </tr>
              
              {/* 기중 내역 */}
              {ledgerData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors print:hover:bg-transparent">
                  <td className="p-3 text-center text-slate-600 font-medium">{row.date}</td>
                  <td className="p-3 text-[11px] font-mono text-slate-400 print:hidden">{row.id}</td>
                  <td className="p-3 font-bold text-slate-800">{row.description}</td>
                  <td className="p-3 text-right font-bold text-indigo-600 print:text-black">{row.drAmount > 0 ? formatNum(row.drAmount) : ''}</td>
                  <td className="p-3 text-right font-bold text-rose-600 print:text-black">{row.crAmount > 0 ? formatNum(row.crAmount) : ''}</td>
                  <td className="p-3 text-right font-black text-emerald-700 bg-emerald-50/10 print:bg-transparent print:text-black">{formatNum(row.balance)}</td>
                </tr>
              ))}

              {ledgerData.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-slate-400 font-bold">
                    해당 기간에 기표된 내역이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
            {/* 누계 푸터 */}
            <tfoot className="bg-slate-100 border-t-2 border-slate-400 print:bg-slate-200">
              <tr>
                <td colSpan={3} className="p-3 text-center font-black text-slate-800 print:hidden">월 계 / 누 계</td>
                <td colSpan={2} className="p-3 text-center font-black text-slate-800 hidden print:table-cell">누 계</td>
                <td className="p-3 text-right font-black text-indigo-700 print:text-black">{formatNum(summary.totalDr)}</td>
                <td className="p-3 text-right font-black text-rose-700 print:text-black">{formatNum(summary.totalCr)}</td>
                <td className="p-3 text-right font-black text-emerald-800 print:text-black bg-emerald-100/50 print:bg-transparent">{formatNum(summary.finalBalance)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

      </div>
    </div>
  );
}