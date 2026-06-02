import React, { useState, useMemo } from 'react';
import { 
  Package, Search, Download, RefreshCw, 
  MapPin, CheckCircle, AlertTriangle, 
  Truck, Send, Layers, DollarSign, Filter,
  Archive, ShieldCheck
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '완제품 재고 및 출하 관리 (FG)', desc: '생산이 완료된 완제품(Finished Goods)의 재고 현황과 출하 가능 물량을 실시간으로 관리합니다.',
    searchPlaceholder: '품목명, 코드 또는 로케이션 검색',
    btnExport: '재고 대장 다운로드', btnRefresh: '실시간 동기화', btnShip: '출하 지시',
    
    sumTotalItems: '총 관리 완제품', sumTotalValue: '총 완제품 재고 금액', 
    sumAvailable: '출하 가능 (가용 재고)', sumLowStock: '안전재고 미달',
    
    colItem: '완제품 정보', colLocation: '적재 로케이션 (창고/구역)', 
    colStockInfo: '재고 수량 (총/할당/가용)', colValue: '재고 금액 (원가 기준)', colStatus: '상태', colAction: '출하 관리',
    
    statusNormal: '적정 재고', statusLow: '재고 부족', statusOut: '품절', filterAll: '전체 상태',
    
    lblTotal: '총 재고', lblAllocated: '출하 할당', lblAvailable: '가용 재고',
    
    alertShip: '해당 완제품의 출하(배송) 지시 화면으로 이동합니다.',
    alertNoData: '다운로드할 데이터가 없습니다.',
    emptySearch: '조회된 완제품 재고 내역이 없습니다.',
    csvHeaders: '품목코드,품목명,규격,창고,구역,총재고,할당수량,가용수량,단가,총재고금액,상태'
  },
  EN: { 
    title: 'Finished Goods Inventory (FG)', desc: 'Manage real-time inventory of finished goods and track available quantities for shipment.',
    searchPlaceholder: 'Search item, code, or location',
    btnExport: 'Export Inventory', btnRefresh: 'Live Sync', btnShip: 'Dispatch',
    
    sumTotalItems: 'Total FG Items', sumTotalValue: 'Total FG Value', 
    sumAvailable: 'Ready to Ship (Available)', sumLowStock: 'Below Safety Stock',
    
    colItem: 'FG Information', colLocation: 'Location (WH/Zone)', 
    colStockInfo: 'Stock (Total/Allocated/Avail)', colValue: 'Inventory Value', colStatus: 'Status', colAction: 'Shipment',
    
    statusNormal: 'Normal', statusLow: 'Low Stock', statusOut: 'Out of Stock', filterAll: 'All Status',
    
    lblTotal: 'Total', lblAllocated: 'Allocated', lblAvailable: 'Available',
    
    alertShip: 'Opening the shipment dispatch screen for this item.',
    alertNoData: 'No data to download.',
    emptySearch: 'No finished goods inventory records found.',
    csvHeaders: 'ItemCode,ItemName,Spec,Warehouse,Zone,TotalStock,AllocatedQty,AvailableQty,UnitCost,TotalValue,Status'
  },
  VN: { 
    title: 'Quản lý Tồn kho Thành phẩm (FG)', desc: 'Quản lý tồn kho thành phẩm theo thời gian thực và theo dõi số lượng sẵn sàng giao hàng.',
    searchPlaceholder: 'Tìm mặt hàng, mã hoặc vị trí',
    btnExport: 'Xuất Tồn kho', btnRefresh: 'Đồng bộ Trực tiếp', btnShip: 'Chỉ thị Giao',
    
    sumTotalItems: 'Tổng số Thành phẩm', sumTotalValue: 'Tổng Giá trị FG', 
    sumAvailable: 'Sẵn sàng Giao (Khả dụng)', sumLowStock: 'Dưới mức an toàn',
    
    colItem: 'Thông tin Thành phẩm', colLocation: 'Vị trí (Kho/Khu)', 
    colStockInfo: 'Tồn kho (Tổng/Đã cấp/Khả dụng)', colValue: 'Giá trị Tồn kho', colStatus: 'Trạng thái', colAction: 'Giao hàng',
    
    statusNormal: 'Bình thường', statusLow: 'Sắp hết', statusOut: 'Hết hàng', filterAll: 'Tất cả Trạng thái',
    
    lblTotal: 'Tổng', lblAllocated: 'Đã cấp', lblAvailable: 'Khả dụng',
    
    alertShip: 'Mở màn hình chỉ thị giao hàng cho mặt hàng này.',
    alertNoData: 'Không có dữ liệu để tải xuống.',
    emptySearch: 'Không tìm thấy hồ sơ tồn kho thành phẩm nào.',
    csvHeaders: 'MaMatHang,TenMatHang,QuyCach,Kho,KhuVuc,TongTon,DaCap,KhaDung,DonGia,TongGiaTri,TrangThai'
  }
};

type FgStatus = 'NORMAL' | 'LOW_STOCK' | 'OUT_OF_STOCK';
type FilterStatus = 'All' | 'NORMAL' | 'LOW_STOCK' | 'OUT_OF_STOCK';

interface FinishedGood {
  id: string;
  itemCode: string;
  itemName: string;
  spec: string;
  warehouse: string;
  zone: string;
  totalStock: number;
  allocatedQty: number; // 이미 수주가 잡혀서 출하 대기 중인 수량
  safetyStock: number;
  unitCost: number;
}

const mockFgData: FinishedGood[] = [
  { id: 'FG-001', itemCode: 'PRD-SMART-CTRL-01', itemName: '스마트 홈 제어 컨트롤러', spec: 'V2.0 (Wi-Fi/Zigbee)', warehouse: '제3창고 (완제품)', zone: 'A구역', totalStock: 1500, allocatedQty: 300, safetyStock: 500, unitCost: 125000 },
  { id: 'FG-002', itemCode: 'PRD-SENS-IND-04', itemName: '산업용 온습도 센서 모듈', spec: 'RS485 Type-C', warehouse: '제3창고 (완제품)', zone: 'B구역', totalStock: 450, allocatedQty: 400, safetyStock: 200, unitCost: 45000 },
  { id: 'FG-003', itemCode: 'PRD-LED-PNL-24', itemName: '고휘도 LED 패널', spec: '600x600 50W', warehouse: '제4창고 (물류센터)', zone: 'A구역', totalStock: 2500, allocatedQty: 1000, safetyStock: 800, unitCost: 32000 },
  { id: 'FG-004', itemCode: 'PRD-MTR-DRV-02', itemName: '서보 모터 드라이버', spec: '2Kw 3Phase', warehouse: '제4창고 (물류센터)', zone: 'C구역', totalStock: 80, allocatedQty: 0, safetyStock: 150, unitCost: 210000 },
  { id: 'FG-005', itemCode: 'PRD-PWR-SUP-12V', itemName: '산업용 파워서플라이', spec: '12V 100A SMPS', warehouse: '제3창고 (완제품)', zone: 'D구역', totalStock: 0, allocatedQty: 0, safetyStock: 50, unitCost: 85000 },
];

export default function FgInventoryManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('All');
  const [fgList] = useState<FinishedGood[]>(mockFgData);
  const [isSyncing, setIsSyncing] = useState(false);

  // 데이터 가공 및 필터링
  const processedData = useMemo(() => {
    return fgList.map(item => {
      const availableQty = item.totalStock - item.allocatedQty;
      let status: FgStatus = 'NORMAL';
      if (item.totalStock === 0) status = 'OUT_OF_STOCK';
      else if (availableQty < item.safetyStock) status = 'LOW_STOCK';
      
      return { ...item, availableQty, status };
    }).filter(item => {
      const matchSearch = item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.warehouse.toLowerCase().includes(searchTerm.toLowerCase());
      const matchFilter = filterStatus === 'All' || item.status === filterStatus;
      return matchSearch && matchFilter;
    });
  }, [searchTerm, filterStatus, fgList]);

  // 통계 산출
  const stats = useMemo(() => {
    let totalValue = 0;
    let totalAvailable = 0;
    let lowStockCount = 0;

    processedData.forEach(item => {
      totalValue += (item.totalStock * item.unitCost);
      totalAvailable += item.availableQty;
      if (item.status === 'LOW_STOCK' || item.status === 'OUT_OF_STOCK') lowStockCount++;
    });

    return { totalItems: processedData.length, totalValue, totalAvailable, lowStockCount };
  }, [processedData]);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 800);
  };

  const handleShipment = (code: string) => {
    alert(`[${code}] ${t.alertShip}`);
  };

  // 탐색기를 이용한 CSV 다운로드
  const handleExport = async () => {
    if (processedData.length === 0) return alert(t.alertNoData);

    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvHeaders}\n`;

    processedData.forEach(item => {
      const totalValue = item.totalStock * item.unitCost;
      csvContent += `"${item.itemCode}","${item.itemName}","${item.spec}","${item.warehouse}","${item.zone}",${item.totalStock},${item.allocatedQty},${item.availableQty},${item.unitCost},${totalValue},"${item.status}"\n`;
    });

    const exportFileName = `FG_Inventory_${new Date().toISOString().split('T')[0]}.csv`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: exportFileName,
          types: [{ description: 'Excel (CSV)', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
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

  const formatMoney = (val: number) => {
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Package size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleSync} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <RefreshCw size={16} className={isSyncing ? "animate-spin text-indigo-500" : ""}/> {t.btnRefresh}
          </button>
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Download size={16}/> {t.btnExport}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-indigo-300 group">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Layers size={14} className="text-indigo-400"/> {t.sumTotalItems}</p>
          <p className="text-3xl font-black text-slate-800 group-hover:text-indigo-700 transition-colors">{stats.totalItems} <span className="text-base font-bold text-slate-500">품목</span></p>
        </div>
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-200 shadow-sm flex flex-col justify-center transition-all">
          <p className="text-xs font-black text-indigo-600 flex items-center gap-1.5 mb-2"><DollarSign size={14}/> {t.sumTotalValue}</p>
          <p className="text-2xl font-black text-indigo-700 truncate">{formatMoney(stats.totalValue)}</p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 shadow-sm flex flex-col justify-center relative overflow-hidden transition-all">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-emerald-600 flex items-center gap-1.5 mb-2 relative z-10"><CheckCircle size={14}/> {t.sumAvailable}</p>
          <p className="text-3xl font-black text-emerald-700 relative z-10">{stats.totalAvailable.toLocaleString()} <span className="text-base font-bold text-emerald-500">EA</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden transition-all">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><AlertTriangle size={14}/> {t.sumLowStock}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{stats.lowStockCount} <span className="text-base font-bold text-rose-500">건</span></p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Toolbar (Sticky) */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-10">
          <div className="relative w-full sm:w-96">
            <input 
              type="text" 
              value={searchTerm} 
              onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          
          <div className="relative">
            <select 
              value={filterStatus} 
              onChange={e => setFilterStatus(e.target.value as FilterStatus)}
              className="appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="All">{t.filterAll}</option>
              <option disabled>──────────</option>
              <option value="NORMAL">{t.statusNormal}</option>
              <option value="LOW_STOCK">{t.statusLow}</option>
              <option value="OUT_OF_STOCK">{t.statusOut}</option>
            </select>
            <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6">{t.colItem}</th>
                <th className="p-4">{t.colLocation}</th>
                <th className="p-4 text-center">{t.colStockInfo}</th>
                <th className="p-4 text-right">{t.colValue}</th>
                <th className="p-4 text-center">{t.colStatus}</th>
                <th className="p-4 text-center pr-6">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const totalCost = item.totalStock * item.unitCost;
                
                let statusBg = ''; let statusText = ''; let statusBorder = ''; let Icon = ShieldCheck; let label = '';
                if (item.status === 'NORMAL') { statusBg = 'bg-emerald-50'; statusText = 'text-emerald-700'; statusBorder = 'border-emerald-200'; Icon = CheckCircle; label = t.statusNormal; }
                else if (item.status === 'LOW_STOCK') { statusBg = 'bg-amber-100'; statusText = 'text-amber-700'; statusBorder = 'border-amber-300'; Icon = AlertTriangle; label = t.statusLow; }
                else if (item.status === 'OUT_OF_STOCK') { statusBg = 'bg-rose-100'; statusText = 'text-rose-700'; statusBorder = 'border-rose-300'; Icon = AlertTriangle; label = t.statusOut; }

                return (
                  <tr key={item.id} className={`transition-colors hover:bg-slate-50 ${item.status === 'OUT_OF_STOCK' ? 'bg-rose-50/20' : ''}`}>
                    
                    {/* 품목 정보 */}
                    <td className="p-4 pl-6">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-slate-100 text-slate-400 rounded-lg shrink-0 mt-0.5"><Archive size={16}/></div>
                        <div>
                          <p className="text-[10px] font-black text-indigo-500 tracking-widest mb-0.5">{item.itemCode}</p>
                          <p className="font-black text-slate-900">{item.itemName}</p>
                          <p className="text-xs font-bold text-slate-500 mt-0.5">{item.spec}</p>
                        </div>
                      </div>
                    </td>
                    
                    {/* 위치 */}
                    <td className="p-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-black text-slate-700">
                          <MapPin size={14} className="text-indigo-500"/>
                          {item.warehouse}
                        </div>
                        <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded w-fit ml-5">
                          {item.zone}
                        </span>
                      </div>
                    </td>
                    
                    {/* 재고 현황 (총 / 할당 / 가용) */}
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-4 text-sm font-black">
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-slate-400 mb-1">{t.lblTotal}</span>
                          <span className="text-slate-700">{item.totalStock.toLocaleString()}</span>
                        </div>
                        <span className="text-slate-300 text-xl font-light">-</span>
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-slate-400 mb-1">{t.lblAllocated}</span>
                          <span className={item.allocatedQty > 0 ? "text-amber-600" : "text-slate-400"}>{item.allocatedQty.toLocaleString()}</span>
                        </div>
                        <span className="text-slate-300 text-xl font-light">=</span>
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-indigo-500 mb-1">{t.lblAvailable}</span>
                          <span className={`text-lg ${item.availableQty > 0 ? 'text-indigo-600' : 'text-rose-600'}`}>{item.availableQty.toLocaleString()}</span>
                        </div>
                      </div>
                    </td>
                    
                    {/* 재고 금액 */}
                    <td className="p-4 text-right">
                      <p className="font-black text-slate-800">{formatMoney(totalCost)}</p>
                      <p className="text-[10px] font-bold text-slate-400 mt-0.5">@ {formatMoney(item.unitCost)}</p>
                    </td>

                    {/* 상태 배지 */}
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider border w-24 shadow-sm ${statusBg} ${statusText} ${statusBorder}`}>
                        <Icon size={12}/> {label}
                      </span>
                    </td>
                    
                    {/* 액션 버튼 */}
                    <td className="p-4 text-center pr-6">
                      <button 
                        onClick={() => handleShipment(item.itemCode)} 
                        disabled={item.availableQty <= 0}
                        className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-black shadow-sm transition-all mx-auto whitespace-nowrap
                          ${item.availableQty > 0 ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'}`}
                      >
                        {item.availableQty > 0 ? <Send size={14}/> : <Truck size={14}/>} 
                        {t.btnShip}
                      </button>
                    </td>
                  </tr>
                );
              })}
              
              {processedData.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <Package size={48} className="mb-4 opacity-20"/>
                      <p className="font-black text-lg text-slate-600">{t.emptySearch}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}