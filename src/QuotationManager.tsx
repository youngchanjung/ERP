import React, { useState, useMemo } from 'react';
import { 
  Calculator, Search, Download, Printer, Plus, 
  Send, FileText, Building, Calendar, CheckCircle, 
  Clock, XCircle, FileDigit, DollarSign, X
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '단가 및 견적 관리', desc: '고객사별 단가를 산정하고 공식 견적서(Quotation)를 작성하여 발행 및 관리합니다.',
    searchPlaceholder: '고객사명, 프로젝트 또는 견적 번호 검색',
    btnNewQuote: '신규 견적 작성', btnExport: '견적서 PDF 다운로드', btnPrint: '인쇄', btnSend: '견적서 발송',
    emptyTitle: '좌측에서 견적서를 선택해주세요', emptyDesc: '목록에서 견적서를 선택하시면 상세 내역을 확인하고 고객사로 발송할 수 있습니다.',
    summaryDraft: '작성 중 (Draft)', summarySent: '발송 완료 (Sent)', summaryApproved: '수주 성공 (Won)',
    lblQuoteNo: '견적 번호', lblCustomer: '고객사명', lblProject: '프로젝트명', lblDate: '견적 일자', lblValidUntil: '유효 기간',
    colProduct: '품목명 및 규격', colQty: '수량', colUnitPrice: '단가', colAmount: '금액',
    lblSubtotal: '공급 가액', lblTax: '부가세 (VAT)', lblTotal: '총 견적 금액',
    statusDraft: '작성 중', statusSent: '발송 완료', statusWon: '수주 성공', statusLost: '수주 실패',
    alertSend: '해당 견적서가 고객사로 발송되었습니다.',
    alertExportSuccess: '견적서가 성공적으로 다운로드 되었습니다.'
  },
  EN: { 
    title: 'Quotation & Pricing Management', desc: 'Calculate pricing and manage official quotations for customers.',
    searchPlaceholder: 'Search customer, project, or quote no',
    btnNewQuote: 'New Quotation', btnExport: 'Download PDF', btnPrint: 'Print', btnSend: 'Send Quote',
    emptyTitle: 'Please select a quotation', emptyDesc: 'Select a quote from the list to view details and send it to the customer.',
    summaryDraft: 'Draft', summarySent: 'Sent', summaryApproved: 'Won',
    lblQuoteNo: 'Quote No', lblCustomer: 'Customer', lblProject: 'Project', lblDate: 'Quote Date', lblValidUntil: 'Valid Until',
    colProduct: 'Product & Spec', colQty: 'Qty', colUnitPrice: 'Unit Price', colAmount: 'Amount',
    lblSubtotal: 'Subtotal', lblTax: 'VAT', lblTotal: 'Total Amount',
    statusDraft: 'Draft', statusSent: 'Sent', statusWon: 'Won', statusLost: 'Lost',
    alertSend: 'The quotation has been sent to the customer.',
    alertExportSuccess: 'Quotation successfully downloaded.'
  },
  VN: { 
    title: 'Quản lý Báo giá & Đơn giá', desc: 'Tính toán đơn giá và quản lý các báo giá chính thức cho khách hàng.',
    searchPlaceholder: 'Tìm khách hàng, dự án hoặc số báo giá',
    btnNewQuote: 'Báo giá mới', btnExport: 'Tải xuống PDF', btnPrint: 'In', btnSend: 'Gửi Báo giá',
    emptyTitle: 'Vui lòng chọn một báo giá', emptyDesc: 'Chọn một báo giá từ danh sách để xem chi tiết và gửi cho khách hàng.',
    summaryDraft: 'Bản nháp', summarySent: 'Đã gửi', summaryApproved: 'Thành công (Won)',
    lblQuoteNo: 'Số Báo giá', lblCustomer: 'Khách hàng', lblProject: 'Dự án', lblDate: 'Ngày báo giá', lblValidUntil: 'Hiệu lực đến',
    colProduct: 'Sản phẩm & Quy cách', colQty: 'SL', colUnitPrice: 'Đơn giá', colAmount: 'Thành tiền',
    lblSubtotal: 'Cộng tiền hàng', lblTax: 'Thuế GTGT (VAT)', lblTotal: 'Tổng cộng',
    statusDraft: 'Bản nháp', statusSent: 'Đã gửi', statusWon: 'Thành công', statusLost: 'Thất bại',
    alertSend: 'Báo giá đã được gửi cho khách hàng.',
    alertExportSuccess: 'Báo giá đã được tải xuống thành công.'
  }
};

type QuoteStatus = '작성 중' | '발송 완료' | '수주 성공' | '수주 실패';

interface QuoteItem {
  id: string;
  name: string;
  spec: string;
  qty: number;
  unitPrice: number;
}

interface Quotation {
  id: string;
  customer: string;
  project: string;
  currency: string;
  date: string;
  validUntil: string;
  status: QuoteStatus;
  items: QuoteItem[];
  note: string;
}

const mockQuotations: Quotation[] = [
  {
    id: 'QT-2026-0518', customer: '하노이 R&D 센터', project: '신축 사옥 스마트 외벽 공사', currency: 'VND', date: '2026-05-20', validUntil: '2026-06-20', status: '작성 중',
    items: [
      { id: '1', name: 'IUES Smart Panel Type-A', spec: '1200x2400x150T', qty: 450, unitPrice: 2800000 },
      { id: '2', name: 'IUES Corner Panel', spec: '600x2400x150T', qty: 80, unitPrice: 3200000 },
      { id: '3', name: 'Installation Frame Kit', spec: 'Standard AL Profile', qty: 530, unitPrice: 850000 }
    ],
    note: '1. 납품 조건: DAP 현장 도착도\n2. 결제 조건: 선급금 30%, 납품 시 50%, 검수 후 20%\n3. 부가세 별도'
  },
  {
    id: 'QT-2026-0512', customer: '빈 그룹 (Vingroup)', project: '오션파크 상업시설 리모델링', currency: 'USD', date: '2026-05-15', validUntil: '2026-06-15', status: '발송 완료',
    items: [
      { id: '1', name: 'IUES Glass Facade Module', spec: 'Custom Size (Double Glazing)', qty: 220, unitPrice: 450 },
      { id: '2', name: 'Motorized Vent Window', spec: '1200x800', qty: 45, unitPrice: 620 }
    ],
    note: '1. Delivery: FOB Incheon Port\n2. Payment: 100% L/C at sight'
  },
  {
    id: 'QT-2026-0499', customer: '삼성전자 베트남 (SEV)', project: '제3공장 외장 패널 교체', currency: 'USD', date: '2026-04-28', validUntil: '2026-05-28', status: '수주 성공',
    items: [
      { id: '1', name: 'IUES Insulated Wall Panel', spec: '1000x3000x100T (Fireproof)', qty: 1200, unitPrice: 185 },
      { id: '2', name: 'Joint Sealant & Accessories', spec: 'Silicone based', qty: 1, unitPrice: 15000 }
    ],
    note: 'PO 수령 완료 (PO-SEV-260501)'
  }
];

export default function QuotationManagement({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [quotations, setQuotations] = useState<Quotation[]>(mockQuotations);
  const [selectedQuote, setSelectedQuote] = useState<Quotation | null>(null);

  const filteredData = useMemo(() => {
    return quotations.filter(q => 
      q.customer.toLowerCase().includes(searchTerm.toLowerCase()) || 
      q.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.project.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, quotations]);

  const draftCount = quotations.filter(q => q.status === '작성 중').length;
  const sentCount = quotations.filter(q => q.status === '발송 완료').length;
  const wonCount = quotations.filter(q => q.status === '수주 성공').length;

  const formatMoney = (val: number, currency: string) => {
    if (currency === 'USD') return `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (currency === 'VND') return `${Math.round(val).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  const calculateTotals = (items: QuoteItem[]) => {
    const subtotal = items.reduce((sum, item) => sum + (item.qty * item.unitPrice), 0);
    const tax = subtotal * 0.1; // VAT 10% 가정
    return { subtotal, tax, total: subtotal + tax };
  };

  const handleSendQuote = () => {
    if (!selectedQuote) return;
    if (confirm(`'${selectedQuote.customer}' 고객사로 견적서를 발송하시겠습니까?`)) {
      const updated = quotations.map(q => q.id === selectedQuote.id ? { ...q, status: '발송 완료' as const } : q);
      setQuotations(updated);
      setSelectedQuote({ ...selectedQuote, status: '발송 완료' });
      alert(t.alertSend);
    }
  };

  const handleExportPdf = () => {
    alert(t.alertExportSuccess);
  };

  return (
    // 💡 전체 스크롤: min-h-screen 적용, overflow-hidden 제거
    <div className="w-full min-h-screen flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Calculator size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-blue-700 transition-colors shadow-md">
          <Plus size={16}/> {t.btnNewQuote}
        </button>
      </div>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0 print:hidden">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.summaryDraft}</p>
            <p className="text-2xl font-black text-slate-800 mt-1">{draftCount} <span className="text-sm font-bold text-slate-500">건</span></p>
          </div>
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-600"><Clock size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-indigo-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-indigo-600 uppercase tracking-widest">{t.summarySent}</p>
            <p className="text-2xl font-black text-indigo-700 mt-1">{sentCount} <span className="text-sm font-bold text-indigo-500">건</span></p>
          </div>
          <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600"><Send size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-emerald-600 uppercase tracking-widest">{t.summaryApproved}</p>
            <p className="text-2xl font-black text-emerald-700 mt-1">{wonCount} <span className="text-sm font-bold text-emerald-500">건</span></p>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600"><CheckCircle size={24}/></div>
        </div>
      </div>

      {/* Main Content Area (전체 화면 스크롤 기반 Split Layout) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0 mt-2 flex-1">
        
        {/* Left Side: 견적서 목록 */}
        <div className={`md:w-[380px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedQuote ? 'hidden md:flex' : 'flex'}`}>
          {/* 💡 검색바 Sticky 상단 고정 */}
          <div className="p-5 bg-slate-50 border-b border-slate-100 rounded-tl-2xl md:sticky md:top-0 md:z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-blue-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50 h-full">
            {filteredData.map(quote => {
              const { total } = calculateTotals(quote.items);
              const isDraft = quote.status === '작성 중';
              const isSent = quote.status === '발송 완료';
              const isWon = quote.status === '수주 성공';
              const statusColor = isDraft ? 'bg-slate-100 text-slate-700 border-slate-200' : isSent ? 'bg-indigo-100 text-indigo-700 border-indigo-200' : isWon ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-rose-100 text-rose-700 border-rose-200';
              const statusText = isDraft ? t.statusDraft : isSent ? t.statusSent : isWon ? t.statusWon : t.statusLost;
              
              return (
                <div 
                  key={quote.id} 
                  onClick={() => setSelectedQuote(quote)} 
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedQuote?.id === quote.id ? 'shadow-md ring-2 ring-blue-500/30 border-blue-300 bg-blue-50/30' : 'hover:border-blue-300 shadow-sm bg-white border-slate-200'}`}
                >
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <span className="text-[10px] font-black tracking-widest text-slate-400">{quote.id}</span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${statusColor}`}>{statusText}</span>
                  </div>
                  <p className="text-base font-black text-slate-900 truncate leading-snug">{quote.customer}</p>
                  <p className="text-xs font-bold text-slate-500 mt-1 truncate">{quote.project}</p>
                  
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-end">
                    <div className="text-[10px] font-bold text-slate-400">{quote.date}</div>
                    <span className="text-sm font-black text-blue-700">
                      {formatMoney(total, quote.currency)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 상세 견적서 뷰 */}
        <div className={`flex-1 flex flex-col bg-slate-50 print:bg-white print:overflow-visible rounded-r-2xl ${!selectedQuote ? 'hidden md:flex' : 'flex'}`}>
          {selectedQuote ? (
            <div className="flex flex-col">
              
              {/* 💡 Detail Toolbar (Sticky 상단 고정) */}
              <div className="bg-slate-800 px-5 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white shrink-0 print:hidden shadow-md md:rounded-tr-2xl md:sticky md:top-0 md:z-20">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <FileDigit size={20} className="shrink-0 text-blue-400"/>
                  <h3 className="font-bold truncate text-lg">Quotation <span className="text-sm font-normal text-slate-400 ml-2">{selectedQuote.id}</span></h3>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button onClick={() => setSelectedQuote(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                  <button onClick={() => window.print()} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm flex-1 sm:flex-none">
                    <Printer size={14}/> <span className="hidden sm:inline">{t.btnPrint}</span>
                  </button>
                  <button onClick={handleExportPdf} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm flex-1 sm:flex-none">
                    <Download size={14}/> <span className="hidden sm:inline">{t.btnExport}</span>
                  </button>
                  
                  {selectedQuote.status === '작성 중' && (
                    <button onClick={handleSendQuote} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-black transition-colors shadow-sm animate-pulse flex-1 sm:flex-none">
                      <Send size={14}/> {t.btnSend}
                    </button>
                  )}
                </div>
              </div>

              {/* Detail Content (자연스러운 페이지 스크롤) */}
              <div className="p-6 sm:p-10 flex flex-col gap-8 bg-white m-4 sm:m-8 rounded-xl shadow-sm border border-slate-200 print:m-0 print:shadow-none print:border-none">
                
                {/* 견적서 헤더 정보 */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b-2 border-slate-800 pb-6">
                  <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter">QUOTATION</h1>
                    <p className="text-sm font-black text-slate-500 mt-2 tracking-widest">{selectedQuote.id}</p>
                  </div>
                  <div className="text-left md:text-right space-y-1">
                    <p className="text-xl font-black text-slate-800">{selectedQuote.customer}</p>
                    <p className="text-sm font-bold text-slate-500">{selectedQuote.project}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblDate}</p>
                    <p className="font-bold text-slate-800 flex items-center gap-1.5"><Calendar size={14} className="text-slate-400"/> {selectedQuote.date}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblValidUntil}</p>
                    <p className="font-bold text-slate-800 flex items-center gap-1.5"><Clock size={14} className="text-slate-400"/> {selectedQuote.validUntil}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Currency</p>
                    <p className="font-black text-blue-700 bg-blue-50 px-2 py-0.5 inline-block rounded">{selectedQuote.currency}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="font-black text-slate-800">{selectedQuote.status}</p>
                  </div>
                </div>

                {/* 견적 품목 테이블 */}
                <div className="overflow-x-auto w-full p-0">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead className="bg-slate-800 text-xs font-black text-white uppercase tracking-wider">
                      <tr>
                        <th className="p-4 w-12 text-center rounded-tl-lg">No</th>
                        <th className="p-4">{t.colProduct}</th>
                        <th className="p-4 w-24 text-center">{t.colQty}</th>
                        <th className="p-4 w-40 text-right">{t.colUnitPrice}</th>
                        <th className="p-4 w-48 text-right rounded-tr-lg">{t.colAmount}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {selectedQuote.items.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 text-center font-bold text-slate-400">{idx + 1}</td>
                          <td className="p-4">
                            <p className="font-black text-slate-800">{item.name}</p>
                            <p className="text-xs font-bold text-slate-500 mt-1">{item.spec}</p>
                          </td>
                          <td className="p-4 text-center font-bold text-slate-700">{item.qty.toLocaleString()}</td>
                          <td className="p-4 text-right font-bold text-slate-700">{formatMoney(item.unitPrice, selectedQuote.currency)}</td>
                          <td className="p-4 text-right font-black text-slate-900">{formatMoney(item.qty * item.unitPrice, selectedQuote.currency)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 견적 합계 영역 */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-t-2 border-slate-200 pt-6">
                  {/* 비고란 */}
                  <div className="w-full md:w-1/2">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Terms & Conditions / Notes</p>
                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl font-bold text-slate-600 whitespace-pre-wrap text-sm leading-relaxed">
                      {selectedQuote.note}
                    </div>
                  </div>
                  
                  {/* 총계 산출 */}
                  <div className="w-full md:w-1/3 space-y-3 bg-white p-6 rounded-xl border-2 border-slate-100 shadow-sm">
                    {(() => {
                      const { subtotal, tax, total } = calculateTotals(selectedQuote.items);
                      return (
                        <>
                          <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                            <span>{t.lblSubtotal}</span>
                            <span>{formatMoney(subtotal, selectedQuote.currency)}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                            <span>{t.lblTax}</span>
                            <span>{formatMoney(tax, selectedQuote.currency)}</span>
                          </div>
                          <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                            <span className="font-black text-slate-800 uppercase tracking-widest">{t.lblTotal}</span>
                            <span className="text-xl font-black text-blue-700">{formatMoney(total, selectedQuote.currency)}</span>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50/50 rounded-r-2xl">
              <FileText size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}