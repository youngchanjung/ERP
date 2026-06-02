import { useState, useRef } from 'react';
import { 
  DollarSign, FileText, History, Search, Plus, 
  CheckCircle, XCircle, TrendingDown, TrendingUp, Minus, 
  ArrowRight, Download, Upload, FileSpreadsheet, Building2,
  X, Send, CheckSquare, FileUp
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

interface PriceMaster {
  id: string; itemCode: string; itemName: string; spec: string;
  vendor: string; currency: string; unitPrice: number; uom: string;
  validTo: string; trend: 'UP' | 'DOWN' | 'FLAT';
}

interface Quotation {
  id: string; rfqNo: string; vendor: string; itemName: string;
  qty: number; quotedPrice: number; totalAmount: number;
  receivedDate: string; status: '검토중' | '승인됨' | '반려됨' | '결재상신';
}

export default function PriceManagement({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const [activeTab, setActiveTab] = useState<'PRICE_MASTER' | 'QUOTATIONS' | 'PRICE_TREND'>('PRICE_MASTER');

  const [priceList, setPriceList] = useState<PriceMaster[]>([
    { id: 'PM01', itemCode: 'RM-ST-001', itemName: 'Cold Rolled Steel Sheet', spec: 'CR 1.0T x 1219 x Coil', vendor: '(주)포스코스틸', currency: 'KRW', unitPrice: 1250, uom: 'KG', validTo: '2026-12-31', trend: 'UP' },
    { id: 'PM02', itemCode: 'RM-AL-005', itemName: 'Aluminum Extrusion Profile', spec: 'AL6061-T6 50x50', vendor: '동국알미늄', currency: 'KRW', unitPrice: 4500, uom: 'M', validTo: '2026-06-30', trend: 'DOWN' },
    { id: 'PM03', itemCode: 'CP-IC-102', itemName: 'Microcontroller MCU', spec: 'STM32F103C8T6', vendor: 'Mouser Electronics', currency: 'USD', unitPrice: 3.45, uom: 'EA', validTo: '2026-12-31', trend: 'FLAT' },
  ]);

  const [quotations, setQuotations] = useState<Quotation[]>([
    { id: 'QT-2605-001', rfqNo: 'RFQ-2026-055', vendor: '동국알미늄', itemName: 'Aluminum Extrusion Profile', qty: 1000, quotedPrice: 4400, totalAmount: 4400000, receivedDate: '2026-05-25', status: '검토중' },
    { id: 'QT-2605-002', rfqNo: 'RFQ-2026-055', vendor: '알루코', itemName: 'Aluminum Extrusion Profile', qty: 1000, quotedPrice: 4600, totalAmount: 4600000, receivedDate: '2026-05-26', status: '검토중' },
  ]);

  // 💡 모달 상태 관리
  const [isBulkUpdateOpen, setIsBulkUpdateOpen] = useState(false);
  const [isNewQuoteOpen, setIsNewQuoteOpen] = useState(false);
  
  // 신규 견적 폼 상태
  const [newQuote, setNewQuote] = useState({ rfqNo: '', vendor: '', itemName: '', qty: 0, quotedPrice: 0 });

  // 일괄 갱신 엑셀 파싱 데이터 (시뮬레이션)
  const [bulkUpdateData, setBulkUpdateData] = useState<any[]>([]);
  const excelInputRef = useRef<HTMLInputElement>(null);

  const formatNum = (num: number) => num.toLocaleString('en-US');

  // 견적 승인 (결재 시스템 연동 시뮬레이션)
  const handleRequestQuoteApproval = (quoteId: string) => {
    if(window.confirm('이 견적을 채택하여 단가 갱신 전자결재를 상신하시겠습니까?')) {
      setQuotations(prev => prev.map(q => q.id === quoteId ? { ...q, status: '결재상신' } : q));
      alert('[단가 갱신 품의서]가 전자결재 시스템으로 상신되었습니다. 결재 완료 시 마스터에 자동 반영됩니다.');
    }
  };

  // 신규 견적 등록 저장
  const handleSaveNewQuote = () => {
    if(!newQuote.rfqNo || !newQuote.vendor || !newQuote.itemName || newQuote.qty <= 0 || newQuote.quotedPrice <= 0) {
      return alert('모든 항목을 올바르게 입력해주세요.');
    }
    const newRecord: Quotation = {
      id: `QT-NEW-${Date.now().toString().slice(-4)}`,
      rfqNo: newQuote.rfqNo, vendor: newQuote.vendor, itemName: newQuote.itemName,
      qty: newQuote.qty, quotedPrice: newQuote.quotedPrice, totalAmount: newQuote.qty * newQuote.quotedPrice,
      receivedDate: new Date().toISOString().split('T')[0], status: '검토중'
    };
    setQuotations([newRecord, ...quotations]);
    setIsNewQuoteOpen(false);
    setNewQuote({ rfqNo: '', vendor: '', itemName: '', qty: 0, quotedPrice: 0 });
  };

  // 단가 일괄 갱신 엑셀 업로드 시뮬레이션
  const handleExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    alert(`[${file.name}] 파일 업로드 및 단가 변동 데이터 파싱 성공`);
    
    // 시뮬레이션 데이터
    setBulkUpdateData([
      { itemCode: 'RM-ST-001', itemName: 'Cold Rolled Steel Sheet', oldPrice: 1250, newPrice: 1300, variance: '+4.0%' },
      { itemCode: 'RM-AL-005', itemName: 'Aluminum Extrusion Profile', oldPrice: 4500, newPrice: 4400, variance: '-2.2%' }
    ]);
    e.target.value = '';
  };

  // 일괄 갱신 결재 상신
  const handleBulkApprovalRequest = () => {
    if(bulkUpdateData.length === 0) return alert('업로드된 단가 갱신 데이터가 없습니다.');
    alert(`${bulkUpdateData.length}건의 단가 갱신 내역이 전자결재 시스템으로 상신되었습니다.\n결재 완료 즉시 구매 단가 마스터에 자동 갱신됩니다.`);
    setIsBulkUpdateOpen(false);
    setBulkUpdateData([]);
  };

  const handleExcelDownload = async () => {
    const headers = "품목코드,품명,규격,주거래처,통화,단가,단위,추이,유효기간";
    const rows = priceList.map(item => `${item.itemCode},${item.itemName},${item.spec},${item.vendor},${item.currency},${item.unitPrice},${item.uom},${item.trend},${item.validTo}`).join("\n");
    const csvContent = "\uFEFF" + headers + "\n" + rows;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({ suggestedName: `IUES_구매단가마스터.csv`, types: [{ description: 'CSV 엑셀 파일', accept: { 'text/csv': ['.csv'] } }] });
        const writable = await handle.createWritable(); await writable.write(blob); await writable.close();
      } else {
        const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `IUES_구매단가마스터.csv`; a.click(); URL.revokeObjectURL(url);
      }
    } catch (err: any) { if (err.name !== 'AbortError') console.error(err); }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* 헤더 및 탭 네비게이션 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><FileSpreadsheet size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">단가 및 견적 관리</h1>
            <p className="text-xs text-[#64748b] mt-1">협력사 견적 비교, 구매 단가 마스터 갱신 및 이력 관리</p>
          </div>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button onClick={() => setActiveTab('PRICE_MASTER')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'PRICE_MASTER' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><DollarSign size={16}/> 단가 마스터</button>
          <button onClick={() => setActiveTab('QUOTATIONS')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'QUOTATIONS' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><FileText size={16}/> 견적서 관리</button>
          <button onClick={() => setActiveTab('PRICE_TREND')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'PRICE_TREND' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><History size={16}/> 단가 이력</button>
        </div>
      </div>

      {/* 탭 1: 구매 단가 마스터 */}
      {activeTab === 'PRICE_MASTER' && (
        <div className="flex flex-col flex-1 overflow-hidden min-h-0 gap-4 animate-in slide-in-from-right-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-200 shrink-0">
            <div className="relative w-72">
              <input type="text" placeholder="품목코드 또는 품명 검색..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 transition-colors" />
              <Search size={16} className="absolute left-3.5 top-2.5 text-slate-400"/>
            </div>
            <div className="flex gap-2">
              <button onClick={handleExcelDownload} className="px-3 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-1.5 transition-colors shadow-sm"><Download size={14}/> 엑셀 다운로드</button>
              {/* 💡 단가 일괄 갱신 모달 열기 버튼 */}
              <button onClick={() => setIsBulkUpdateOpen(true)} className="px-3 py-2 bg-[#1d4f82] border border-[#1d4f82] hover:bg-[#153a61] text-white font-bold rounded-lg text-xs flex items-center gap-1.5 transition-colors shadow-sm"><Upload size={14}/> 단가 일괄 갱신 (전자결재)</button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-hidden flex flex-col min-h-0">
            <div className="overflow-y-auto custom-scrollbar flex-1">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#f8fafc] sticky top-0 z-10 border-b border-slate-200">
                  <tr className="text-slate-500 text-[12px] font-bold">
                    <th className="py-3 px-4">품목코드 / 품명</th><th className="py-3 px-4">규격 (Spec)</th><th className="py-3 px-4">주거래처 (Vendor)</th><th className="py-3 px-4 text-right">통화</th><th className="py-3 px-4 text-right">현재 단가 (U/P)</th><th className="py-3 px-4 text-center">단위</th><th className="py-3 px-4 text-center">추이</th><th className="py-3 px-4 text-center">유효기간</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {priceList.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4"><p className="text-[11px] font-bold text-slate-400 mb-0.5">{item.itemCode}</p><p className="text-sm font-black text-slate-800">{item.itemName}</p></td>
                      <td className="py-3 px-4 text-[13px] text-slate-600">{item.spec}</td>
                      <td className="py-3 px-4"><span className="flex items-center gap-1.5 text-[13px] font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded w-fit"><Building2 size={12}/> {item.vendor}</span></td>
                      <td className="py-3 px-4 text-right text-[12px] font-bold text-slate-500">{item.currency}</td>
                      <td className="py-3 px-4 text-right text-[14px] font-black text-amber-600">{formatNum(item.unitPrice)}</td>
                      <td className="py-3 px-4 text-center text-[12px] font-bold text-slate-600">{item.uom}</td>
                      <td className="py-3 px-4 text-center">
                        {item.trend === 'UP' && <TrendingUp size={16} className="text-rose-500 mx-auto"/>}
                        {item.trend === 'DOWN' && <TrendingDown size={16} className="text-blue-500 mx-auto"/>}
                        {item.trend === 'FLAT' && <Minus size={16} className="text-slate-400 mx-auto"/>}
                      </td>
                      <td className="py-3 px-4 text-center text-[12px] text-slate-500 font-medium">{item.validTo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 탭 2: 견적서 관리 (Quotations) */}
      {activeTab === 'QUOTATIONS' && (
        <div className="flex flex-col flex-1 overflow-hidden min-h-0 gap-4 animate-in slide-in-from-right-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 shrink-0 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800">견적서 수취 및 승인 대장</h2>
              <p className="text-xs text-slate-500 mt-1">협력사로부터 접수된 견적(Quote)을 비교하고 결재를 상신하여 시스템 단가를 갱신합니다.</p>
            </div>
            {/* 💡 신규 견적 등록 버튼 연동 */}
            <button onClick={() => setIsNewQuoteOpen(true)} className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-2 shadow-sm transition-all">
              <Plus size={16}/> 신규 견적 등록
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-hidden flex flex-col min-h-0">
            <div className="overflow-y-auto custom-scrollbar flex-1">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#f8fafc] sticky top-0 z-10 border-b border-slate-200">
                  <tr className="text-slate-500 text-[12px] font-bold">
                    <th className="py-3 px-4">견적 번호 / RFQ 연결</th><th className="py-3 px-4">협력사명</th><th className="py-3 px-4">대상 품목</th><th className="py-3 px-4 text-right">견적 단가</th><th className="py-3 px-4 text-right">총 금액(견적가)</th><th className="py-3 px-4 text-center">수취 일자</th><th className="py-3 px-4 text-center">상태</th><th className="py-3 px-4 text-center">결재 상신</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quotations.map(quote => (
                    <tr key={quote.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4"><p className="text-sm font-bold text-slate-800">{quote.id}</p><p className="text-[10px] text-indigo-500 flex items-center gap-1 mt-0.5"><ArrowRight size={10}/> {quote.rfqNo}</p></td>
                      <td className="py-3 px-4"><span className="flex items-center gap-1.5 text-[13px] font-bold text-slate-700"><Building2 size={14} className="text-slate-400"/> {quote.vendor}</span></td>
                      <td className="py-3 px-4 text-[13px] font-bold text-slate-600">{quote.itemName} <span className="text-[11px] font-normal text-slate-400 ml-1">(Qty: {formatNum(quote.qty)})</span></td>
                      <td className="py-3 px-4 text-right text-[13px] font-black text-amber-600">{formatNum(quote.quotedPrice)}</td>
                      <td className="py-3 px-4 text-right text-[13px] font-bold text-slate-800">{formatNum(quote.totalAmount)}</td>
                      <td className="py-3 px-4 text-center text-[12px] text-slate-500">{quote.receivedDate}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`text-[11px] font-bold px-2 py-1 rounded-md border ${
                          quote.status === '결재상신' ? 'bg-indigo-50 text-indigo-600 border-indigo-200' :
                          quote.status === '승인됨' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                          quote.status === '반려됨' ? 'bg-rose-50 text-rose-600 border-rose-200' :
                          'bg-amber-50 text-amber-600 border-amber-200'
                        }`}>{quote.status}</span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        {quote.status === '검토중' ? (
                          <button onClick={() => handleRequestQuoteApproval(quote.id)} className="px-3 py-1.5 bg-[#1d4f82] text-white hover:bg-[#153a61] rounded font-bold text-[11px] flex items-center gap-1 transition-colors mx-auto">
                            <Send size={12}/> 결재 상신
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400">조치완료</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 탭 3: 단가 이력 (Price Trend) */}
      {activeTab === 'PRICE_TREND' && (
        <div className="flex flex-col flex-1 overflow-hidden min-h-0 gap-4 animate-in slide-in-from-right-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 shrink-0 flex items-center gap-4">
            <div className="flex-1"><label className="text-xs font-bold text-slate-500 block mb-1">분석 대상 품목 선택</label><select className="w-full border border-slate-300 rounded-lg p-2 text-sm font-bold focus:border-amber-500 outline-none">{priceList.map(p => <option key={p.id} value={p.itemCode}>[{p.itemCode}] {p.itemName}</option>)}</select></div>
            <div className="flex-1"><label className="text-xs font-bold text-slate-500 block mb-1">조회 기간</label><select className="w-full border border-slate-300 rounded-lg p-2 text-sm font-bold focus:border-amber-500 outline-none"><option>최근 1년 (1Y)</option><option>최근 3년 (3Y)</option></select></div>
            <div className="pt-5"><button className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm">이력 조회</button></div>
          </div>
          <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center p-8 text-center text-slate-400">
            <History size={48} className="mx-auto mb-4 opacity-20"/>
            <h2 className="text-lg font-bold text-slate-600 mb-2">단가 변동 그래프 및 상세 이력</h2>
            <p className="text-sm">상단에서 품목을 선택하여 과거 단가 변동 추이(그래프) 및 협력사별 이력을 확인하세요.</p>
          </div>
        </div>
      )}

      {/* 💡 [모달 1] 신규 견적 등록 모달 */}
      {isNewQuoteOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[500px] flex flex-col overflow-hidden animate-in zoom-in-95 font-sans">
            <div className="bg-amber-600 p-4 flex justify-between items-center text-white shrink-0">
              <h2 className="text-[16px] font-bold flex items-center gap-2"><Plus size={18}/> 협력사 신규 견적 등록</h2>
              <button onClick={() => setIsNewQuoteOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={18}/></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">관련 RFQ 번호</label>
                <input type="text" value={newQuote.rfqNo} onChange={e => setNewQuote({...newQuote, rfqNo: e.target.value})} className="w-full border border-slate-300 rounded p-2.5 text-sm focus:border-amber-500 outline-none font-bold" placeholder="예: RFQ-2026-060" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">협력사명 (Vendor)</label>
                <input type="text" value={newQuote.vendor} onChange={e => setNewQuote({...newQuote, vendor: e.target.value})} className="w-full border border-slate-300 rounded p-2.5 text-sm focus:border-amber-500 outline-none font-bold" placeholder="예: 동국알미늄" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">대상 품목명 (Item)</label>
                <input type="text" value={newQuote.itemName} onChange={e => setNewQuote({...newQuote, itemName: e.target.value})} className="w-full border border-slate-300 rounded p-2.5 text-sm focus:border-amber-500 outline-none font-bold" placeholder="품명 입력" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">견적 수량 (Qty)</label>
                  <input type="number" value={newQuote.qty || ''} onChange={e => setNewQuote({...newQuote, qty: Number(e.target.value)})} className="w-full border border-slate-300 rounded p-2.5 text-sm text-right focus:border-amber-500 outline-none font-bold" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-amber-700">견적 단가 (U/P)</label>
                  <input type="number" value={newQuote.quotedPrice || ''} onChange={e => setNewQuote({...newQuote, quotedPrice: Number(e.target.value)})} className="w-full border border-amber-300 rounded p-2.5 text-sm text-right focus:border-amber-500 outline-none font-bold text-amber-700 bg-amber-50" />
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-2 flex justify-between items-center">
                <span className="text-sm font-bold text-slate-500">견적 총액 (예상)</span>
                <span className="text-lg font-black text-slate-800">{formatNum(newQuote.qty * newQuote.quotedPrice)} 원</span>
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-2 bg-slate-50 shrink-0">
              <button onClick={() => setIsNewQuoteOpen(false)} className="px-5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-slate-100">취소</button>
              <button onClick={handleSaveNewQuote} className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 rounded-lg text-white font-bold text-sm shadow-sm flex items-center gap-1.5"><CheckSquare size={16}/> 견적서 대장 등록</button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 [모달 2] 단가 일괄 갱신 엑셀 업로드 및 상신 모달 */}
      <input type="file" ref={excelInputRef} className="hidden" accept=".xlsx, .xls, .csv" onChange={handleExcelUpload} />
      {isBulkUpdateOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[800px] h-[80vh] flex flex-col overflow-hidden animate-in zoom-in-95 font-sans">
            <div className="bg-[#1d4f82] p-5 flex justify-between items-center text-white shrink-0">
              <h2 className="text-[16px] font-bold flex items-center gap-2"><FileUp size={18}/> 단가 일괄 갱신 (엑셀 업로드 및 상신)</h2>
              <button onClick={() => setIsBulkUpdateOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={18}/></button>
            </div>
            
            <div className="p-6 flex flex-col flex-1 overflow-hidden min-h-0">
              <div className="flex justify-between items-end mb-4 shrink-0">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">엑셀 데이터를 기반으로 단가를 일괄 업데이트합니다.</h3>
                  <p className="text-xs text-slate-500 mt-1">전자결재 상신 후, 최종 승인권자의 결재가 완료되면 마스터에 자동 반영됩니다.</p>
                </div>
                <button onClick={() => excelInputRef.current?.click()} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-2 shadow-sm transition-all">
                  <FileUp size={16}/> 엑셀 파일 찾기
                </button>
              </div>

              <div className="border border-slate-200 rounded-xl flex-1 overflow-hidden flex flex-col min-h-0 bg-slate-50">
                <div className="overflow-y-auto custom-scrollbar flex-1">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-100 sticky top-0 border-b border-slate-200">
                      <tr className="text-slate-600 text-[12px] font-bold">
                        <th className="py-3 px-4">품목코드</th>
                        <th className="py-3 px-4">품명</th>
                        <th className="py-3 px-4 text-right">기존 단가 (A)</th>
                        <th className="py-3 px-4 text-right text-indigo-700">갱신 단가 (B)</th>
                        <th className="py-3 px-4 text-center text-rose-600">변동률</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {bulkUpdateData.length > 0 ? bulkUpdateData.map((d, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="py-3 px-4 text-xs font-bold text-slate-500">{d.itemCode}</td>
                          <td className="py-3 px-4 text-sm font-bold text-slate-800">{d.itemName}</td>
                          <td className="py-3 px-4 text-right text-sm font-medium text-slate-500">{formatNum(d.oldPrice)}</td>
                          <td className="py-3 px-4 text-right text-sm font-black text-indigo-700 bg-indigo-50/30">{formatNum(d.newPrice)}</td>
                          <td className="py-3 px-4 text-center text-[13px] font-black text-rose-600 bg-rose-50/30">{d.variance}</td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan={5} className="py-20 text-center text-slate-400">
                            <FileSpreadsheet size={40} className="mx-auto mb-3 opacity-30"/>
                            <p className="text-sm font-bold">우측 상단 버튼을 통해 엑셀 파일을 업로드해주세요.</p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex justify-end gap-2 bg-white shrink-0">
              <button onClick={() => setIsBulkUpdateOpen(false)} className="px-5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-600 font-bold text-sm hover:bg-slate-50">닫기</button>
              <button onClick={handleBulkApprovalRequest} disabled={bulkUpdateData.length === 0} className="px-5 py-2.5 bg-[#1d4f82] hover:bg-[#153a61] disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg text-white font-bold text-sm shadow-sm flex items-center gap-1.5"><Send size={16}/> 전자결재 상신</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}