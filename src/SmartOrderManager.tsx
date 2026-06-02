import React, { useState, useMemo } from 'react';
import { 
  ShoppingCart, Factory, FileText, CheckCircle, 
  AlertTriangle, Calculator, Search, Download, 
  Filter, Box, Truck, Calendar, Plus, X, ArrowRight,
  PackagePlus, Save
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '스마트 발주서 관리 (Smart PO)', desc: '재고 현황과 협력사 조건(MOQ/SPQ/LT)을 연동하여 최적의 발주서를 자동 생성합니다.',
    searchPlaceholder: '품목명, 품목코드 검색',
    btnExport: '발주 내역 다운로드', btnSmartPO: '스마트 발주서 생성', btnNewItem: '신규 품목 등록',
    
    kpiShortage: '재고 부족 품목', kpiPoAmount: '예상 발주 금액', 
    kpiVendors: '대상 협력사', kpiLtAvg: '평균 리드타임',
    
    colItem: '품목 정보', colVendor: '협력사 (Vendor)', colCondition: '발주 조건 (MOQ/SPQ/LT)', 
    colStock: '현재/안전 재고', colShortage: '부족 수량', colSmartQty: '스마트 발주 수량',
    
    lblMoq: '최소주문(MOQ)', lblSpq: '포장단위(SPQ)', lblLt: '리드타임(LT)',
    
    filterAll: '상태: 전체 품목', filterShortage: '상태: 부족 품목 (발주 대상)',
    filterVendorAll: '협력사: 전체',
    
    // Smart PO Modal
    modalTitle: '스마트 발주서 확인 및 발행', modalDesc: '협력사 조건에 맞춰 자동 계산된 발주 내역입니다. 확인 후 발행해 주세요.',
    modalColEta: '입고 예정일 (ETA)', modalColTotal: '발주 금액',
    btnCancel: '취소', btnSubmitPO: '발주서 최종 발행',
    
    // New Item Modal
    modalNewTitle: '신규 품목 및 발주 조건 등록',
    lblVendorSelect: '협력사 선택 (발주조건 자동연동)', lblItemName: '품목명', lblItemCode: '품목 코드',
    lblCurrentStock: '현재 재고', lblSafetyStock: '안전 재고', lblUnitPrice: '발주 단가 (원)',
    btnSaveNew: '등록 완료',
    
    alertSelect: '발주할 품목을 선택해 주세요.',
    alertSuccess: '스마트 발주서가 성공적으로 발행되었습니다.',
    alertNewSuccess: '신규 품목이 등록되었습니다. (스마트 발주 수량 자동 계산 적용됨)',
    alertMissing: '필수 항목(품목명, 품목코드)을 입력해 주세요.'
  },
  EN: { 
    title: 'Smart Purchase Order (PO)', desc: 'Automatically generate optimal POs linked with inventory and vendor conditions (MOQ/SPQ/LT).',
    searchPlaceholder: 'Search item, code',
    btnExport: 'Export PO List', btnSmartPO: 'Generate Smart PO', btnNewItem: 'Add New Item',
    
    kpiShortage: 'Shortage Items', kpiPoAmount: 'Est. PO Amount', 
    kpiVendors: 'Target Vendors', kpiLtAvg: 'Avg. Lead Time',
    
    colItem: 'Item Info', colVendor: 'Vendor', colCondition: 'Conditions (MOQ/SPQ/LT)', 
    colStock: 'Cur / Safety Stock', colShortage: 'Shortage', colSmartQty: 'Smart PO Qty',
    
    lblMoq: 'MOQ', lblSpq: 'SPQ', lblLt: 'L/T (Days)',
    
    filterAll: 'Status: All Items', filterShortage: 'Status: Shortage Items',
    filterVendorAll: 'Vendor: All',
    
    modalTitle: 'Review & Issue Smart PO', modalDesc: 'Auto-calculated based on vendor conditions. Review and issue.',
    modalColEta: 'Expected Date (ETA)', modalColTotal: 'Total Amount',
    btnCancel: 'Cancel', btnSubmitPO: 'Issue PO',
    
    modalNewTitle: 'Register New Item & Vendor Conditions',
    lblVendorSelect: 'Select Vendor (Auto-fills conditions)', lblItemName: 'Item Name', lblItemCode: 'Item Code',
    lblCurrentStock: 'Current Stock', lblSafetyStock: 'Safety Stock', lblUnitPrice: 'Unit Price',
    btnSaveNew: 'Save Item',
    
    alertSelect: 'Please select items to order.',
    alertSuccess: 'Smart Purchase Order issued successfully.',
    alertNewSuccess: 'New item registered successfully. (Smart calculation applied)',
    alertMissing: 'Please fill in item name and code.'
  },
  VN: { 
    title: 'Quản lý Đơn đặt hàng Thông minh (PO)', desc: 'Tự động tạo PO tối ưu dựa trên tồn kho và điều kiện của nhà cung cấp (MOQ/SPQ/LT).',
    searchPlaceholder: 'Tìm mặt hàng, mã',
    btnExport: 'Xuất danh sách PO', btnSmartPO: 'Tạo PO Thông minh', btnNewItem: 'Thêm Mặt hàng Mới',
    
    kpiShortage: 'Mặt hàng Thiếu', kpiPoAmount: 'Ước tính Tiền PO', 
    kpiVendors: 'Nhà cung cấp', kpiLtAvg: 'Thời gian giao hàng TB',
    
    colItem: 'Thông tin Mặt hàng', colVendor: 'Nhà cung cấp', colCondition: 'Điều kiện (MOQ/SPQ/LT)', 
    colStock: 'Tồn kho Hiện/An toàn', colShortage: 'Thiếu hụt', colSmartQty: 'SL Đặt Thông minh',
    
    lblMoq: 'MOQ', lblSpq: 'SPQ', lblLt: 'L/T (Ngày)',
    
    filterAll: 'Trạng thái: Tất cả', filterShortage: 'Trạng thái: Hàng Thiếu',
    filterVendorAll: 'NCC: Tất cả',
    
    modalTitle: 'Xem xét & Phát hành PO', modalDesc: 'Tự động tính toán dựa trên điều kiện NCC. Vui lòng xem xét và phát hành.',
    modalColEta: 'Ngày Dự kiến (ETA)', modalColTotal: 'Tổng số tiền',
    btnCancel: 'Hủy bỏ', btnSubmitPO: 'Phát hành PO',
    
    modalNewTitle: 'Đăng ký Mặt hàng & Điều kiện NCC mới',
    lblVendorSelect: 'Chọn Nhà cung cấp (Tự động điền)', lblItemName: 'Tên Mặt hàng', lblItemCode: 'Mã Mặt hàng',
    lblCurrentStock: 'Tồn kho hiện tại', lblSafetyStock: 'Tồn kho an toàn', lblUnitPrice: 'Đơn giá',
    btnSaveNew: 'Lưu Mặt hàng',
    
    alertSelect: 'Vui lòng chọn mặt hàng để đặt.',
    alertSuccess: 'Đơn đặt hàng thông minh đã được phát hành thành công.',
    alertNewSuccess: 'Mặt hàng mới đã được đăng ký thành công.',
    alertMissing: 'Vui lòng nhập tên và mã mặt hàng.'
  }
};

// 협력사 기본 발주 조건 인터페이스
interface Vendor {
  name: string;
  moq: number;
  spq: number;
  leadTime: number; 
}

interface ItemRecord {
  id: string;
  itemCode: string;
  itemName: string;
  vendor: Vendor;
  currentStock: number;
  safetyStock: number;
  unitPrice: number;
}

// 💡 시스템에 등록된 협력사(Vendor) 목록
const defaultVendors: Vendor[] = [
  { name: '(주)에이플러스', moq: 500, spq: 100, leadTime: 7 },
  { name: '알파정밀', moq: 1000, spq: 500, leadTime: 14 },
  { name: '현대파츠', moq: 50, spq: 10, leadTime: 5 },
  { name: 'Vina CNC', moq: 200, spq: 50, leadTime: 21 },
  { name: '글로벌부품', moq: 3000, spq: 1000, leadTime: 30 }
];

const initialData: ItemRecord[] = [
  { id: 'ITM-001', itemCode: 'RAW-AL-099', itemName: '특수합금 프레임 원자재', vendor: defaultVendors[0], currentStock: 150, safetyStock: 400, unitPrice: 25000 },
  { id: 'ITM-002', itemCode: 'PRT-SUB-05', itemName: '서브 하우징 부품', vendor: defaultVendors[1], currentStock: 800, safetyStock: 2000, unitPrice: 8500 },
  { id: 'ITM-003', itemCode: 'MTR-SRV-2K', itemName: '2Kw 서보 모터', vendor: defaultVendors[2], currentStock: 12, safetyStock: 30, unitPrice: 320000 },
  { id: 'ITM-004', itemCode: 'PCB-MAIN-A', itemName: '메인보드 PCB ASSY', vendor: defaultVendors[3], currentStock: 250, safetyStock: 200, unitPrice: 45000 },
  { id: 'ITM-005', itemCode: 'CBL-PWR-10', itemName: '전원 케이블 10M', vendor: defaultVendors[0], currentStock: 120, safetyStock: 500, unitPrice: 3500 },
];

export default function SmartPOManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'SHORTAGE'>('SHORTAGE');
  const [filterVendor, setFilterVendor] = useState<string>('All'); // 💡 협력사 필터 추가
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [records, setRecords] = useState<ItemRecord[]>(initialData);
  
  // 모달 제어 State
  const [isPoModalOpen, setIsPoModalOpen] = useState(false);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  
  // 신규 품목 State
  const [newItem, setNewItem] = useState({
    itemCode: '',
    itemName: '',
    vendorName: defaultVendors[0].name,
    moq: defaultVendors[0].moq,
    spq: defaultVendors[0].spq,
    leadTime: defaultVendors[0].leadTime,
    currentStock: 0,
    safetyStock: 0,
    unitPrice: 0
  });

  // 💡 스마트 발주 수량 계산 함수
  const calcSmartQty = (shortage: number, moq: number, spq: number) => {
    if (shortage <= 0) return 0;
    let target = Math.max(shortage, moq);
    if (target % spq !== 0) {
      target = target + (spq - (target % spq));
    }
    return target;
  };

  const calcEta = (leadTime: number) => {
    const date = new Date();
    date.setDate(date.getDate() + leadTime);
    return date.toISOString().split('T')[0];
  };

  // 데이터 필터링 및 가공
  const processedData = useMemo(() => {
    return records.map(item => {
      const shortage = item.safetyStock > item.currentStock ? item.safetyStock - item.currentStock : 0;
      const smartQty = calcSmartQty(shortage, item.vendor.moq, item.vendor.spq);
      return { ...item, shortage, smartQty };
    }).filter(item => {
      const matchSearch = item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.itemCode.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : item.shortage > 0;
      const matchVendor = filterVendor === 'All' ? true : item.vendor.name === filterVendor;
      
      return matchSearch && matchStatus && matchVendor;
    });
  }, [searchTerm, filterStatus, filterVendor, records]);

  // KPI 통계
  const stats = useMemo(() => {
    let shortageCount = 0;
    let poAmount = 0;
    const vendorSet = new Set<string>();
    let totalLt = 0;

    processedData.forEach(item => {
      if (item.shortage > 0) {
        shortageCount++;
        poAmount += (item.smartQty * item.unitPrice);
        vendorSet.add(item.vendor.name);
        totalLt += item.vendor.leadTime;
      }
    });

    const avgLt = shortageCount > 0 ? (totalLt / shortageCount).toFixed(1) : '0';
    return { shortageCount, poAmount, vendors: vendorSet.size, avgLt };
  }, [processedData]);

  // 테이블 체크박스 핸들러
  const toggleSelectAll = () => {
    if (selectedIds.size === processedData.filter(i => i.smartQty > 0).length && processedData.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(processedData.filter(i => i.smartQty > 0).map(i => i.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  // 💡 드롭다운(Select)에서 협력사 선택 시 조건 자동 입력 핸들러
  const handleVendorSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const vName = e.target.value;
    const vendor = defaultVendors.find(v => v.name === vName);
    if (vendor) {
      setNewItem(prev => ({
        ...prev,
        vendorName: vendor.name,
        moq: vendor.moq,
        spq: vendor.spq,
        leadTime: vendor.leadTime
      }));
    }
  };

  // 💡 신규 품목 저장 핸들러
  const handleSaveNewItem = () => {
    if (!newItem.itemCode || !newItem.itemName) {
      alert(t.alertMissing);
      return;
    }
    
    const newRecord: ItemRecord = {
      id: `ITM-NEW-${Math.floor(Math.random() * 1000)}`,
      itemCode: newItem.itemCode,
      itemName: newItem.itemName,
      vendor: {
        name: newItem.vendorName,
        moq: newItem.moq,
        spq: newItem.spq,
        leadTime: newItem.leadTime
      },
      currentStock: newItem.currentStock,
      safetyStock: newItem.safetyStock,
      unitPrice: newItem.unitPrice
    };

    // 리스트 최상단에 추가
    setRecords([newRecord, ...records]);
    setIsNewModalOpen(false);
    alert(t.alertNewSuccess);
    
    // 모달 초기화
    setNewItem({
      itemCode: '', itemName: '', vendorName: defaultVendors[0].name,
      moq: defaultVendors[0].moq, spq: defaultVendors[0].spq, leadTime: defaultVendors[0].leadTime,
      currentStock: 0, safetyStock: 0, unitPrice: 0
    });
  };

  const handleOpenPoModal = () => {
    if (selectedIds.size === 0) return alert(t.alertSelect);
    setIsPoModalOpen(true);
  };

  const handleSubmitPO = () => {
    alert(t.alertSuccess);
    setIsPoModalOpen(false);
    setSelectedIds(new Set());
  };

  const formatMoney = (val: number) => `₩${Math.round(val).toLocaleString('ko-KR')}`;

  const selectedItems = processedData.filter(item => selectedIds.has(item.id));
  const totalSelectedAmount = selectedItems.reduce((acc, item) => acc + (item.smartQty * item.unitPrice), 0);

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><ShoppingCart size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={16}/> {t.btnExport}
          </button>
          <button 
            onClick={() => setIsNewModalOpen(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-indigo-200 text-indigo-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-50 transition-colors shadow-sm"
          >
            <PackagePlus size={16}/> {t.btnNewItem}
          </button>
          <button 
            onClick={handleOpenPoModal}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md"
          >
            <Calculator size={16}/> {t.btnSmartPO}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2"><AlertTriangle size={14}/> {t.kpiShortage}</p>
          <p className="text-3xl font-black text-rose-700">{stats.shortageCount} <span className="text-base font-bold text-rose-500">품목</span></p>
        </div>
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-indigo-600 flex items-center gap-1.5 mb-2"><FileText size={14}/> {t.kpiPoAmount}</p>
          <p className="text-2xl font-black text-indigo-700 truncate">{formatMoney(stats.poAmount)}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Factory size={14} className="text-slate-500"/> {t.kpiVendors}</p>
          <p className="text-3xl font-black text-slate-800">{stats.vendors} <span className="text-base font-bold text-slate-500">개사</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Calendar size={14} className="text-emerald-500"/> {t.kpiLtAvg}</p>
          <p className="text-3xl font-black text-slate-800">{stats.avgLt} <span className="text-base font-bold text-slate-500">일 (Days)</span></p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Toolbar (Sticky) */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 sticky top-0 z-10">
          <div className="relative w-full lg:w-96">
            <input 
              type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          
          <div className="flex gap-3 w-full lg:w-auto">
            {/* 💡 협력사 드롭다운 필터 추가 */}
            <div className="relative flex-1 lg:flex-none">
              <select 
                value={filterVendor} onChange={e => setFilterVendor(e.target.value)}
                className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
              >
                <option value="All">{t.filterVendorAll}</option>
                <option disabled>──────────</option>
                {defaultVendors.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
              </select>
              <Factory size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
            </div>

            <div className="relative flex-1 lg:flex-none">
              <select 
                value={filterStatus} onChange={e => setFilterStatus(e.target.value as 'All' | 'SHORTAGE')}
                className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
              >
                <option value="All">{t.filterAll}</option>
                <option value="SHORTAGE">{t.filterShortage}</option>
              </select>
              <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-12 text-center">
                  <input type="checkbox" checked={selectedIds.size === processedData.filter(i=>i.smartQty > 0).length && processedData.length > 0} onChange={toggleSelectAll} className="w-4 h-4 accent-indigo-600 rounded cursor-pointer" />
                </th>
                <th className="p-4 w-64">{t.colItem}</th>
                <th className="p-4 w-40">{t.colVendor}</th>
                <th className="p-4 w-56">{t.colCondition}</th>
                <th className="p-4 text-center w-32">{t.colStock}</th>
                <th className="p-4 text-right w-24 text-rose-500">{t.colShortage}</th>
                <th className="p-4 text-right pr-6 text-indigo-600">{t.colSmartQty}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const isSelected = selectedIds.has(item.id);
                const isShortage = item.shortage > 0;

                return (
                  <tr key={item.id} className={`transition-colors hover:bg-slate-50 ${isSelected ? 'bg-indigo-50/50' : ''}`}>
                    <td className="p-4 pl-6 text-center">
                      <input type="checkbox" disabled={!isShortage} checked={isSelected} onChange={() => toggleSelect(item.id)} className="w-4 h-4 accent-indigo-600 rounded cursor-pointer" />
                    </td>
                    
                    <td className="p-4">
                      <p className="font-black text-slate-900">{item.itemName}</p>
                      <p className="text-[10px] font-bold text-slate-500 mt-0.5 tracking-wider">{item.itemCode}</p>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-1.5 text-sm font-black text-slate-700">
                        <Factory size={14} className="text-slate-400"/> {item.vendor.name}
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <div className="flex items-center gap-3 text-[11px] font-bold">
                        <div className="flex flex-col bg-slate-100 px-2 py-1 rounded text-slate-600">
                          <span className="text-[9px] text-slate-400">{t.lblMoq}</span>
                          {item.vendor.moq.toLocaleString()}
                        </div>
                        <div className="flex flex-col bg-slate-100 px-2 py-1 rounded text-slate-600">
                          <span className="text-[9px] text-slate-400">{t.lblSpq}</span>
                          {item.vendor.spq.toLocaleString()}
                        </div>
                        <div className="flex flex-col bg-amber-50 px-2 py-1 rounded text-amber-700 border border-amber-200">
                          <span className="text-[9px] text-amber-500">{t.lblLt}</span>
                          {item.vendor.leadTime} 일
                        </div>
                      </div>
                    </td>
                    
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center">
                        <span className={`text-sm font-black ${isShortage ? 'text-rose-600' : 'text-emerald-600'}`}>
                          {item.currentStock.toLocaleString()}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 border-t border-slate-200 mt-0.5 pt-0.5 w-12">
                          {item.safetyStock.toLocaleString()}
                        </span>
                      </div>
                    </td>
                    
                    <td className="p-4 text-right">
                      {isShortage ? (
                        <span className="text-sm font-black text-rose-600 flex items-center justify-end gap-1">
                          -{item.shortage.toLocaleString()}
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-slate-300">-</span>
                      )}
                    </td>

                    <td className="p-4 text-right pr-6">
                      {isShortage ? (
                        <div className="flex flex-col items-end">
                          <span className="text-lg font-black text-indigo-700 bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-200">
                            {item.smartQty.toLocaleString()} <span className="text-xs">EA</span>
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 mt-1">
                            {formatMoney(item.smartQty * item.unitPrice)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-slate-300">발주 불필요</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              
              {processedData.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <ShoppingCart size={48} className="mb-4 opacity-20"/>
                      <p className="font-black text-lg text-slate-600">조회된 품목이 없습니다.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 신규 품목 및 협력사(발주조건) 등록 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 print:hidden">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            
            {/* Modal Header */}
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <PackagePlus size={20} className="text-slate-300"/>
                <h2 className="text-lg font-black">{t.modalNewTitle}</h2>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors">
                <X size={20} className="text-slate-300 hover:text-white"/>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 bg-slate-50 flex flex-col gap-6 overflow-y-auto">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblItemCode}</label>
                  <input type="text" placeholder="예: RAW-AL-099" value={newItem.itemCode} onChange={e => setNewItem({...newItem, itemCode: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblItemName}</label>
                  <input type="text" placeholder="예: 특수합금 프레임 원자재" value={newItem.itemName} onChange={e => setNewItem({...newItem, itemName: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              {/* 💡 협력사 드롭다운(Select) 및 조건 자동 연동 */}
              <div className="bg-indigo-50 border border-indigo-200 p-5 rounded-xl flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-indigo-700 flex items-center gap-1">
                    <Factory size={14}/> {t.lblVendorSelect}
                  </label>
                  <select 
                    value={newItem.vendorName} 
                    onChange={handleVendorSelect} // 💡 선택 시 핸들러 작동
                    className="w-full px-3 py-2.5 bg-white border border-indigo-300 rounded-lg text-sm font-black text-indigo-900 focus:outline-none focus:border-indigo-500 cursor-pointer shadow-sm"
                  >
                    {defaultVendors.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
                  </select>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-black text-indigo-600">{t.lblMoq}</label>
                    <input type="number" value={newItem.moq} onChange={e => setNewItem({...newItem, moq: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-lg text-sm font-black text-slate-800 focus:outline-none focus:border-indigo-500" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-black text-indigo-600">{t.lblSpq}</label>
                    <input type="number" value={newItem.spq} onChange={e => setNewItem({...newItem, spq: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-indigo-200 rounded-lg text-sm font-black text-slate-800 focus:outline-none focus:border-indigo-500" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-black text-amber-600">{t.lblLt}</label>
                    <input type="number" value={newItem.leadTime} onChange={e => setNewItem({...newItem, leadTime: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-amber-200 rounded-lg text-sm font-black text-slate-800 focus:outline-none focus:border-amber-500" />
                  </div>
                </div>
                <p className="text-[10px] font-bold text-indigo-400">💡 위 수치는 협력사 선택 시 기본값으로 자동 입력되며, 개별 수정이 가능합니다.</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblCurrentStock}</label>
                  <input type="number" value={newItem.currentStock} onChange={e => setNewItem({...newItem, currentStock: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblSafetyStock}</label>
                  <input type="number" value={newItem.safetyStock} onChange={e => setNewItem({...newItem, safetyStock: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblUnitPrice}</label>
                  <input type="number" value={newItem.unitPrice} onChange={e => setNewItem({...newItem, unitPrice: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-white px-6 py-4 border-t border-slate-200 flex justify-end gap-3 shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSaveNewItem} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2">
                <Save size={16}/> {t.btnSaveNew}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 스마트 발주서 발행 확인 모달 (PO Modal) */}
      {isPoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 print:hidden">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <FileText size={20} className="text-indigo-300"/>
                <h2 className="text-lg font-black">{t.modalTitle}</h2>
              </div>
              <button onClick={() => setIsPoModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors">
                <X size={20} className="text-indigo-200 hover:text-white"/>
              </button>
            </div>

            <div className="p-6 bg-slate-50 border-b border-slate-200 shrink-0">
              <p className="text-sm font-bold text-slate-600 flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500"/> {t.modalDesc}</p>
            </div>

            <div className="overflow-y-auto flex-1 p-6">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-100 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="p-3 pl-4 rounded-tl-lg">{t.colVendor}</th>
                    <th className="p-3">{t.colItem}</th>
                    <th className="p-3 text-center">{t.colCondition}</th>
                    <th className="p-3 text-right">{t.colSmartQty}</th>
                    <th className="p-3 text-right">{t.modalColTotal}</th>
                    <th className="p-3 text-center pr-4 rounded-tr-lg">{t.modalColEta}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedItems.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="p-3 pl-4 font-black text-slate-800">{item.vendor.name}</td>
                      <td className="p-3">
                        <p className="font-bold text-slate-700 text-sm">{item.itemName}</p>
                        <p className="text-[10px] text-slate-400">{item.itemCode}</p>
                      </td>
                      <td className="p-3 text-center text-[10px] text-slate-500 font-bold">
                        M:{item.vendor.moq} / S:{item.vendor.spq}
                      </td>
                      <td className="p-3 text-right font-black text-indigo-600 text-lg">
                        {item.smartQty.toLocaleString()}
                      </td>
                      <td className="p-3 text-right font-bold text-slate-700">
                        {formatMoney(item.smartQty * item.unitPrice)}
                      </td>
                      <td className="p-3 text-center pr-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-700 rounded text-xs font-black border border-amber-200">
                          <Truck size={12}/> {calcEta(item.vendor.leadTime)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-100 px-6 py-4 border-t border-slate-200 flex justify-between items-center shrink-0">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-500">총 발주 품목: {selectedItems.length}건</span>
                <span className="text-lg font-black text-slate-800">총 발주 금액: <span className="text-indigo-700">{formatMoney(totalSelectedAmount)}</span></span>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setIsPoModalOpen(false)} className="px-5 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
                <button onClick={handleSubmitPO} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2">
                  <ArrowRight size={16}/> {t.btnSubmitPO}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}