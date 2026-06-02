import { useState, useEffect } from 'react';
import { 
  ClipboardList, Search, Download, Printer, ZoomIn, ZoomOut, 
  X, Building, Calendar, Hash, Wrench, CheckCircle, Clock, 
  AlertCircle, FileText
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '영업 작업 지시서 (Work Order)', desc: '수주된 계약을 바탕으로 생산 및 시공 부서에 하달하는 작업 지시 내역을 관리합니다.',
    searchPlaceholder: '작업 지시 번호, 수주 번호 또는 프로젝트 검색',
    btnExport: '작업 지시 대장 다운로드', btnPrint: '작업 지시서 인쇄',
    emptyTitle: '좌측에서 작업 지시서를 선택해주세요', emptyDesc: '지시 건을 선택하면 전용 뷰어를 통해 생산/시공 부서용 상세 작업 지시서를 확인할 수 있습니다.',
    docTitle: '작 업 지 시 서', docSubtitle: 'OFFICIAL WORK ORDER',
    lblWoNo: '작업 지시 번호:', lblSoNo: '관련 수주 번호:', lblIssueDate: '지시 일자:', lblDueDate: '완료 목표일:',
    lblProject: '프로젝트명', lblCustomer: '고객사', lblManager: '영업 담당자',
    colNo: 'No', colItem: '작업 대상 품목 및 규격', colQty: '지시 수량', colNote: '생산/가공 특이사항',
    lblInstruction: '특별 작업 지시 사항 (Special Instructions)',
    statusPending: '작업 대기', statusInProgress: '생산 진행중', statusCompleted: '작업 완료',
    alertExportSuccess: '작업 지시 대장 엑셀 파일이 성공적으로 저장되었습니다.',
    csvTitle: '작업 지시서 발행 대장',
    csvHeaders: '작업지시번호,수주번호,프로젝트,고객사,지시일자,완료목표일,영업담당자,상태',
    csvFileName: '작업지시대장',
    footerText: 'IUES ERP - PRODUCTION & WORK ORDER MODULE'
  },
  EN: { 
    title: 'Work Order Management', desc: 'Manage work orders issued to the production and construction departments based on sales contracts.',
    searchPlaceholder: 'Search WO No, SO No, or Project',
    btnExport: 'Download Ledger', btnPrint: 'Print Work Order',
    emptyTitle: 'Please select a Work Order', emptyDesc: 'Select an order from the list to view the detailed Work Order document.',
    docTitle: 'WORK ORDER', docSubtitle: 'PRODUCTION INSTRUCTION',
    lblWoNo: 'WO No:', lblSoNo: 'Related SO No:', lblIssueDate: 'Issue Date:', lblDueDate: 'Target Date:',
    lblProject: 'Project', lblCustomer: 'Customer', lblManager: 'Sales Manager',
    colNo: 'No', colItem: 'Target Item & Specification', colQty: 'Qty', colNote: 'Production Notes',
    lblInstruction: 'Special Instructions',
    statusPending: 'Pending', statusInProgress: 'In Progress', statusCompleted: 'Completed',
    alertExportSuccess: 'Work Order ledger has been successfully saved.',
    csvTitle: 'Work Order Ledger',
    csvHeaders: 'WO No,SO No,Project,Customer,Issue Date,Target Date,Manager,Status',
    csvFileName: 'WorkOrderLedger',
    footerText: 'IUES ERP - PRODUCTION & WORK ORDER MODULE'
  },
  VN: { 
    title: 'Lệnh Sản Xuất (Work Order)', desc: 'Quản lý các lệnh sản xuất được cấp cho bộ phận sản xuất và thi công dựa trên hợp đồng.',
    searchPlaceholder: 'Tìm số WO, số SO hoặc Dự án',
    btnExport: 'Tải xuống Sổ cái', btnPrint: 'In Lệnh Sản xuất',
    emptyTitle: 'Vui lòng chọn một Lệnh sản xuất', emptyDesc: 'Chọn một lệnh từ danh sách để xem chi tiết Lệnh sản xuất.',
    docTitle: 'LỆNH SẢN XUẤT', docSubtitle: 'WORK ORDER',
    lblWoNo: 'Số WO:', lblSoNo: 'Số SO liên quan:', lblIssueDate: 'Ngày cấp:', lblDueDate: 'Ngày HT mục tiêu:',
    lblProject: 'Dự án', lblCustomer: 'Khách hàng', lblManager: 'Phụ trách KD',
    colNo: 'STT', colItem: 'Hạng mục & Quy cách', colQty: 'SL', colNote: 'Ghi chú Sản xuất',
    lblInstruction: 'Chỉ thị Đặc biệt (Special Instructions)',
    statusPending: 'Chờ xử lý', statusInProgress: 'Đang tiến hành', statusCompleted: 'Hoàn thành',
    alertExportSuccess: 'Sổ cái Lệnh sản xuất đã được lưu thành công.',
    csvTitle: 'Sổ cái Lệnh Sản Xuất',
    csvHeaders: 'Số WO,Số SO,Dự án,Khách hàng,Ngày cấp,Ngày mục tiêu,Phụ trách,Trạng thái',
    csvFileName: 'SoCaiLenhSanXuat',
    footerText: 'IUES ERP - PRODUCTION & WORK ORDER MODULE'
  }
};

interface WoItem { name: string; qty: number; note: string; }
interface WorkOrderData {
  id: string;
  soNo: string;
  customer: string;
  project: string;
  issueDate: string;
  dueDate: string;
  manager: string;
  status: '작업 대기' | '생산 진행중' | '작업 완료';
  items: WoItem[];
  instructions: string;
}

const mockWorkOrders: WorkOrderData[] = [
  {
    id: 'WO-2026-0601-01', soNo: 'SO-2026-0529-01', customer: '하노이 R&D 센터', project: '신축 사옥 스마트 외벽 공사', issueDate: '2026-06-01', dueDate: '2026-07-10', manager: '박상무', status: '생산 진행중',
    items: [
      { name: '[VN] 알루미늄 커튼월 프레임 (현지 조립)', qty: 450, note: '설계 도면 V2.1 기준 절단, 타공 정밀도 ±1.0mm 엄수' },
      { name: '[VN] Low-E 복층 유리 (Hai Long Glass)', qty: 450, note: '유리 발주 완료. 입고 시 스크래치 전수 검사 요망' }
    ],
    instructions: '1. 하노이 우기(장마철) 대비 방수 실란트 코팅 공정 추가 확인 요망.\n2. 현지 조립팀과 일정 조율하여 자재 분할 출하 준비할 것.'
  },
  {
    id: 'WO-2026-0528-03', soNo: 'SO-2026-0525-03', customer: '삼성전자 (박닌)', project: '공장 증축 단열 패널 납품', issueDate: '2026-05-28', dueDate: '2026-06-15', manager: '김팀장', status: '작업 대기',
    items: [
      { name: '50mm 미네랄울 단열 백패널', qty: 1200, note: '불연성 테스트 리포트(QCVN 06 기준) 필첨' },
      { name: '설치용 AL 브라켓 및 부자재', qty: 1200, note: '개별 비닐 포장 후 방습 박스 포장' }
    ],
    instructions: '1. 삼성전자 보안 규정에 따라 납품 차량 및 인원 사전 등록 필수.\n2. 박닌 공장 야간 하역 예정이므로 포장 견고성 재확인.'
  },
  {
    id: 'WO-2026-0518-05', soNo: 'SO-2026-0515-05', customer: '한국 스마트건축', project: '강남 프라임 오피스 BIPV', issueDate: '2026-05-18', dueDate: '2026-06-25', manager: '이대표', status: '작업 완료',
    items: [
      { name: '[KR] IUES 스마트 단열 유닛 (고급형)', qty: 120, note: '최종 조립 전 단열재 밀착 상태 전수 검사' },
      { name: '[KR] BIPV 태양광 모듈 (국내 인증)', qty: 30, note: '발전 테스트 통과 제품만 프레임 결합' }
    ],
    instructions: '1. 국내 KS 인증 마크 부착 확인.\n2. BIPV 모듈 결선부 방수 캡 장착 누락 주의.'
  }
];

export default function WorkOrder({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<WorkOrderData | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  const filteredOrders = mockWorkOrders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.soNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.project.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => { setZoomLevel(100); }, [selectedOrder]);

  const handleExportLedger = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvTitle}\n\n`;
    csvContent += `${t.csvHeaders}\n`;

    filteredOrders.forEach(o => {
      const statusText = o.status === '작업 대기' ? t.statusPending : o.status === '생산 진행중' ? t.statusInProgress : t.statusCompleted;
      csvContent += `${o.id},${o.soNo},"${o.project}","${o.customer}",${o.issueDate},${o.dueDate},"${o.manager}",${statusText}\n`;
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
    // 💡 화면 내 갇힌 스크롤 제거: min-h-full 사용 및 overflow-hidden 제거
    <div className="w-full min-h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px]">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><ClipboardList size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <button onClick={handleExportLedger} className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-900 transition-colors shadow-md">
          <Download size={16}/> {t.btnExport}
        </button>
      </div>

      {/* Main Content Area (Split Layout, natural vertical expansion) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0">
        
        {/* Left Side: List View */}
        <div className={`md:w-[420px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedOrder ? 'hidden md:flex' : 'flex'}`}>
          {/* 💡 검색바 스크롤 상단 고정 (Sticky) */}
          <div className="p-5 bg-slate-50 border-b border-slate-100 sticky top-0 z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-amber-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50">
            {filteredOrders.map(o => {
              const statusColor = o.status === '작업 완료' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : o.status === '생산 진행중' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-slate-200 text-slate-700 border-slate-300';
              const statusText = o.status === '작업 완료' ? t.statusCompleted : o.status === '생산 진행중' ? t.statusInProgress : t.statusPending;
              
              return (
                <div key={o.id} onClick={() => setSelectedOrder(o)} className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedOrder?.id === o.id ? 'bg-amber-50 border-amber-300 shadow-md ring-1 ring-amber-500/20' : 'bg-white border-slate-200 hover:border-amber-300 shadow-sm'}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black tracking-widest text-amber-700 bg-amber-100/50 px-2 py-0.5 rounded">{o.id}</span>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-md border ${statusColor}`}>{statusText}</span>
                  </div>
                  <p className="text-base font-black text-slate-900 truncate mt-1">{o.project}</p>
                  <p className="text-xs font-bold text-slate-500 mt-1 flex items-center gap-1"><Building size={12}/> {o.customer}</p>
                  <p className="text-xs font-bold text-slate-400 mt-1 flex items-center gap-1"><Hash size={12}/> SO: {o.soNo}</p>
                  
                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                    <div className="text-[11px] font-bold text-slate-500 flex flex-col gap-0.5">
                      <span className="flex items-center gap-1"><Calendar size={12}/> 지시: {o.issueDate}</span>
                    </div>
                    <div className="text-[11px] font-black text-rose-600 flex items-center gap-1">
                      <Clock size={12}/> 완료: {o.dueDate}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Document Viewer (Work Order Preview) */}
        <div className={`flex-1 flex flex-col bg-slate-200 print:bg-white print:overflow-visible ${!selectedOrder ? 'hidden md:flex' : 'flex'}`}>
          {selectedOrder ? (
            <div className="flex flex-col h-full">
              
              {/* 💡 Viewer Toolbar 스크롤 상단 고정 (Sticky) */}
              <div className="bg-slate-800 px-5 py-3 flex justify-between items-center text-white shrink-0 print:hidden shadow-md sticky top-0 z-20">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <Wrench size={20} className="shrink-0 text-amber-400"/>
                  <h3 className="font-bold truncate text-sm">{selectedOrder.id} - Work Order</h3>
                </div>
                
                {/* Zoom Controls */}
                <div className="flex items-center gap-1 bg-slate-900/60 rounded-lg p-1 mx-4 shrink-0 border border-slate-700">
                  <button onClick={() => setZoomLevel(prev => Math.max(50, prev - 10))} className="p-1.5 hover:bg-slate-700 rounded transition-colors text-slate-300 hover:text-white" title="Zoom Out"><ZoomOut size={16}/></button>
                  <div className="w-14 text-center text-xs font-mono font-black tracking-tighter">{zoomLevel}%</div>
                  <button onClick={() => setZoomLevel(prev => Math.min(200, prev + 10))} className="p-1.5 hover:bg-slate-700 rounded transition-colors text-slate-300 hover:text-white" title="Zoom In"><ZoomIn size={16}/></button>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => setSelectedOrder(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                  <button onClick={() => window.print()} className="flex items-center gap-1.5 px-4 py-1.5 bg-amber-600 hover:bg-amber-500 rounded-lg text-xs font-black transition-colors shadow-sm"><Printer size={14}/> {t.btnPrint}</button>
                </div>
              </div>

              {/* A4 Document Container (자연스러운 높이 확장) */}
              <div className="w-full bg-slate-200/80 p-4 sm:p-8 flex justify-center items-start">
                <div 
                  className="bg-white shadow-2xl flex flex-col origin-top transition-transform duration-200 ease-out print:shadow-none print:m-0 print:transform-none border border-slate-300 relative"
                  style={{ 
                    width: '21cm', minHeight: '29.7cm', 
                    transform: `scale(${zoomLevel / 100})`,
                    marginBottom: zoomLevel > 100 ? `${29.7 * (zoomLevel / 100 - 1)}cm` : '0',
                    marginRight: zoomLevel > 100 ? `${21 * (zoomLevel / 100 - 1)}cm` : '0',
                    transformOrigin: 'top center'
                  }}
                >
                  <div className="p-12 h-full flex flex-col relative z-10 text-slate-900">
                    
                    {/* Header */}
                    <div className="border-b-4 border-slate-900 pb-6 mb-8 text-center relative">
                      <h1 className="text-4xl font-black tracking-[0.3em]">{t.docTitle}</h1>
                      <p className="text-sm font-bold text-slate-500 mt-2 tracking-widest uppercase">{t.docSubtitle}</p>
                      <div className="absolute right-0 top-0 border-2 border-slate-900 px-4 py-2 text-center rounded">
                        <p className="text-[10px] font-black uppercase text-slate-500 border-b border-slate-300 pb-1 mb-1">담당자 확인</p>
                        <p className="font-[cursive] text-lg text-rose-700 tracking-tighter opacity-80 -rotate-12 mt-2">{selectedOrder.manager}</p>
                      </div>
                    </div>
                    
                    {/* Info Table */}
                    <table className="w-full text-sm border-collapse mb-10">
                      <tbody>
                        <tr>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 w-32 font-black">{t.lblWoNo}</th>
                          <td className="border border-slate-400 p-2.5 font-black text-amber-700 bg-amber-50/50">{selectedOrder.id}</td>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 w-32 font-black">{t.lblSoNo}</th>
                          <td className="border border-slate-400 p-2.5 font-bold">{selectedOrder.soNo}</td>
                        </tr>
                        <tr>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 font-black">{t.lblProject}</th>
                          <td colSpan={3} className="border border-slate-400 p-2.5 font-black text-slate-900">{selectedOrder.project}</td>
                        </tr>
                        <tr>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 font-black">{t.lblCustomer}</th>
                          <td className="border border-slate-400 p-2.5 font-bold">{selectedOrder.customer}</td>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 font-black">{t.lblManager}</th>
                          <td className="border border-slate-400 p-2.5 font-bold">{selectedOrder.manager}</td>
                        </tr>
                        <tr>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 font-black">{t.lblIssueDate}</th>
                          <td className="border border-slate-400 p-2.5 font-bold">{selectedOrder.issueDate}</td>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 font-black">{t.lblDueDate}</th>
                          <td className="border border-slate-400 p-2.5 font-black text-rose-600">{selectedOrder.dueDate}</td>
                        </tr>
                      </tbody>
                    </table>

                    {/* Items Section */}
                    <h3 className="font-black text-sm mb-3 flex items-center gap-1.5 border-l-4 border-slate-800 pl-2">
                      <Wrench size={16}/> 작업 대상 품목
                    </h3>
                    <table className="w-full text-left text-[13px] border-collapse mb-10">
                      <thead className="bg-slate-800 text-white">
                        <tr>
                          <th className="p-3 font-bold text-center w-12 border border-slate-700">{t.colNo}</th>
                          <th className="p-3 font-bold border border-slate-700">{t.colItem}</th>
                          <th className="p-3 text-center font-bold w-20 border border-slate-700">{t.colQty}</th>
                          <th className="p-3 font-bold border border-slate-700">{t.colNote}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 border-b-2 border-slate-800">
                        {selectedOrder.items.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50">
                            <td className="p-3 text-center text-slate-500 font-bold border border-slate-300">{idx + 1}</td>
                            <td className="p-3 font-black text-slate-800 border border-slate-300">{item.name}</td>
                            <td className="p-3 text-center font-black text-slate-900 border border-slate-300 bg-slate-50">{item.qty}</td>
                            <td className="p-3 font-bold text-slate-600 border border-slate-300 whitespace-pre-wrap">{item.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {/* Special Instructions */}
                    <div className="mb-10">
                      <h3 className="font-black text-sm mb-3 flex items-center gap-1.5 border-l-4 border-rose-600 pl-2 text-rose-700">
                        <AlertCircle size={16}/> {t.lblInstruction}
                      </h3>
                      <div className="bg-rose-50/50 border border-rose-200 p-5 rounded font-bold text-sm text-slate-800 whitespace-pre-wrap leading-loose">
                        {selectedOrder.instructions}
                      </div>
                    </div>

                    {/* Approval Box */}
                    <div className="mt-12 flex justify-end">
                      <table className="border-collapse text-center text-xs w-64">
                        <tbody>
                          <tr>
                            <th className="border border-slate-400 bg-slate-100 p-2 w-1/3">작 성</th>
                            <th className="border border-slate-400 bg-slate-100 p-2 w-1/3">검 토</th>
                            <th className="border border-slate-400 bg-slate-100 p-2 w-1/3">승 인</th>
                          </tr>
                          <tr className="h-20">
                            <td className="border border-slate-400 relative">
                              <span className="absolute bottom-2 right-2 text-slate-300 font-[cursive] text-2xl -rotate-12">Sign</span>
                            </td>
                            <td className="border border-slate-400"></td>
                            <td className="border border-slate-400"></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Footer */}
                    <div className="mt-auto pt-10 text-center">
                      <div className="border-t border-slate-300 pt-4">
                        <p className="text-[10px] font-black text-slate-400 tracking-[0.2em]">{t.footerText}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50">
              <ClipboardList size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}