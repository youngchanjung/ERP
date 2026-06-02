import { useState, useMemo } from 'react';
import { 
  List, Search, Download, Printer, Calendar, 
  Landmark, ArrowRight, FolderOpen, FileText
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '계정별 원장 (Account Ledger)', desc: '특정 계정과목을 선택하여 상세 거래 내역 및 잔액 변동을 추적합니다.',
    search: '조회', exportExcel: '엑셀 변환', printPdf: 'PDF 출력',
    date: '일자', descInput: '적요', debit: '차변', credit: '대변', balance: '잔액',
  },
  EN: { 
    title: 'Account Ledger', desc: 'Select an account to track detailed transactions and balance changes.',
    search: 'Search', exportExcel: 'Export Excel', printPdf: 'Print PDF',
    date: 'Date', descInput: 'Description', debit: 'Debit', credit: 'Credit', balance: 'Balance',
  },
  VN: { 
    title: 'Sổ chi tiết tài khoản', desc: 'Chọn tài khoản để theo dõi chi tiết giao dịch và thay đổi số dư.',
    search: 'Tìm kiếm', exportExcel: 'Xuất Excel', printPdf: 'In PDF',
    date: 'Ngày', descInput: 'Diễn giải', debit: 'Nợ', credit: 'Có', balance: 'Số dư',
  }
};

type AccountType = '자산' | '부채' | '자본' | '수익' | '비용(판관)' | '비용(제조)';
interface AccountMaster { code: string; name: string; type: AccountType; }
interface SlipLine { id: string; code: string; name: string; amount: number; }
interface JournalEntry {
  id: string; date: string; type: string; description: string; totalAmount: number;
  drAccounts: SlipLine[]; crAccounts: SlipLine[]; status: string;
}

export default function AccountLedger({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  // 💡 [마스터 데이터]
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

  const [startDate, setStartDate] = useState('2026-05-01');
  const [endDate, setEndDate] = useState('2026-05-31');
  const [selectedAccCode, setSelectedAccCode] = useState<string>('103');
  const [accSearchTerm, setAccSearchTerm] = useState('');

  const formatNum = (num: number) => num.toLocaleString('ko-KR');

  // 좌측 계정 리스트 필터링
  const filteredAccounts = useMemo(() => {
    return accounts.filter(acc => 
      acc.name.includes(accSearchTerm) || acc.code.includes(accSearchTerm)
    );
  }, [accounts, accSearchTerm]);

  // 우측 원장 데이터 추출
  const ledgerData = useMemo(() => {
    if (!selectedAccCode) return [];
    const targetAccount = accounts.find(a => a.code === selectedAccCode);
    if (!targetAccount) return [];

    const isDebitNormal = ['자산', '비용(판관)', '비용(제조)'].includes(targetAccount.type);
    let runningBalance = 0; 
    const lines: any[] = [];

    const sortedEntries = entries
      .filter(e => e.status === '전표확정' && e.date >= startDate && e.date <= endDate)
      .sort((a, b) => a.date.localeCompare(b.date));

    sortedEntries.forEach(entry => {
      let drAmount = 0;
      let crAmount = 0;

      entry.drAccounts.forEach(dr => { if (dr.code === selectedAccCode) drAmount += dr.amount; });
      entry.crAccounts.forEach(cr => { if (cr.code === selectedAccCode) crAmount += cr.amount; });

      if (drAmount > 0 || crAmount > 0) {
        if (isDebitNormal) {
          runningBalance = runningBalance + drAmount - crAmount;
        } else {
          runningBalance = runningBalance + crAmount - drAmount;
        }
        lines.push({
          id: entry.id, date: entry.date, description: entry.description, drAmount, crAmount, balance: runningBalance
        });
      }
    });

    return lines;
  }, [entries, selectedAccCode, startDate, endDate, accounts]);

  const summary = useMemo(() => {
    const totalDr = ledgerData.reduce((acc, curr) => acc + curr.drAmount, 0);
    const totalCr = ledgerData.reduce((acc, curr) => acc + curr.crAmount, 0);
    const finalBalance = ledgerData.length > 0 ? ledgerData[ledgerData.length - 1].balance : 0;
    return { totalDr, totalCr, finalBalance };
  }, [ledgerData]);

  // PDF 출력
  const handlePrintPdf = () => {
    window.print();
  };

  // 엑셀 변환 (탐색기 저장)
  const handleExportExcel = async () => {
    const targetAcc = accounts.find(a => a.code === selectedAccCode);
    if (!targetAcc) return;

    let csvContent = '\uFEFF'; 
    csvContent += `계정별 원장 - [${targetAcc.code}] ${targetAcc.name}\n`;
    csvContent += `조회기간,${startDate} ~ ${endDate}\n\n`;
    csvContent += `일자,전표번호,적요,차변,대변,잔액\n`;

    ledgerData.forEach(row => {
      csvContent += `${row.date},${row.id},"${row.description}",${row.drAmount},${row.crAmount},${row.balance}\n`;
    });
    csvContent += `\n합계,, ,${summary.totalDr},${summary.totalCr},${summary.finalBalance}\n`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `계정별원장_${targetAcc.name}_${new Date().toISOString().split('T')[0]}.csv`,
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
        link.download = `계정별원장_${targetAcc.name}.csv`;
        link.click();
        URL.revokeObjectURL(link.href);
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error(err);
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><List size={24}/></div>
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

      {/* Main Split Layout */}
      <div className="flex flex-col md:flex-row gap-6 flex-1 min-h-0 print:block">
        
        {/* Left: Account List (인쇄 시 숨김) */}
        <div className="md:w-1/3 xl:w-1/4 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden min-h-0 print:hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h2 className="text-sm font-black text-slate-800 mb-3 flex items-center gap-2"><FolderOpen size={16}/> 계정과목 선택</h2>
            <div className="relative w-full">
              <input type="text" value={accSearchTerm} onChange={e=>setAccSearchTerm(e.target.value)} placeholder="코드 또는 과목명 검색..." className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-violet-500" />
              <Search size={14} className="absolute left-3 top-2.5 text-slate-400"/>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
            {filteredAccounts.map(acc => (
              <button 
                key={acc.code} 
                onClick={() => setSelectedAccCode(acc.code)}
                className={`w-full text-left p-3 rounded-xl mb-1 transition-all flex items-center justify-between group ${selectedAccCode === acc.code ? 'bg-violet-50 border border-violet-200' : 'hover:bg-slate-50 border border-transparent'}`}
              >
                <div>
                  <p className={`text-sm font-bold ${selectedAccCode === acc.code ? 'text-violet-800' : 'text-slate-700'}`}>{acc.name}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">[{acc.code}] {acc.type}</p>
                </div>
                <ArrowRight size={14} className={`transition-transform ${selectedAccCode === acc.code ? 'text-violet-600 translate-x-1' : 'text-transparent group-hover:text-slate-300'}`}/>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Ledger Details */}
        <div className="md:w-2/3 xl:w-3/4 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col min-h-0 print:w-full print:border-none print:shadow-none">
          
          <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50 print:bg-white print:border-b-4 print:border-slate-800 print:mb-4">
            <div>
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <FileText size={20} className="print:hidden"/> 
                [{selectedAccCode}] {accounts.find(a => a.code === selectedAccCode)?.name} 원장
              </h2>
            </div>
            <div className="flex items-center gap-2 bg-white p-1.5 rounded-lg border border-slate-200 print:hidden">
              <Calendar size={16} className="text-slate-400 ml-2" />
              <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer" />
              <span className="text-slate-400 font-bold">~</span>
              <input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer" />
            </div>
            <div className="hidden print:block text-sm font-bold text-slate-600">
              조회기간: {startDate} ~ {endDate}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 print:p-0">
            <div className="border border-slate-200 rounded-xl overflow-hidden print:border-slate-800 print:border-2">
              <table className="w-full text-left text-sm print:text-xs">
                <thead className="bg-slate-100 border-b-2 border-slate-300">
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
                <tfoot className="bg-slate-50 border-t-2 border-slate-400 print:bg-slate-100">
                  <tr>
                    <td colSpan={3} className="p-3 text-center font-black text-slate-800 print:hidden">누 계</td>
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
      </div>

    </div>
  );
}