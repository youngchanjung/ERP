import { useState, useEffect } from 'react';
import { 
  Truck, Search, Download, Printer, ZoomIn, ZoomOut, 
  X, Building, Calendar, Hash, CheckCircle, Clock, 
  MapPin, PackageOpen, Send, ShieldAlert
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '제품 출하 지시 관제', desc: '생산이 완료된 제품의 출하 일정을 관리하고 물류팀에 출하 지시서를 발행합니다.',
    searchPlaceholder: '출하 번호, 수주 번호 또는 고객사 검색',
    btnExport: '출하 대장 다운로드', btnPrint: '출하 지시서 인쇄', btnIssue: '출하 지시 발행 (물류팀 전송)',
    emptyTitle: '좌측에서 출하 대상을 선택해주세요', emptyDesc: '목록을 선택하면 배차 정보가 포함된 상세 출하 지시서를 확인하고 발행할 수 있습니다.',
    docTitle: '출 하 지 시 서', docSubtitle: 'SHIPPING INSTRUCTION',
    lblShipNo: '출하 번호:', lblSoNo: '수주 번호:', lblIssueDate: '지시 일자:', lblShipDate: '출하 예정일:',
    lblCustomer: '수령인 (고객사)', lblDestination: '도착지 (하차 현장)', lblLogistics: '운송 정보',
    colNo: 'No', colItem: '출하 대상 품목 및 규격', colQty: '출하 수량', colWeight: '총 중량(kg)', colNote: '포장/상차 주의사항',
    lblInstruction: '물류/운송 특별 지시 사항',
    statusPending: '출하 대기', statusIssued: '배차/지시 완료', statusShipped: '출하 완료',
    alertExportSuccess: '출하 지시 대장 엑셀 파일이 성공적으로 저장되었습니다.',
    alertIssueSuccess: '물류팀으로 출하 지시서가 성공적으로 발행되었습니다!',
    csvTitle: '제품 출하 지시 대장',
    csvHeaders: '출하번호,수주번호,고객사,도착지,출하예정일,운송사,차량번호,상태',
    csvFileName: '출하지시대장',
    footerText: 'IUES ERP - LOGISTICS & SHIPPING MODULE'
  },
  EN: { 
    title: 'Sales Shipping Control', desc: 'Manage shipping schedules for finished products and issue shipping instructions to the logistics team.',
    searchPlaceholder: 'Search Shipping No, SO No, or Customer',
    btnExport: 'Download Ledger', btnPrint: 'Print Instruction', btnIssue: 'Issue Shipping Instruction',
    emptyTitle: 'Please select a shipping order', emptyDesc: 'Select an item from the list to view and issue the detailed Shipping Instruction.',
    docTitle: 'SHIPPING INSTRUCTION', docSubtitle: 'DELIVERY ORDER',
    lblShipNo: 'Shipping No:', lblSoNo: 'SO No:', lblIssueDate: 'Issue Date:', lblShipDate: 'Shipping Date:',
    lblCustomer: 'Consignee (Customer)', lblDestination: 'Destination (Site)', lblLogistics: 'Logistics Info',
    colNo: 'No', colItem: 'Target Item & Specification', colQty: 'Qty', colWeight: 'Weight(kg)', colNote: 'Packing/Loading Notes',
    lblInstruction: 'Special Transport Instructions',
    statusPending: 'Pending', statusIssued: 'Instruction Issued', statusShipped: 'Shipped',
    alertExportSuccess: 'Shipping ledger has been successfully saved.',
    alertIssueSuccess: 'Shipping instruction has been successfully issued to the logistics team!',
    csvTitle: 'Shipping Instruction Ledger',
    csvHeaders: 'Shipping No,SO No,Customer,Destination,Shipping Date,Logistics Co,Vehicle No,Status',
    csvFileName: 'ShippingLedger',
    footerText: 'IUES ERP - LOGISTICS & SHIPPING MODULE'
  },
  VN: { 
    title: 'Quản lý Giao hàng (Sales Shipping)', desc: 'Quản lý lịch giao hàng cho các sản phẩm đã hoàn thiện và cấp lệnh giao hàng cho đội hậu cần.',
    searchPlaceholder: 'Tìm số Giao hàng, số SO hoặc Khách hàng',
    btnExport: 'Tải xuống Sổ cái', btnPrint: 'In Lệnh Giao hàng', btnIssue: 'Cấp Lệnh Giao hàng',
    emptyTitle: 'Vui lòng chọn một đơn giao hàng', emptyDesc: 'Chọn một mục từ danh sách để xem và cấp Lệnh Giao hàng chi tiết.',
    docTitle: 'LỆNH GIAO HÀNG', docSubtitle: 'SHIPPING INSTRUCTION',
    lblShipNo: 'Số Giao hàng:', lblSoNo: 'Số SO:', lblIssueDate: 'Ngày cấp:', lblShipDate: 'Ngày giao Hàng:',
    lblCustomer: 'Người nhận (Khách hàng)', lblDestination: 'Nơi đến (Công trường)', lblLogistics: 'Thông tin Vận tải',
    colNo: 'STT', colItem: 'Hạng mục & Quy cách', colQty: 'SL', colWeight: 'Trọng lượng(kg)', colNote: 'Ghi chú Đóng gói/Xếp hàng',
    lblInstruction: 'Chỉ thị Vận chuyển Đặc biệt',
    statusPending: 'Chờ xử lý', statusIssued: 'Đã cấp Lệnh', statusShipped: 'Đã Giao hàng',
    alertExportSuccess: 'Sổ cái Giao hàng đã được lưu thành công.',
    alertIssueSuccess: 'Lệnh giao hàng đã được cấp thành công cho đội hậu cần!',
    csvTitle: 'Sổ cái Lệnh Giao Hàng',
    csvHeaders: 'Số Giao hàng,Số SO,Khách hàng,Nơi đến,Ngày giao,Công ty Vận tải,Số Xe,Trạng thái',
    csvFileName: 'SoCaiGiaoHang',
    footerText: 'IUES ERP - LOGISTICS & SHIPPING MODULE'
  }
};

interface ShipItem { name: string; qty: number; weight: number; note: string; }
interface ShippingData {
  id: string;
  soNo: string;
  customer: string;
  destination: string;
  picName: string;
  picPhone: string;
  issueDate: string;
  shipDate: string;
  logisticsCo: string;
  vehicleNo: string;
  driverInfo: string;
  status: '출하 대기' | '배차/지시 완료' | '출하 완료';
  items: ShipItem[];
  instructions: string;
}

const mockShippings: ShippingData[] = [
  {
    id: 'SH-2026-0615-01', soNo: 'SO-2026-0529-01', customer: '하노이 R&D 센터', destination: '하노이 R&D 센터 신축 공사 현장 1게이트', picName: 'Nguyen Van A', picPhone: '090-1234-5678', issueDate: '2026-06-15', shipDate: '2026-06-17', logisticsCo: 'Vina Logistics', vehicleNo: '29C-123.45 (11톤 트럭)', driverInfo: 'Tran Van B / 098-765-4321', status: '출하 대기',
    items: [
      { name: '[VN] 알루미늄 커튼월 프레임 (현지 조립)', qty: 450, weight: 5625, note: '목재 파렛트 결속 및 래핑 포장 (상단 적재 금지)' },
      { name: '[VN] Low-E 복층 유리 (Hai Long Glass)', qty: 450, weight: 11250, note: '유리 전용 A자대 적재 및 충격 방지 패드 부착' }
    ],
    instructions: '1. 하노이 시내 주간 화물차 진입 통제로 인해 반드시 야간(22:00 이후) 진입할 것.\n2. 유리 자재 파손 주의: 하차 시 지게차 및 호이스트 필수 대기 요망.'
  },
  {
    id: 'SH-2026-0610-02', soNo: 'SO-2026-0525-03', customer: '삼성전자 (박닌)', destination: '박닌 삼성전자 공장 3단지 B구역', picName: '이현우 과장', picPhone: '093-333-4444', issueDate: '2026-06-10', shipDate: '2026-06-12', logisticsCo: '해동물류 (베트남법인)', vehicleNo: '99C-987.65 (5톤 트럭)', driverInfo: 'Le Van C / 091-222-3333', status: '배차/지시 완료',
    items: [
      { name: '50mm 미네랄울 단열 백패널', qty: 1200, weight: 10200, note: '우천 대비 방수 갑바(천막) 철저' },
      { name: '설치용 AL 브라켓 및 부자재', qty: 50, weight: 500, note: '단열재 상단 빈 공간에 분산 적재' }
    ],
    instructions: '1. 삼성전자 보안 규정에 따라 출입 전 운전기사 여권 및 차량 등록증 지참 필수.\n2. 우천 예보가 있으므로 상하차 시 방수에 각별히 유의할 것.'
  },
  {
    id: 'SH-2026-0530-05', soNo: 'SO-2026-0515-05', customer: '한국 스마트건축', destination: '서울 강남구 테헤란로 123 (프라임 오피스 현장)', picName: '김건축 소장', picPhone: '010-1234-5678', issueDate: '2026-05-30', shipDate: '2026-06-01', logisticsCo: '대한통운', vehicleNo: '서울 88가 1234 (5톤 축차)', driverInfo: '박기사 / 010-9999-8888', status: '출하 완료',
    items: [
      { name: '[KR] IUES 스마트 단열 유닛 (고급형)', qty: 120, weight: 5400, note: '완충재 삽입 후 개별 박스 포장' },
      { name: '[KR] BIPV 태양광 모듈 (국내 인증)', qty: 30, weight: 540, note: '충격 주의 (취급주의 스티커 부착)' }
    ],
    instructions: '1. 도심지 현장으로 하차 공간이 협소하므로 도착 1시간 전 현장 소장에게 유선 연락 필수.'
  }
];

export default function SalesShipping({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [shippingList, setShippingList] = useState<ShippingData[]>(mockShippings);
  const [selectedOrder, setSelectedOrder] = useState<ShippingData | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  const filteredOrders = shippingList.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.soNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => { setZoomLevel(100); }, [selectedOrder]);

  const calcTotalQty = (items: ShipItem[]) => items.reduce((sum, item) => sum + item.qty, 0);
  const calcTotalWeight = (items: ShipItem[]) => items.reduce((sum, item) => sum + item.weight, 0);

  // 💡 출하 지시 발행 로직
  const handleIssueShipping = () => {
    if (!selectedOrder) return;
    if (confirm(`[${selectedOrder.id}] 건에 대해 물류팀으로 출하 지시서를 발행하시겠습니까?`)) {
      // 리스트 상태 업데이트 (출하 대기 -> 배차/지시 완료)
      const updatedList = shippingList.map(item => 
        item.id === selectedOrder.id ? { ...item, status: '배차/지시 완료' as const } : item
      );
      setShippingList(updatedList);
      setSelectedOrder({ ...selectedOrder, status: '배차/지시 완료' });
      alert(t.alertIssueSuccess);
    }
  };

  const handleExportLedger = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvTitle}\n\n`;
    csvContent += `${t.csvHeaders}\n`;

    filteredOrders.forEach(o => {
      const statusText = o.status === '출하 대기' ? t.statusPending : o.status === '배차/지시 완료' ? t.statusIssued : t.statusShipped;
      csvContent += `${o.id},${o.soNo},"${o.customer}","${o.destination}",${o.shipDate},"${o.logisticsCo}","${o.vehicleNo}",${statusText}\n`;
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
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><Truck size={24}/></div>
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
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-violet-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50">
            {filteredOrders.map(o => {
              const statusColor = o.status === '출하 완료' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : o.status === '배차/지시 완료' ? 'bg-blue-100 text-blue-700 border-blue-200' : 'bg-slate-200 text-slate-700 border-slate-300';
              const statusText = o.status === '출하 완료' ? t.statusShipped : o.status === '배차/지시 완료' ? t.statusIssued : t.statusPending;
              
              return (
                <div key={o.id} onClick={() => setSelectedOrder(o)} className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedOrder?.id === o.id ? 'bg-violet-50 border-violet-300 shadow-md ring-1 ring-violet-500/20' : 'bg-white border-slate-200 hover:border-violet-300 shadow-sm'}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black tracking-widest text-violet-700 bg-violet-100/50 px-2 py-0.5 rounded">{o.id}</span>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-md border ${statusColor}`}>{statusText}</span>
                  </div>
                  <p className="text-base font-black text-slate-900 truncate mt-1">{o.customer}</p>
                  <p className="text-xs font-bold text-slate-500 mt-1 flex items-center gap-1 truncate"><MapPin size={12}/> {o.destination}</p>
                  <p className="text-xs font-bold text-slate-400 mt-1 flex items-center gap-1"><Hash size={12}/> SO: {o.soNo}</p>
                  
                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                    <div className="text-[11px] font-bold text-slate-500 flex flex-col gap-0.5">
                      <span className="flex items-center gap-1"><Calendar size={12}/> 등록: {o.issueDate}</span>
                    </div>
                    <div className="text-[11px] font-black text-violet-700 flex items-center gap-1 bg-violet-100/50 px-2 py-1 rounded">
                      <Truck size={12}/> 출하: {o.shipDate}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Document Viewer (Shipping Instruction) */}
        <div className={`flex-1 flex flex-col bg-slate-200 print:bg-white print:overflow-visible ${!selectedOrder ? 'hidden md:flex' : 'flex'}`}>
          {selectedOrder ? (
            <div className="flex flex-col h-full">
              
              {/* 💡 Viewer Toolbar 스크롤 상단 고정 (Sticky) */}
              <div className="bg-slate-800 px-5 py-3 flex justify-between items-center text-white shrink-0 print:hidden shadow-md sticky top-0 z-20">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <PackageOpen size={20} className="shrink-0 text-violet-400"/>
                  <h3 className="font-bold truncate text-sm">{selectedOrder.id} - Shipping Instruction</h3>
                </div>
                
                {/* Zoom Controls */}
                <div className="flex items-center gap-1 bg-slate-900/60 rounded-lg p-1 mx-4 shrink-0 border border-slate-700">
                  <button onClick={() => setZoomLevel(prev => Math.max(50, prev - 10))} className="p-1.5 hover:bg-slate-700 rounded transition-colors text-slate-300 hover:text-white" title="Zoom Out"><ZoomOut size={16}/></button>
                  <div className="w-14 text-center text-xs font-mono font-black tracking-tighter">{zoomLevel}%</div>
                  <button onClick={() => setZoomLevel(prev => Math.min(200, prev + 10))} className="p-1.5 hover:bg-slate-700 rounded transition-colors text-slate-300 hover:text-white" title="Zoom In"><ZoomIn size={16}/></button>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => setSelectedOrder(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                  <button onClick={() => window.print()} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm"><Printer size={14}/> {t.btnPrint}</button>
                  
                  {/* 🚀 출하 지시 발행 버튼 (대기 상태일 때만 표시) */}
                  {selectedOrder.status === '출하 대기' && (
                    <button onClick={handleIssueShipping} className="flex items-center gap-1.5 px-4 py-1.5 bg-violet-600 hover:bg-violet-500 rounded-lg text-xs font-black transition-colors shadow-sm animate-pulse">
                      <Send size={14}/> {t.btnIssue}
                    </button>
                  )}
                </div>
              </div>

              {/* A4 Document Container */}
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
                      
                      {selectedOrder.status !== '출하 대기' && (
                        <div className="absolute right-0 top-0 border-4 border-blue-600 px-4 py-2 text-center rounded opacity-80 rotate-12">
                          <p className="font-black text-2xl text-blue-600 tracking-widest">ISSUED</p>
                        </div>
                      )}
                    </div>
                    
                    {/* Info Table */}
                    <table className="w-full text-sm border-collapse mb-8">
                      <tbody>
                        <tr>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 w-32 font-black">{t.lblShipNo}</th>
                          <td className="border border-slate-400 p-2.5 font-black text-violet-700 bg-violet-50/50">{selectedOrder.id}</td>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 w-32 font-black">{t.lblSoNo}</th>
                          <td className="border border-slate-400 p-2.5 font-bold">{selectedOrder.soNo}</td>
                        </tr>
                        <tr>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 font-black">{t.lblCustomer}</th>
                          <td colSpan={3} className="border border-slate-400 p-2.5 font-black text-slate-900">
                            {selectedOrder.customer} <span className="font-bold text-slate-500 ml-2">(담당자: {selectedOrder.picName} / {selectedOrder.picPhone})</span>
                          </td>
                        </tr>
                        <tr>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 font-black">{t.lblDestination}</th>
                          <td colSpan={3} className="border border-slate-400 p-2.5 font-bold text-blue-800">{selectedOrder.destination}</td>
                        </tr>
                        <tr>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 font-black">{t.lblIssueDate}</th>
                          <td className="border border-slate-400 p-2.5 font-bold">{selectedOrder.issueDate}</td>
                          <th className="border border-slate-400 bg-slate-100 p-2.5 font-black">{t.lblShipDate}</th>
                          <td className="border border-slate-400 p-2.5 font-black text-rose-600">{selectedOrder.shipDate}</td>
                        </tr>
                      </tbody>
                    </table>

                    {/* Logistics Info */}
                    <div className="mb-8 border border-slate-300 rounded p-4 bg-slate-50">
                      <h3 className="font-black text-sm mb-3 flex items-center gap-1.5 text-slate-800 border-b border-slate-200 pb-2">
                        <Truck size={16}/> {t.lblLogistics}
                      </h3>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <p><span className="font-bold text-slate-500 mr-2">운송사:</span> <span className="font-black">{selectedOrder.logisticsCo}</span></p>
                        <p><span className="font-bold text-slate-500 mr-2">차량 번호:</span> <span className="font-black">{selectedOrder.vehicleNo}</span></p>
                        <p><span className="font-bold text-slate-500 mr-2">기사 연락처:</span> <span className="font-black">{selectedOrder.driverInfo}</span></p>
                      </div>
                    </div>

                    {/* Items Section */}
                    <h3 className="font-black text-sm mb-3 flex items-center gap-1.5 border-l-4 border-slate-800 pl-2">
                      <PackageOpen size={16}/> 출하 대상 품목 (Packing List)
                    </h3>
                    <table className="w-full text-left text-[13px] border-collapse mb-10">
                      <thead className="bg-slate-800 text-white">
                        <tr>
                          <th className="p-3 font-bold text-center w-12 border border-slate-700">{t.colNo}</th>
                          <th className="p-3 font-bold border border-slate-700">{t.colItem}</th>
                          <th className="p-3 text-center font-bold w-20 border border-slate-700">{t.colQty}</th>
                          <th className="p-3 text-right font-bold w-28 border border-slate-700">{t.colWeight}</th>
                          <th className="p-3 font-bold border border-slate-700">{t.colNote}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 border-b-2 border-slate-800">
                        {selectedOrder.items.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50">
                            <td className="p-3 text-center text-slate-500 font-bold border border-slate-300">{idx + 1}</td>
                            <td className="p-3 font-black text-slate-800 border border-slate-300">{item.name}</td>
                            <td className="p-3 text-center font-black text-slate-900 border border-slate-300 bg-slate-50">{item.qty}</td>
                            <td className="p-3 text-right font-black text-slate-600 border border-slate-300">{item.weight.toLocaleString()}</td>
                            <td className="p-3 font-bold text-slate-600 border border-slate-300 whitespace-pre-wrap">{item.note}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-slate-100">
                        <tr>
                          <th colSpan={2} className="p-3 text-right font-black border border-slate-300">TOTAL:</th>
                          <td className="p-3 text-center font-black text-violet-700 border border-slate-300">{calcTotalQty(selectedOrder.items).toLocaleString()}</td>
                          <td className="p-3 text-right font-black text-violet-700 border border-slate-300">{calcTotalWeight(selectedOrder.items).toLocaleString()} kg</td>
                          <td className="border border-slate-300"></td>
                        </tr>
                      </tfoot>
                    </table>

                    {/* Special Instructions */}
                    <div className="mb-10">
                      <h3 className="font-black text-sm mb-3 flex items-center gap-1.5 border-l-4 border-rose-600 pl-2 text-rose-700">
                        <ShieldAlert size={16}/> {t.lblInstruction}
                      </h3>
                      <div className="bg-rose-50/50 border border-rose-200 p-5 rounded font-bold text-sm text-slate-800 whitespace-pre-wrap leading-loose">
                        {selectedOrder.instructions}
                      </div>
                    </div>

                    {/* Approval Box for Logistics & Receiver */}
                    <div className="mt-12 flex justify-end">
                      <table className="border-collapse text-center text-xs w-96">
                        <tbody>
                          <tr>
                            <th className="border border-slate-400 bg-slate-100 p-2 w-1/3">영업(출하) 담당</th>
                            <th className="border border-slate-400 bg-slate-100 p-2 w-1/3">운송 기사 (인수)</th>
                            <th className="border border-slate-400 bg-slate-100 p-2 w-1/3">고객사 (수령)</th>
                          </tr>
                          <tr className="h-24">
                            <td className="border border-slate-400 relative">
                              {selectedOrder.status !== '출하 대기' && (
                                <span className="absolute inset-0 flex items-center justify-center text-rose-500 font-black text-xl border-[3px] border-rose-500 rounded-full w-14 h-14 mx-auto my-auto -rotate-12 opacity-80">결재</span>
                              )}
                            </td>
                            <td className="border border-slate-400 relative">
                              <span className="absolute bottom-2 right-2 text-slate-300 font-[cursive] text-2xl -rotate-12">Sign</span>
                            </td>
                            <td className="border border-slate-400 relative">
                              <span className="absolute bottom-2 right-2 text-slate-300 font-[cursive] text-2xl -rotate-12">Sign</span>
                            </td>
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
              <Truck size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}