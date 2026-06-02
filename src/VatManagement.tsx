import { useState, useMemo } from 'react';
import { 
  Percent, Download, Printer, Calendar, 
  FileText, ArrowRight, Building2, Receipt, Search, Filter
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '부가세 관리 (VAT Management)', desc: '세금계산서 발행/수취 내역 집계 및 부가가치세 신고 자료 생성',
    tabSales: '매출처별 합계표', tabPurchase: '매입처별 합계표', tabReport: '부가가치세 신고서',
    exportExcel: '엑셀 변환', printPdf: 'PDF 출력',
  },
  EN: { 
    title: 'VAT Management', desc: 'Aggregation of tax invoices and VAT return data generation',
    tabSales: 'Sales Tax Invoices', tabPurchase: 'Purchase Tax Invoices', tabReport: 'VAT Return Form',
    exportExcel: 'Export Excel', printPdf: 'Print PDF',
  },
  VN: { 
    title: 'Quản lý Thuế GTGT', desc: 'Tập hợp hóa đơn thuế và tạo dữ liệu tờ khai thuế GTGT',
    tabSales: 'Bảng kê HĐ Bán ra', tabPurchase: 'Bảng kê HĐ Mua vào', tabReport: 'Tờ khai Thuế GTGT',
    exportExcel: 'Xuất Excel', printPdf: 'In PDF',
  }
};

// --- Mock Data Interfaces ---
interface TaxInvoiceSummary {
  bizNo: string;
  name: string;
  count: number;
  supplyAmt: number;
  vat: number;
}

export default function VatManagement({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [activeTab, setActiveTab] = useState<'SALES' | 'PURCHASE' | 'REPORT'>('SALES');
  const [period, setPeriod] = useState('2026-1-1'); // 2026년 1기 확정

  const formatNum = (num: number) => num.toLocaleString('ko-KR');

  // 💡 [Data 1] 매출처별 세금계산서 합계표 시뮬레이션
  const salesData: TaxInvoiceSummary[] = [
    { bizNo: '123-45-67890', name: '(주)A테크', count: 5, supplyAmt: 150000000, vat: 15000000 },
    { bizNo: '234-56-78901', name: '동국알미늄', count: 3, supplyAmt: 85000000, vat: 8500000 },
    { bizNo: '345-67-89012', name: '현대모비스', count: 12, supplyAmt: 420000000, vat: 42000000 },
    { bizNo: '456-78-90123', name: '한국로버트보쉬', count: 2, supplyAmt: 35000000, vat: 3500000 },
  ];

  // 💡 [Data 2] 매입처별 세금계산서 합계표 시뮬레이션
  const purchaseData: TaxInvoiceSummary[] = [
    { bizNo: '567-89-01234', name: '포스코(주)', count: 8, supplyAmt: 210000000, vat: 21000000 },
    { bizNo: '678-90-12345', name: 'LG화학', count: 4, supplyAmt: 120000000, vat: 12000000 },
    { bizNo: '789-01-23456', name: '알파문구', count: 15, supplyAmt: 4500000, vat: 450000 },
    { bizNo: '890-12-34567', name: '한국전력공사', count: 3, supplyAmt: 18000000, vat: 1800000 },
  ];

  const salesTotal = useMemo(() => {
    return salesData.reduce((acc, curr) => ({
      count: acc.count + curr.count,
      supplyAmt: acc.supplyAmt + curr.supplyAmt,
      vat: acc.vat + curr.vat
    }), { count: 0, supplyAmt: 0, vat: 0 });
  }, [salesData]);

  const purchaseTotal = useMemo(() => {
    return purchaseData.reduce((acc, curr) => ({
      count: acc.count + curr.count,
      supplyAmt: acc.supplyAmt + curr.supplyAmt,
      vat: acc.vat + curr.vat
    }), { count: 0, supplyAmt: 0, vat: 0 });
  }, [purchaseData]);

  // 💡 [기능 1] 인쇄
  const handlePrintPdf = () => window.print();

  // 💡 [기능 2] 엑셀 변환 (탐색기 지정)
  const handleExportExcel = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `부가가치세 관리 - ${activeTab === 'SALES' ? '매출처별 합계표' : activeTab === 'PURCHASE' ? '매입처별 합계표' : '부가가치세 신고서'}\n`;
    csvContent += `신고기간,${period}\n\n`;

    if (activeTab === 'SALES' || activeTab === 'PURCHASE') {
      const data = activeTab === 'SALES' ? salesData : purchaseData;
      const total = activeTab === 'SALES' ? salesTotal : purchaseTotal;
      
      csvContent += `사업자등록번호,상호(법인명),매수,공급가액,세액,합계\n`;
      data.forEach(row => {
        csvContent += `${row.bizNo},"${row.name}",${row.count},${row.supplyAmt},${row.vat},${row.supplyAmt + row.vat}\n`;
      });
      csvContent += `합계,,${total.count},${total.supplyAmt},${total.vat},${total.supplyAmt + total.vat}\n`;
    } else {
      csvContent += `구분,공급가액,세액\n`;
      csvContent += `과세표준 및 매출세액,${salesTotal.supplyAmt},${salesTotal.vat}\n`;
      csvContent += `매입세액,${purchaseTotal.supplyAmt},${purchaseTotal.vat}\n`;
      csvContent += `납부(환급)세액,,${salesTotal.vat - purchaseTotal.vat}\n`;
    }

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `부가세관리_${activeTab}_${period}.csv`,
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
        link.download = `부가세관리_${activeTab}.csv`;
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
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><Percent size={24}/></div>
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
          <button onClick={() => setActiveTab('SALES')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'SALES' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><ArrowRight size={16} className="text-blue-500"/> {t.tabSales}</button>
          <button onClick={() => setActiveTab('PURCHASE')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'PURCHASE' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><ArrowRight size={16} className="text-rose-500 rotate-180"/> {t.tabPurchase}</button>
          <button onClick={() => setActiveTab('REPORT')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'REPORT' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><FileText size={16}/> {t.tabReport}</button>
        </div>
        
        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
          <Calendar size={16} className="text-slate-400 ml-2" />
          <select value={period} onChange={e=>setPeriod(e.target.value)} className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer px-2 py-1 border-none">
            <option value="2026-1-0">2026년 1기 예정 (1월~3월)</option>
            <option value="2026-1-1">2026년 1기 확정 (4월~6월)</option>
            <option value="2026-2-0">2026년 2기 예정 (7월~9월)</option>
            <option value="2026-2-1">2026년 2기 확정 (10월~12월)</option>
          </select>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-y-auto custom-scrollbar p-6 print:p-0 print:border-none print:shadow-none">
        
        {/* Print Header */}
        <div className="hidden print:block text-center border-b-4 border-slate-800 pb-4 mb-6">
          <h1 className="text-2xl font-black text-slate-900 tracking-widest">
            {activeTab === 'SALES' ? '매출처별 세금계산서 합계표' : activeTab === 'PURCHASE' ? '매입처별 세금계산서 합계표' : '부가가치세 신고서'}
          </h1>
          <p className="text-sm font-bold text-slate-600 mt-2">
            신고기간: {period === '2026-1-1' ? '2026년 1기 확정 (4.1 ~ 6.30)' : period}
          </p>
          <div className="flex justify-between items-end mt-4">
            <p className="text-sm font-black text-slate-800">상호(법인명): (주) IUES 글로벌</p>
            <p className="text-xs font-bold text-slate-500">(단위: 원)</p>
          </div>
        </div>

        {/* 💡 탭 1 & 2: 세금계산서 합계표 */}
        {(activeTab === 'SALES' || activeTab === 'PURCHASE') && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 print:mb-4">
              <div className={`p-4 rounded-xl border ${activeTab === 'SALES' ? 'border-blue-100 bg-blue-50' : 'border-rose-100 bg-rose-50'} print:border-slate-300 print:bg-white`}>
                <span className={`text-sm font-bold ${activeTab === 'SALES' ? 'text-blue-800' : 'text-rose-800'} print:text-black`}>총 교부 매수</span>
                <span className={`block text-2xl font-black ${activeTab === 'SALES' ? 'text-blue-600' : 'text-rose-600'} mt-2 print:text-black text-right`}>
                  {formatNum(activeTab === 'SALES' ? salesTotal.count : purchaseTotal.count)}<span className="text-sm"> 매</span>
                </span>
              </div>
              <div className={`p-4 rounded-xl border ${activeTab === 'SALES' ? 'border-blue-100 bg-blue-50' : 'border-rose-100 bg-rose-50'} print:border-slate-300 print:bg-white`}>
                <span className={`text-sm font-bold ${activeTab === 'SALES' ? 'text-blue-800' : 'text-rose-800'} print:text-black`}>공급가액 총계</span>
                <span className={`block text-2xl font-black ${activeTab === 'SALES' ? 'text-blue-600' : 'text-rose-600'} mt-2 print:text-black text-right`}>
                  {formatNum(activeTab === 'SALES' ? salesTotal.supplyAmt : purchaseTotal.supplyAmt)}
                </span>
              </div>
              <div className={`p-4 rounded-xl border ${activeTab === 'SALES' ? 'border-blue-200 bg-blue-100/50' : 'border-rose-200 bg-rose-100/50'} print:border-slate-800 print:border-2 print:bg-white`}>
                <span className={`text-sm font-black ${activeTab === 'SALES' ? 'text-blue-900' : 'text-rose-900'} print:text-black`}>세액 총계</span>
                <span className={`block text-3xl font-black ${activeTab === 'SALES' ? 'text-blue-700' : 'text-rose-700'} mt-2 print:text-black text-right`}>
                  {formatNum(activeTab === 'SALES' ? salesTotal.vat : purchaseTotal.vat)}
                </span>
              </div>
            </div>

            <div className="border border-slate-300 rounded-xl overflow-hidden print:border-slate-800 print:border-2">
              <table className="w-full text-center text-sm print:text-[11px]">
                <thead className="bg-slate-100 border-b-2 border-slate-400">
                  <tr>
                    <th className="p-3 font-black text-slate-800 border-r border-slate-300 w-16">No</th>
                    <th className="p-3 font-black text-slate-800 border-r border-slate-300 w-36">사업자등록번호</th>
                    <th className="p-3 font-black text-slate-800 border-r border-slate-300">상호 (법인명)</th>
                    <th className="p-3 font-black text-slate-800 border-r border-slate-300 w-24">매수</th>
                    <th className="p-3 font-black text-slate-800 border-r border-slate-300 w-40">공급가액</th>
                    <th className="p-3 font-black text-slate-800 border-r border-slate-300 w-36">세액</th>
                    <th className="p-3 font-black text-slate-800 w-40">합계 (공급대가)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {(activeTab === 'SALES' ? salesData : purchaseData).map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 print:hover:bg-transparent">
                      <td className="p-2 border-r border-slate-300 text-slate-500">{idx + 1}</td>
                      <td className="p-2 border-r border-slate-300 font-bold tracking-wider">{row.bizNo}</td>
                      <td className="p-2 border-r border-slate-300 text-left pl-4 font-black">{row.name}</td>
                      <td className="p-2 border-r border-slate-300">{row.count}</td>
                      <td className="p-2 border-r border-slate-300 text-right pr-4 font-bold text-slate-700">{formatNum(row.supplyAmt)}</td>
                      <td className="p-2 border-r border-slate-300 text-right pr-4 font-bold text-slate-700">{formatNum(row.vat)}</td>
                      <td className="p-2 text-right pr-4 font-black text-slate-800 bg-slate-50/50 print:bg-transparent">{formatNum(row.supplyAmt + row.vat)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 border-t-2 border-slate-800">
                  <tr>
                    <td colSpan={3} className="p-3 border-r border-slate-300 font-black text-lg">합 계</td>
                    <td className="p-3 border-r border-slate-300 font-black text-lg">{formatNum(activeTab === 'SALES' ? salesTotal.count : purchaseTotal.count)}</td>
                    <td className="p-3 border-r border-slate-300 text-right pr-4 font-black text-lg text-slate-800">{formatNum(activeTab === 'SALES' ? salesTotal.supplyAmt : purchaseTotal.supplyAmt)}</td>
                    <td className="p-3 border-r border-slate-300 text-right pr-4 font-black text-lg text-slate-800">{formatNum(activeTab === 'SALES' ? salesTotal.vat : purchaseTotal.vat)}</td>
                    <td className="p-3 text-right pr-4 font-black text-xl text-slate-900 bg-slate-200/50 print:bg-transparent">{formatNum((activeTab === 'SALES' ? salesTotal.supplyAmt : purchaseTotal.supplyAmt) + (activeTab === 'SALES' ? salesTotal.vat : purchaseTotal.vat))}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {/* 💡 탭 3: 부가가치세 신고서 */}
        {activeTab === 'REPORT' && (
          <div className="max-w-4xl mx-auto border-2 border-slate-800 p-2 relative bg-white">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black tracking-widest">[ 부 가 가 치 세 신 고 서 ]</h2>
              <p className="text-sm font-bold mt-2">(일반과세자용)</p>
            </div>
            
            <table className="w-full text-center border-collapse border border-slate-800 mb-8 text-sm print:text-[11px]">
              <thead className="bg-slate-100">
                <tr>
                  <th colSpan={2} className="border border-slate-800 p-2">구 분</th>
                  <th className="border border-slate-800 p-2 w-48">금액 (공급가액)</th>
                  <th className="border border-slate-800 p-2 w-48">세 액</th>
                </tr>
              </thead>
              <tbody>
                {/* 과세표준 및 매출세액 */}
                <tr>
                  <td rowSpan={4} className="border border-slate-800 w-12 font-bold writing-vertical-rl bg-blue-50 text-blue-900">과세표준 및 매출세액</td>
                  <td className="border border-slate-800 p-2 text-left bg-white">세금계산서 발급분</td>
                  <td className="border border-slate-800 p-2 text-right font-bold">{formatNum(salesTotal.supplyAmt)}</td>
                  <td className="border border-slate-800 p-2 text-right font-bold">{formatNum(salesTotal.vat)}</td>
                </tr>
                <tr>
                  <td className="border border-slate-800 p-2 text-left bg-white">신용카드·현금영수증 발행분</td>
                  <td className="border border-slate-800 p-2 text-right">0</td>
                  <td className="border border-slate-800 p-2 text-right">0</td>
                </tr>
                <tr>
                  <td className="border border-slate-800 p-2 text-left bg-white">영세율 세금계산서 발급분</td>
                  <td className="border border-slate-800 p-2 text-right">0</td>
                  <td className="border border-slate-800 p-2 text-right">0</td>
                </tr>
                <tr className="bg-blue-100/50 print:bg-blue-50">
                  <td className="border border-slate-800 p-2 text-center font-black text-blue-900">합 계 (가)</td>
                  <td className="border border-slate-800 p-2 text-right font-black text-blue-800">{formatNum(salesTotal.supplyAmt)}</td>
                  <td className="border border-slate-800 p-2 text-right font-black text-blue-800">{formatNum(salesTotal.vat)}</td>
                </tr>

                {/* 매입세액 */}
                <tr>
                  <td rowSpan={4} className="border border-slate-800 w-12 font-bold writing-vertical-rl bg-rose-50 text-rose-900">매 입 세 액</td>
                  <td className="border border-slate-800 p-2 text-left bg-white">세금계산서수취분 일반매입</td>
                  <td className="border border-slate-800 p-2 text-right font-bold">{formatNum(purchaseTotal.supplyAmt)}</td>
                  <td className="border border-slate-800 p-2 text-right font-bold">{formatNum(purchaseTotal.vat)}</td>
                </tr>
                <tr>
                  <td className="border border-slate-800 p-2 text-left bg-white">세금계산서수취분 고정자산매입</td>
                  <td className="border border-slate-800 p-2 text-right">0</td>
                  <td className="border border-slate-800 p-2 text-right">0</td>
                </tr>
                <tr>
                  <td className="border border-slate-800 p-2 text-left bg-white">그 밖의 공제매입세액</td>
                  <td className="border border-slate-800 p-2 text-right">0</td>
                  <td className="border border-slate-800 p-2 text-right">0</td>
                </tr>
                <tr className="bg-rose-100/50 print:bg-rose-50">
                  <td className="border border-slate-800 p-2 text-center font-black text-rose-900">합 계 (나)</td>
                  <td className="border border-slate-800 p-2 text-right font-black text-rose-800">{formatNum(purchaseTotal.supplyAmt)}</td>
                  <td className="border border-slate-800 p-2 text-right font-black text-rose-800">{formatNum(purchaseTotal.vat)}</td>
                </tr>

                {/* 납부(환급)세액 */}
                <tr className="bg-slate-800 text-white print:bg-white print:text-black">
                  <td colSpan={2} className="border border-slate-800 p-4 text-center font-black text-lg">납 부 (환 급) 세 액  (가 - 나)</td>
                  <td className="border border-slate-800 p-4 bg-slate-200 print:bg-white"></td>
                  <td className="border border-slate-800 p-4 text-right font-black text-2xl text-emerald-400 print:text-black">
                    {formatNum(salesTotal.vat - purchaseTotal.vat)}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="text-right text-sm font-bold">
              <p>위와 같이 부가가치세를 신고합니다.</p>
              <p className="mt-2">신고인 : (주) IUES 글로벌 (인)</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}