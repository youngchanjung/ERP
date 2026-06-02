import { useState, useEffect } from 'react';
import { 
  FileText, Search, Download, CheckCircle, Clock,
  Building, Calendar, DollarSign, Printer, X, 
  ListChecks, Hash, CreditCard, FileDown, Paperclip
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '수주 계약 원장 (Sales Order Ledger)', desc: '등록된 수주 및 정식 계약 내역을 종합적으로 조회하고 관리합니다.',
    searchPlaceholder: '수주 번호, PO 번호 또는 고객사 검색',
    btnExport: '수주 대장 다운로드', btnDownloadOrigin: '원본 파일 다운로드',
    emptyTitle: '좌측에서 수주 계약을 선택해주세요', emptyDesc: '계약 건을 선택하면 업로드된 수주 계약서/발주서(PO) 원본 문서를 확인할 수 있습니다.',
    noFile: '등록된 첨부파일(PDF)이 없습니다.',
    statusPending: '대기', statusInProgress: '진행중', statusCompleted: '완료',
    alertExportSuccess: '수주 대장 엑셀 파일이 지정된 위치에 성공적으로 저장되었습니다.',
    csvTitle: '수주 계약 원장',
    csvHeaders: '계약번호,PO번호,고객사,프로젝트,계약일자,납기요구일,결제조건,통화,총계약금액,상태',
    csvFileName: '수주계약원장'
  },
  EN: { 
    title: 'Sales Order Ledger', desc: 'Comprehensively view and manage registered sales orders and formal contracts.',
    searchPlaceholder: 'Search SO No, PO No, or Customer',
    btnExport: 'Download Ledger', btnDownloadOrigin: 'Download Original File',
    emptyTitle: 'Please select a Sales Contract', emptyDesc: 'Select an order from the list to view the uploaded original PO/Contract document.',
    noFile: 'No attached file (PDF) found.',
    statusPending: 'Pending', statusInProgress: 'In Progress', statusCompleted: 'Completed',
    alertExportSuccess: 'The Sales Order ledger has been successfully saved.',
    csvTitle: 'Sales Contract Ledger',
    csvHeaders: 'Contract No,PO No,Customer,Project,Contract Date,Due Date,Payment Terms,Currency,Total Amount,Status',
    csvFileName: 'SalesContractLedger'
  },
  VN: { 
    title: 'Sổ cái Hợp đồng (Sales Order)', desc: 'Xem và quản lý toàn diện các đơn đặt hàng và hợp đồng chính thức.',
    searchPlaceholder: 'Tìm số HĐ, số PO hoặc Khách hàng',
    btnExport: 'Tải xuống Sổ cái', btnDownloadOrigin: 'Tải File Gốc',
    emptyTitle: 'Vui lòng chọn một Hợp đồng', emptyDesc: 'Chọn một hợp đồng từ danh sách để xem file PO/Hợp đồng gốc đã tải lên.',
    noFile: 'Không tìm thấy file đính kèm (PDF).',
    statusPending: 'Chờ xử lý', statusInProgress: 'Đang tiến hành', statusCompleted: 'Hoàn thành',
    alertExportSuccess: 'Sổ cái Hợp đồng đã được lưu thành công.',
    csvTitle: 'Sổ cái Hợp đồng Bán hàng',
    csvHeaders: 'Số HĐ,Số PO,Khách hàng,Dự án,Ngày ký,Ngày giao,Thanh toán,Tiền tệ,Tổng giá trị,Trạng thái',
    csvFileName: 'SoCaiHopDong'
  }
};

interface OrderItem { name: string; qty: number; unitPrice: number; }
interface AttachedFile { name: string; size: string; }
interface SalesOrder {
  id: string; poNo: string; customer: string; project: string;
  orderDate: string; dueDate: string; currency: string; paymentTerms: string;
  status: '대기' | '진행중' | '완료';
  items: OrderItem[];
  attachedFile?: AttachedFile;
}

const mockSalesOrders: SalesOrder[] = [
  {
    id: 'SO-2026-0529-01', poNo: 'PO-HN-2605', customer: '하노이 R&D 센터', project: '신축 사옥 스마트 외벽 공사', orderDate: '2026-05-29', dueDate: '2026-07-15', currency: 'VND', status: '진행중', paymentTerms: '선급금 30%, 중도금 50%, 잔금 20%',
    items: [
      { name: '[VN] 알루미늄 커튼월 프레임 (현지 조립)', qty: 450, unitPrice: 850000 },
      { name: '[VN] Low-E 복층 유리 (Hai Long Glass)', qty: 450, unitPrice: 1200000 },
    ],
    attachedFile: { name: 'Signed_Contract_Hanoi_RnD.pdf', size: '2.4 MB' }
  },
  {
    id: 'SO-2026-0525-03', poNo: 'PO-SS-2605', customer: '삼성전자 (박닌)', project: '공장 증축 단열 패널 납품', orderDate: '2026-05-25', dueDate: '2026-06-20', currency: 'USD', status: '대기', paymentTerms: 'T/T 30 Days after Delivery',
    items: [
      { name: '50mm 미네랄울 단열 백패널', qty: 1200, unitPrice: 45.50 },
    ],
    attachedFile: { name: 'Samsung_PO_Official_2605.pdf', size: '1.1 MB' }
  },
  {
    id: 'SO-2026-0515-05', poNo: 'KSB-2605-01', customer: '한국 스마트건축', project: '강남 프라임 오피스 BIPV', orderDate: '2026-05-15', dueDate: '2026-06-30', currency: 'KRW', status: '완료', paymentTerms: '계약 시 50%, 납품 완료 후 50%',
    items: [
      { name: '[KR] IUES 스마트 단열 유닛 (고급형)', qty: 120, unitPrice: 1550000 },
    ]
  }
];

export default function SalesOrder({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<SalesOrder | null>(null);

  const filteredOrders = mockSalesOrders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.poNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatMoney = (val: number, currency: string) => {
    if (currency === 'USD') return `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (currency === 'VND') return `${Math.round(val).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  const calcSubtotal = (items: OrderItem[]) => items.reduce((sum, item) => sum + (item.qty * item.unitPrice), 0);
  const calcVat = (subtotal: number) => subtotal * 0.1;
  const calcTotal = (items: OrderItem[]) => {
    const sub = calcSubtotal(items);
    return sub + calcVat(sub);
  };

  const handleExportLedger = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvTitle}\n\n`;
    csvContent += `${t.csvHeaders}\n`;

    filteredOrders.forEach(o => {
      const sub = calcSubtotal(o.items);
      const vat = calcVat(sub);
      const total = sub + vat;
      const statusText = o.status === '대기' ? t.statusPending : o.status === '진행중' ? t.statusInProgress : t.statusCompleted;
      
      csvContent += `${o.id},${o.poNo},"${o.customer}","${o.project}",${o.orderDate},${o.dueDate},"${o.paymentTerms}",${o.currency},${total},${statusText}\n`;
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
    <div className="w-full min-h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px]">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><FileText size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <button onClick={handleExportLedger} className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-900 transition-colors shadow-md">
          <Download size={16}/> {t.btnExport}
        </button>
      </div>

      {/* Main Content Area (Split Layout, height expands naturally) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0">
        
        {/* Left Side: List View */}
        <div className={`md:w-[400px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedOrder ? 'hidden md:flex' : 'flex'}`}>
          {/* 💡 검색바 스크롤 상단 고정 (Sticky) */}
          <div className="p-5 bg-slate-50 border-b border-slate-100 sticky top-0 z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-blue-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50">
            {filteredOrders.map(o => {
              const statusColor = o.status === '완료' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : o.status === '진행중' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-slate-200 text-slate-700 border-slate-300';
              const statusText = o.status === '완료' ? t.statusCompleted : o.status === '진행중' ? t.statusInProgress : t.statusPending;
              
              return (
                <div key={o.id} onClick={() => setSelectedOrder(o)} className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedOrder?.id === o.id ? 'bg-blue-50 border-blue-300 shadow-md ring-1 ring-blue-500/20' : 'bg-white border-slate-200 hover:border-blue-300 shadow-sm'}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black tracking-widest text-blue-700 bg-blue-100/50 px-2 py-0.5 rounded">{o.id}</span>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-md border ${statusColor}`}>{statusText}</span>
                  </div>
                  <p className="text-base font-black text-slate-900 truncate mt-1">{o.customer}</p>
                  <p className="text-xs font-bold text-slate-500 mt-1 flex items-center gap-1"><Building size={12}/> {o.project}</p>
                  
                  {o.attachedFile && (
                    <div className="mt-2 flex items-center gap-1 text-[10px] font-bold text-slate-400">
                      <Paperclip size={12} className="text-blue-500"/> {o.attachedFile.name}
                    </div>
                  )}
                  
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-end">
                    <div className="text-[11px] font-bold text-slate-400 flex flex-col gap-0.5">
                      <span className="flex items-center gap-1"><Calendar size={12}/> {o.orderDate}</span>
                    </div>
                    <span className="text-sm font-black text-blue-800">{formatMoney(calcTotal(o.items), o.currency)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 가상 PDF 뷰어 영역 (Natural scroll) */}
        <div className={`flex-1 flex flex-col bg-slate-200 print:bg-white print:overflow-visible ${!selectedOrder ? 'hidden md:flex' : 'flex'}`}>
          {selectedOrder ? (
            <div className="flex flex-col">
              {/* 💡 뷰어 툴바 스크롤 상단 고정 (Sticky) */}
              <div className="bg-slate-800 px-5 py-3 flex justify-between items-center text-white shrink-0 print:hidden shadow-md sticky top-0 z-20">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <Paperclip size={20} className="shrink-0 text-blue-400"/>
                  <div className="flex flex-col">
                    <h3 className="font-bold truncate text-sm">
                      {selectedOrder.attachedFile ? selectedOrder.attachedFile.name : `${selectedOrder.id} - 첨부파일 없음`}
                    </h3>
                    {selectedOrder.attachedFile && <p className="text-[10px] text-slate-400">Size: {selectedOrder.attachedFile.size}</p>}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {selectedOrder.attachedFile && (
                    <button onClick={() => alert('해당 파일이 내 PC에 다운로드 되었습니다.')} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-bold transition-colors shadow-sm">
                      <FileDown size={14}/> <span className="hidden sm:inline">{t.btnDownloadOrigin}</span>
                    </button>
                  )}
                  <button onClick={() => setSelectedOrder(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                </div>
              </div>

              {/* 가상 PDF 뷰어 영역 (전체 화면 높이만큼 자연스럽게 늘어남) */}
              <div className="w-full bg-slate-300 p-4 sm:p-8 flex justify-center items-start">
                {selectedOrder.attachedFile ? (
                  <div className="w-full max-w-[21cm] min-h-[29.7cm] bg-white shadow-2xl p-12 flex flex-col relative text-slate-800">
                    
                    {/* PDF 가상 문서 디자인 */}
                    <div className="border-b-4 border-slate-900 pb-6 mb-8">
                      <h1 className="text-3xl font-black tracking-[0.2em]">PURCHASE ORDER</h1>
                      <p className="text-sm font-bold text-slate-500 mt-2 uppercase">Official Customer Document</p>
                    </div>

                    <div className="flex justify-between items-start mb-8 text-sm font-bold border-b border-slate-200 pb-6">
                      <div className="space-y-2">
                        <p><span className="inline-block w-24 text-slate-500">PO No:</span> <span className="font-black text-slate-900">{selectedOrder.poNo}</span></p>
                        <p><span className="inline-block w-24 text-slate-500">Project:</span> {selectedOrder.project}</p>
                        <p><span className="inline-block w-24 text-slate-500">Date:</span> {selectedOrder.orderDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-xl mb-1">{selectedOrder.customer}</p>
                        <p className="text-slate-500">Procurement Department</p>
                      </div>
                    </div>

                    <table className="w-full text-left text-sm border-collapse mb-8">
                      <thead className="bg-slate-100 border-y-2 border-slate-900">
                        <tr>
                          <th className="p-3 font-black text-center w-12">No</th>
                          <th className="p-3 font-black">Description</th>
                          <th className="p-3 text-center font-black w-24">Qty</th>
                          <th className="p-3 text-right font-black w-32">Price</th>
                          <th className="p-3 text-right font-black w-36">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 border-b-2 border-slate-900">
                        {selectedOrder.items.map((item, idx) => (
                          <tr key={idx}>
                            <td className="p-3 text-center text-slate-500">{idx + 1}</td>
                            <td className="p-3 font-bold">{item.name}</td>
                            <td className="p-3 text-center font-black">{item.qty}</td>
                            <td className="p-3 text-right text-slate-600">{formatMoney(item.unitPrice, selectedOrder.currency)}</td>
                            <td className="p-3 text-right font-black">{formatMoney(item.qty * item.unitPrice, selectedOrder.currency)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <div className="mt-4 p-4 border border-slate-300 rounded bg-slate-50 text-sm">
                      <p className="font-black text-slate-800 mb-2">Payment Terms</p>
                      <p className="font-bold text-slate-600">{selectedOrder.paymentTerms}</p>
                    </div>

                    <div className="mt-16 flex justify-end text-center">
                      <div>
                        <p className="font-bold text-slate-500 mb-8">Authorized Signature</p>
                        <div className="border-b border-slate-900 w-48 mx-auto relative">
                          {/* 가상 서명 */}
                          <p className="absolute bottom-2 left-0 right-0 font-[cursive] text-2xl text-blue-900 opacity-80 -rotate-6">Approved</p>
                        </div>
                        <p className="font-black mt-2">{selectedOrder.customer}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-[500px] flex flex-col items-center justify-center bg-white rounded-xl border border-slate-300 shadow-sm text-slate-400">
                    <FileText size={64} className="mb-4 opacity-20"/>
                    <p className="font-black text-lg text-slate-600">{t.noFile}</p>
                    <p className="text-sm font-bold mt-1 text-slate-500">신규 수주 계약 등록 시 첨부된 파일이 없습니다.</p>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50">
              <ListChecks size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}