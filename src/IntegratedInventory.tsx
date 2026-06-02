import { useState, useMemo } from 'react';
import { 
  Boxes, Package, Activity, Download, Printer, Database, Calendar
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '통합재고', desc: '원자재, 재공품, 완제품의 실시간 재고 현황 및 금액 통합 조회',
    exportExcel: '엑셀 변환', printPdf: 'PDF 출력',
    tabRaw: '원자재 재고', tabWip: '재공품 재고', tabFg: '완제품 재고'
  },
  EN: { 
    title: 'Integrated Inventory', desc: 'Real-time tracking of Raw Materials, WIP, and Finished Goods Valuation',
    exportExcel: 'Export Excel', printPdf: 'Print PDF',
    tabRaw: 'Raw Materials', tabWip: 'WIP', tabFg: 'Finished Goods'
  },
  VN: { 
    title: 'Tồn kho tổng hợp', desc: 'Theo dõi thời gian thực của Nguyên vật liệu, Bán thành phẩm và Thành phẩm',
    exportExcel: 'Xuất Excel', printPdf: 'In PDF',
    tabRaw: 'Nguyên vật liệu', tabWip: 'Bán thành phẩm', tabFg: 'Thành phẩm'
  }
};

interface InventoryItem {
  id: string;
  name: string;
  category: '원자재' | '재공품' | '완제품';
  qty: number;
  unit: string;
  unitPrice: number; // 실제 단가 (원)
  totalValue: number; // 실제 총액 (원)
}

export default function IntegratedInventory({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [activeTab, setActiveTab] = useState<'RAW' | 'WIP' | 'FG'>('RAW');
  const targetDate = new Date().toISOString().split('T')[0];

  // 💡 백만원 단위 포맷터
  const formatMillions = (valueInKrw: number) => {
    return (valueInKrw / 1000000).toLocaleString('ko-KR', { maximumFractionDigits: 0 });
  };
  const formatNum = (num: number) => num.toLocaleString('ko-KR');

  // 모의 데이터 (실제 금액: 원 단위)
  const [inventory] = useState<InventoryItem[]>([
    // 원자재 (Total 10억 = 1000 백만원)
    { id: 'RM-001', name: 'CR 1.0T 철판', category: '원자재', qty: 50000, unit: 'EA', unitPrice: 10000, totalValue: 500000000 },
    { id: 'RM-002', name: '알루미늄 프로파일', category: '원자재', qty: 15000, unit: 'EA', unitPrice: 20000, totalValue: 300000000 },
    { id: 'RM-003', name: '기타 부자재', category: '원자재', qty: 100000, unit: 'EA', unitPrice: 2000, totalValue: 200000000 },
    
    // 재공품 (Total 15억 = 1500 백만원)
    { id: 'WIP-001', name: '프레스 가공품 (A타입)', category: '재공품', qty: 16000, unit: 'EA', unitPrice: 50000, totalValue: 800000000 },
    { id: 'WIP-002', name: '조립 대기품 (B타입)', category: '재공품', qty: 10000, unit: 'EA', unitPrice: 70000, totalValue: 700000000 },
    
    // 완제품 (Total 20억 = 2000 백만원)
    { id: 'FG-001', name: 'A테크 납품용 제품', category: '완제품', qty: 6000, unit: 'EA', unitPrice: 200000, totalValue: 1200000000 },
    { id: 'FG-002', name: 'B사 납품용 제품', category: '완제품', qty: 3200, unit: 'EA', unitPrice: 250000, totalValue: 800000000 },
  ]);

  const rawData = inventory.filter(i => i.category === '원자재');
  const wipData = inventory.filter(i => i.category === '재공품');
  const fgData = inventory.filter(i => i.category === '완제품');

  const sumRaw = rawData.reduce((acc, curr) => acc + curr.totalValue, 0);
  const sumWip = wipData.reduce((acc, curr) => acc + curr.totalValue, 0);
  const sumFg = fgData.reduce((acc, curr) => acc + curr.totalValue, 0);
  const totalValue = sumRaw + sumWip + sumFg;

  // 인쇄
  const handlePrintPdf = () => window.print();

  // 엑셀 내보내기 (탐색기)
  const handleExportExcel = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `통합재고 현황\n`;
    csvContent += `기준일자,${targetDate}\n`;
    csvContent += `금액단위,백만원\n\n`;

    csvContent += `구분,품목코드,품명,재고수량,단위,총 재고금액(백만원)\n`;
    
    inventory.forEach(item => {
      csvContent += `${item.category},${item.id},"${item.name}",${item.qty},${item.unit},${(item.totalValue / 1000000).toFixed(0)}\n`;
    });

    csvContent += `\n총 재고금액 합계,,,,,${(totalValue / 1000000).toFixed(0)}\n`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `통합재고_${targetDate}.csv`,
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
        link.download = `통합재고_${targetDate}.csv`;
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
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><Boxes size={24}/></div>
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
          <button onClick={() => setActiveTab('RAW')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'RAW' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Database size={16}/> {t.tabRaw}</button>
          <button onClick={() => setActiveTab('WIP')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'WIP' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Activity size={16}/> {t.tabWip}</button>
          <button onClick={() => setActiveTab('FG')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'FG' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Package size={16}/> {t.tabFg}</button>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200 px-3">
          <Calendar size={16} className="text-slate-400" />
          <span className="text-sm font-bold text-slate-700">{targetDate}</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-y-auto custom-scrollbar p-6 print:p-0 print:border-none print:shadow-none">
        
        {/* Print Header */}
        <div className="hidden print:block text-center border-b-4 border-slate-800 pb-4 mb-6">
          <h1 className="text-3xl font-black text-slate-900 tracking-widest">통 합 재 고 현 황</h1>
          <p className="text-sm font-bold text-slate-600 mt-2">조회일자: {targetDate}</p>
          <div className="flex justify-between items-end mt-4">
            <p className="text-sm font-black text-slate-800">법인명: (주) IUES 글로벌</p>
            <p className="text-sm font-black text-rose-600">(금액 단위: 백만원)</p>
          </div>
        </div>

        {/* Dashboard Summary (백만원 표시) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 print:mb-4">
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
            <span className="text-sm font-bold text-slate-600">원자재 재고금액</span>
            <div className="text-right mt-2"><span className="text-2xl font-black text-slate-800">{formatMillions(sumRaw)}</span> <span className="text-xs font-bold text-slate-500">백만원</span></div>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
            <span className="text-sm font-bold text-slate-600">재공품 재고금액</span>
            <div className="text-right mt-2"><span className="text-2xl font-black text-slate-800">{formatMillions(sumWip)}</span> <span className="text-xs font-bold text-slate-500">백만원</span></div>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
            <span className="text-sm font-bold text-slate-600">완제품 재고금액</span>
            <div className="text-right mt-2"><span className="text-2xl font-black text-slate-800">{formatMillions(sumFg)}</span> <span className="text-xs font-bold text-slate-500">백만원</span></div>
          </div>
          <div className="p-4 rounded-xl border border-violet-200 bg-violet-50 flex flex-col justify-between print:border-slate-800 print:bg-white print:border-2 shadow-sm">
            <span className="text-sm font-black text-violet-900 print:text-black">총 재고 금액</span>
            <div className="text-right mt-2"><span className="text-3xl font-black text-violet-700 print:text-black">{formatMillions(totalValue)}</span> <span className="text-sm font-bold text-violet-500 print:text-slate-800">백만원</span></div>
          </div>
        </div>

        <div className="flex justify-end mb-2 print:hidden">
          <span className="text-xs font-black text-rose-500 bg-rose-50 px-2 py-1 rounded">(표시 금액 단위: 백만원)</span>
        </div>

        {/* Inventory Table */}
        <div className="border border-slate-200 rounded-xl overflow-hidden print:border-slate-800 print:border-2">
          <table className="w-full text-center text-sm print:text-xs">
            <thead className="bg-slate-100 border-b-2 border-slate-300">
              <tr>
                <th className="p-3 font-black text-slate-800 border-r border-slate-300 w-32">품목코드</th>
                <th className="p-3 font-black text-slate-800 border-r border-slate-300">품 명</th>
                <th className="p-3 font-black text-slate-800 border-r border-slate-300 w-32">수 량</th>
                <th className="p-3 font-black text-slate-800 border-r border-slate-300 w-24">단 위</th>
                <th className="p-3 font-black text-indigo-700 w-48 bg-indigo-50/50 print:bg-transparent">재고금액 (백만원)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {(activeTab === 'RAW' ? rawData : activeTab === 'WIP' ? wipData : fgData).map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 print:hover:bg-transparent">
                  <td className="p-3 border-r border-slate-300 font-bold text-slate-500 tracking-wider">{row.id}</td>
                  <td className="p-3 border-r border-slate-300 text-left pl-4 font-black">{row.name}</td>
                  <td className="p-3 border-r border-slate-300 text-right pr-4 font-bold">{formatNum(row.qty)}</td>
                  <td className="p-3 border-r border-slate-300 text-slate-600">{row.unit}</td>
                  <td className="p-3 text-right pr-4 font-black text-indigo-700 bg-indigo-50/20 print:bg-transparent">{formatMillions(row.totalValue)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50 border-t-2 border-slate-800 font-black">
              <tr>
                <td colSpan={2} className="p-3 border-r border-slate-300 text-center text-slate-800 text-lg">합 계</td>
                <td colSpan={2} className="p-3 border-r border-slate-300 text-right pr-4"></td>
                <td className="p-3 text-right pr-4 text-xl text-indigo-800 bg-slate-200/50 print:bg-transparent">
                  {formatMillions(activeTab === 'RAW' ? sumRaw : activeTab === 'WIP' ? sumWip : sumFg)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

      </div>
    </div>
  );
}