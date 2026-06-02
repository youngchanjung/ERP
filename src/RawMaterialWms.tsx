import React, { useState, useMemo } from 'react';
import { 
  Boxes, Search, Download, Plus, MapPin, 
  AlertTriangle, CheckCircle, ArrowRightLeft, 
  Layers, Package, Database, Info
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '원자재 재고 및 로케이션 관리', desc: '원자재의 실시간 재고 수준과 창고 내 적재 위치(Location)를 통합 관리합니다.',
    searchPlaceholder: '자재명, 코드 또는 로케이션(예: A-01) 검색',
    btnExport: '재고 대장 다운로드', btnAddMaterial: '신규 자재 등록',
    summaryTotalItems: '총 관리 품목', summaryTotalStock: '총 보유 재고량', summaryLowStock: '안전재고 미달',
    colItemInfo: '자재 정보', colCategory: '분류', colLocation: '적재 로케이션 (WH/Zone/Rack)', 
    colStock: '현재 재고', colSafety: '안전 재고', colStatus: '재고 상태', colAction: '로케이션 이동',
    statusNormal: '적정 재고', statusLow: '재고 부족', statusOut: '품절',
    btnMove: '이동 지시',
    emptySearch: '검색 조건에 일치하는 자재가 없습니다.',
    alertMove: '해당 자재의 로케이션 이동 지시 화면으로 이동합니다.'
  },
  EN: { 
    title: 'Raw Material WMS & Location', desc: 'Manage real-time inventory levels and physical warehouse locations for raw materials.',
    searchPlaceholder: 'Search item name, code, or location (e.g., A-01)',
    btnExport: 'Export Inventory', btnAddMaterial: 'Add New Material',
    summaryTotalItems: 'Total Items', summaryTotalStock: 'Total Stock Qty', summaryLowStock: 'Below Safety Stock',
    colItemInfo: 'Material Info', colCategory: 'Category', colLocation: 'Location (WH/Zone/Rack)', 
    colStock: 'Current Stock', colSafety: 'Safety Stock', colStatus: 'Status', colAction: 'Move',
    statusNormal: 'Normal', statusLow: 'Low Stock', statusOut: 'Out of Stock',
    btnMove: 'Move Loc',
    emptySearch: 'No materials found matching the search criteria.',
    alertMove: 'Opening the location transfer instruction screen.'
  },
  VN: { 
    title: 'Quản lý Tồn kho & Vị trí Nguyên liệu', desc: 'Quản lý mức tồn kho theo thời gian thực và vị trí kho vật lý cho nguyên liệu thô.',
    searchPlaceholder: 'Tìm tên, mã vật tư hoặc vị trí (VD: A-01)',
    btnExport: 'Xuất Tồn kho', btnAddMaterial: 'Thêm Vật tư Mới',
    summaryTotalItems: 'Tổng số Mặt hàng', summaryTotalStock: 'Tổng SL Tồn', summaryLowStock: 'Dưới Mức An toàn',
    colItemInfo: 'Thông tin Vật tư', colCategory: 'Danh mục', colLocation: 'Vị trí (Kho/Khu/Kệ)', 
    colStock: 'Tồn kho Hiện tại', colSafety: 'Tồn An toàn', colStatus: 'Trạng thái', colAction: 'Di chuyển',
    statusNormal: 'Bình thường', statusLow: 'Sắp hết', statusOut: 'Hết hàng',
    btnMove: 'Chuyển VT',
    emptySearch: 'Không tìm thấy vật tư nào khớp với điều kiện tìm kiếm.',
    alertMove: 'Mở màn hình chỉ thị chuyển vị trí.'
  }
};

interface RawMaterial {
  id: string;
  code: string;
  name: string;
  spec: string;
  category: string;
  warehouse: string;
  zone: string;
  rack: string;
  currentStock: number;
  safetyStock: number;
  unit: string;
}

const mockInventory: RawMaterial[] = [
  { id: 'RM-001', code: 'MAT-AL-COIL01', name: '알루미늄 시트 코일', spec: '0.8T x 1200mm', category: '금속 원자재', warehouse: '제1창고', zone: 'A구역', rack: 'R-01-A', currentStock: 2500, safetyStock: 1000, unit: 'kg' },
  { id: 'RM-002', code: 'MAT-CU-BAR04', name: '고순도 구리 부스바', spec: '10T x 50mm', category: '금속 원자재', warehouse: '제1창고', zone: 'A구역', rack: 'R-02-B', currentStock: 450, safetyStock: 500, unit: 'kg' },
  { id: 'RM-003', code: 'CHM-SL-990', name: '구조용 실리콘 실란트', spec: '500ml 소시지 팩', category: '화학/부자재', warehouse: '제2창고', zone: 'C구역', rack: 'R-15-C', currentStock: 120, safetyStock: 300, unit: 'EA' },
  { id: 'RM-004', code: 'GLS-DB-RAW', name: '강화 복층 원유리', spec: '2400 x 3600 (24T)', category: '유리 원자재', warehouse: '제3창고', zone: 'G구역', rack: 'FL-01', currentStock: 15, safetyStock: 50, unit: 'SHT' },
  { id: 'RM-005', code: 'PRT-MTR-24V', name: '창호 구동형 모터', spec: '24V DC 50Nm', category: '전자/부품', warehouse: '제2창고', zone: 'E구역', rack: 'R-05-A', currentStock: 420, safetyStock: 100, unit: 'EA' },
];

export default function RawMaterialWms({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [inventory] = useState<RawMaterial[]>(mockInventory);

  const filteredData = useMemo(() => {
    return inventory.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.zone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.rack.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, inventory]);

  const stats = useMemo(() => {
    const totalItems = inventory.length;
    let totalStock = 0;
    let lowStockCount = 0;

    inventory.forEach(item => {
      totalStock += item.currentStock;
      if (item.currentStock < item.safetyStock) lowStockCount++;
    });

    return { totalItems, totalStock, lowStockCount };
  }, [inventory]);

  const handleMoveAction = (code: string) => {
    alert(`[${code}] ${t.alertMove}`);
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Boxes size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={16}/> {t.btnExport}
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-blue-700 transition-colors shadow-md">
            <Plus size={16}/> {t.btnAddMaterial}
          </button>
        </div>
      </div>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-blue-300 group">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Layers size={14}/> {t.summaryTotalItems}</p>
          <p className="text-3xl font-black text-slate-800 group-hover:text-blue-700 transition-colors">{stats.totalItems} <span className="text-base font-bold text-slate-500">건</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-blue-300">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Database size={14}/> {t.summaryTotalStock}</p>
          <p className="text-3xl font-black text-slate-800">{stats.totalStock.toLocaleString()} <span className="text-base font-bold text-slate-500">Units</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden transition-all">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><AlertTriangle size={14}/> {t.summaryLowStock}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{stats.lowStockCount} <span className="text-base font-bold text-rose-500">건</span></p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Toolbar (Sticky) */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 rounded-t-2xl flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-10">
          <div className="relative w-full sm:w-96">
            <input 
              type="text" 
              value={searchTerm} 
              onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-blue-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-white px-3 py-2 rounded-lg border border-slate-200 shadow-sm">
            <Info size={14} className="text-blue-500"/>
            로케이션 바코드 스캔 활성화 됨
          </div>
        </div>

        {/* Table Content (전체 스크롤) */}
        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-5 pl-6">{t.colItemInfo}</th>
                <th className="p-5">{t.colCategory}</th>
                <th className="p-5">{t.colLocation}</th>
                <th className="p-5 text-right">{t.colStock}</th>
                <th className="p-5 text-right">{t.colSafety}</th>
                <th className="p-5 text-center">{t.colStatus}</th>
                <th className="p-5 text-center pr-6">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item) => {
                const isLowStock = item.currentStock > 0 && item.currentStock < item.safetyStock;
                const isOutOfStock = item.currentStock === 0;
                
                return (
                  <tr key={item.id} className={`transition-colors hover:bg-slate-50 ${isLowStock ? 'bg-amber-50/20' : isOutOfStock ? 'bg-rose-50/20' : ''}`}>
                    {/* 자재 정보 */}
                    <td className="p-5 pl-6">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-slate-100 text-slate-400 rounded-lg shrink-0 mt-0.5"><Package size={16}/></div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 tracking-widest mb-0.5">{item.code}</p>
                          <p className="font-black text-slate-900">{item.name}</p>
                          <p className="text-xs font-bold text-slate-500 mt-0.5">{item.spec}</p>
                        </div>
                      </div>
                    </td>
                    
                    {/* 카테고리 */}
                    <td className="p-5">
                      <span className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-md whitespace-nowrap">
                        {item.category}
                      </span>
                    </td>
                    
                    {/* 로케이션 정보 (계층적 표시) */}
                    <td className="p-5">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-black text-slate-700">
                          <MapPin size={14} className="text-blue-500"/>
                          {item.warehouse}
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 pl-5">
                          <span className="bg-slate-100 px-1.5 py-0.5 rounded">{item.zone}</span>
                          <span className="text-slate-300">/</span>
                          <span className="bg-slate-100 px-1.5 py-0.5 rounded">{item.rack}</span>
                        </div>
                      </div>
                    </td>
                    
                    {/* 현재 재고 */}
                    <td className="p-5 text-right">
                      <span className={`text-lg font-black ${isLowStock ? 'text-amber-600' : isOutOfStock ? 'text-rose-600' : 'text-slate-800'}`}>
                        {item.currentStock.toLocaleString()}
                      </span>
                      <span className="text-xs font-bold text-slate-400 ml-1">{item.unit}</span>
                    </td>
                    
                    {/* 안전 재고 */}
                    <td className="p-5 text-right">
                      <span className="text-sm font-bold text-slate-500">
                        {item.safetyStock.toLocaleString()}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 ml-1">{item.unit}</span>
                    </td>
                    
                    {/* 상태 배지 */}
                    <td className="p-5 text-center">
                      {!isLowStock && !isOutOfStock && (
                        <span className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black tracking-wider border border-emerald-200">
                          <CheckCircle size={12}/> {t.statusNormal}
                        </span>
                      )}
                      {isLowStock && (
                        <span className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-black tracking-wider border border-amber-200">
                          <AlertTriangle size={12}/> {t.statusLow}
                        </span>
                      )}
                      {isOutOfStock && (
                        <span className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-black tracking-wider border border-rose-200 animate-pulse">
                          <AlertTriangle size={12}/> {t.statusOut}
                        </span>
                      )}
                    </td>
                    
                    {/* 액션 버튼 */}
                    <td className="p-5 text-center pr-6">
                      <button onClick={() => handleMoveAction(item.code)} className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-colors mx-auto whitespace-nowrap">
                        <ArrowRightLeft size={14}/> <span className="hidden sm:inline">{t.btnMove}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
              
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <Boxes size={48} className="mb-4 opacity-20"/>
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