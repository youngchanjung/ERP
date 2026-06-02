import React, { useState, useMemo } from 'react';
import { 
  Wrench, AlertTriangle, Search, Download, Filter, 
  Plus, Package, ArrowDownToLine, ArrowUpFromLine, 
  Archive, Layers, DollarSign, X, CheckCircle, 
  AlertOctagon, Settings2, FileText, Stamp
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '예비부품 재고 관리 (Spare Parts)', desc: '설비 유지보수를 위한 예비부품의 입출고 이력을 관리하고 구매 요청을 연동합니다.',
    searchPlaceholder: '부품명, 부품코드, 보관위치 검색',
    btnExport: '재고 현황 다운로드', btnNewPart: '신규 부품 등록',
    
    kpiTotal: '등록된 전체 부품', kpiLowStock: '재고 부족 (안전재고 미달)', 
    kpiOutOfStock: '품절 상태 (위험)', kpiTotalValue: '예비부품 자산 총액',
    
    colPartId: '부품 코드', colCategory: '분류', colName: '부품명 및 보관 위치', 
    colCurStock: '현재 재고', colPurchaseQty: '구입량(안전재고)', colPrice: '단가 (자산 가치)', 
    colStatus: '재고/구매 상태', colAction: '입출고 및 관리',
    
    catMechanical: '기계 부품', catElectrical: '전기/전자', catConsumable: '소모품',
    
    statusNormal: '재고 양호', statusLow: '재고 부족', statusOut: '품절 (0개)',
    statusReqPending: '구매 결재 대기',
    
    filterAll: '전체 상태', filterWarning: '경고/품절만 보기',
    catAll: '전체 분류',
    
    btnInbound: '입고', btnOutbound: '출고', btnPurchaseReq: '구매 요청', btnApprove: '결재 승인',
    
    // Modal - In/Out
    modalInTitle: '예비부품 입고 처리 (Inbound)', modalOutTitle: '예비부품 출고 처리 (Outbound)',
    lblQty: '처리 수량', lblWorker: '작업자/담당자', lblNote: '사유 및 비고',
    btnCancel: '취소', btnSubmit: '처리 완료',
    
    // Modal - Purchase Request
    modalPrTitle: '예비부품 구매 요청 기안',
    lblPrQty: '구매 요청 수량 (기준 구입량)', lblPrReason: '기안 사유',
    btnSubmitPr: '기안 상신',
    
    // Modal - New Part
    modalNewTitle: '신규 예비부품 등록',
    lblPartCode: '부품 코드 (자동 생성)', lblPartName: '부품명', lblLocation: '보관 위치 (선반/랙)',
    lblCurStock: '현재 재고량', lblPurchaseQty: '부품 구입량 (1회 구매량)', lblUnitPrice: '단가 (원)',
    
    alertMissing: '필수 항목을 모두 입력해 주세요.',
    alertSuccess: '처리가 완료되었습니다.',
    alertStockOut: '출고 수량이 현재 재고보다 많을 수 없습니다.',
    alertPrSuccess: '구매 요청 기안이 상신되었습니다.',
    alertApproveSuccess: '결재가 승인되어 지정된 부품 구입량만큼 창고에 자동 입고되었습니다.'
  },
  EN: { 
    title: 'Spare Parts Inventory', desc: 'Manage in/outbound history of spare parts and link with purchase requests.',
    searchPlaceholder: 'Search part name, code, location',
    btnExport: 'Export Inventory', btnNewPart: 'Register New Part',
    
    kpiTotal: 'Total Parts', kpiLowStock: 'Low Stock (Warning)', 
    kpiOutOfStock: 'Out of Stock', kpiTotalValue: 'Total Asset Value',
    
    colPartId: 'Part Code', colCategory: 'Category', colName: 'Part Name & Location', 
    colCurStock: 'Cur Stock', colPurchaseQty: 'Purchase Qty (Safety)', colPrice: 'Unit Price (Asset Val)', 
    colStatus: 'Stock/PR Status', colAction: 'Actions',
    
    catMechanical: 'Mechanical', catElectrical: 'Electrical', catConsumable: 'Consumable',
    
    statusNormal: 'Normal', statusLow: 'Low Stock', statusOut: 'Out of Stock',
    statusReqPending: 'PR Pending Approval',
    
    filterAll: 'All Statuses', filterWarning: 'Warnings Only',
    catAll: 'All Categories',
    
    btnInbound: 'Inbound', btnOutbound: 'Outbound', btnPurchaseReq: 'Purchase Req', btnApprove: 'Approve',
    
    modalInTitle: 'Process Inbound', modalOutTitle: 'Process Outbound',
    lblQty: 'Quantity', lblWorker: 'Worker', lblNote: 'Notes/Reason',
    btnCancel: 'Cancel', btnSubmit: 'Submit',
    
    modalPrTitle: 'Purchase Request Draft',
    lblPrQty: 'Request Qty (Std Purchase Qty)', lblPrReason: 'Reason for Request',
    btnSubmitPr: 'Submit Draft',
    
    modalNewTitle: 'Register New Spare Part',
    lblPartCode: 'Part Code (Auto-generated)', lblPartName: 'Part Name', lblLocation: 'Location (Bin/Rack)',
    lblCurStock: 'Current Stock', lblPurchaseQty: 'Purchase Qty (Per order)', lblUnitPrice: 'Unit Price',
    
    alertMissing: 'Please fill in all required fields.',
    alertSuccess: 'Process completed successfully.',
    alertStockOut: 'Outbound quantity cannot exceed current stock.',
    alertPrSuccess: 'Purchase request draft has been submitted.',
    alertApproveSuccess: 'Approval complete. The purchased quantity has been auto-received into inventory.'
  },
  VN: { 
    title: 'Quản lý Phụ tùng thay thế', desc: 'Quản lý lịch sử nhập/xuất phụ tùng và liên kết với yêu cầu mua hàng.',
    searchPlaceholder: 'Tìm tên phụ tùng, mã, vị trí',
    btnExport: 'Xuất Tồn kho', btnNewPart: 'Đăng ký Phụ tùng Mới',
    
    kpiTotal: 'Tổng Phụ tùng', kpiLowStock: 'Tồn kho Thấp', 
    kpiOutOfStock: 'Hết hàng', kpiTotalValue: 'Tổng giá trị tài sản',
    
    colPartId: 'Mã Phụ tùng', colCategory: 'Danh mục', colName: 'Tên Phụ tùng & Vị trí', 
    colCurStock: 'Tồn Hiện', colPurchaseQty: 'SL Mua (An toàn)', colPrice: 'Đơn giá (GT Tài sản)', 
    colStatus: 'Trạng thái Nhập/PR', colAction: 'Hành động',
    
    catMechanical: 'Cơ khí', catElectrical: 'Điện/Điện tử', catConsumable: 'Vật tư tiêu hao',
    
    statusNormal: 'Bình thường', statusLow: 'Tồn kho Thấp', statusOut: 'Hết hàng',
    statusReqPending: 'Chờ duyệt PR',
    
    filterAll: 'Tất cả trạng thái', filterWarning: 'Chỉ Cảnh báo',
    catAll: 'Tất cả danh mục',
    
    btnInbound: 'Nhập kho', btnOutbound: 'Xuất kho', btnPurchaseReq: 'Yêu cầu Mua', btnApprove: 'Phê duyệt',
    
    modalInTitle: 'Xử lý Nhập kho', modalOutTitle: 'Xử lý Xuất kho',
    lblQty: 'Số lượng', lblWorker: 'Người thực hiện', lblNote: 'Ghi chú/Lý do',
    btnCancel: 'Hủy bỏ', btnSubmit: 'Xác nhận',
    
    modalPrTitle: 'Dự thảo Yêu cầu Mua hàng',
    lblPrQty: 'SL Yêu cầu (SL Mua chuẩn)', lblPrReason: 'Lý do yêu cầu',
    btnSubmitPr: 'Trình Dự thảo',
    
    modalNewTitle: 'Đăng ký Phụ tùng mới',
    lblPartCode: 'Mã Phụ tùng (Tự động)', lblPartName: 'Tên Phụ tùng', lblLocation: 'Vị trí (Kệ/Giá)',
    lblCurStock: 'Tồn kho hiện tại', lblPurchaseQty: 'SL Mua (Mỗi lần)', lblUnitPrice: 'Đơn giá',
    
    alertMissing: 'Vui lòng điền đầy đủ các trường.',
    alertSuccess: 'Xử lý thành công.',
    alertStockOut: 'Số lượng xuất kho không được vượt quá tồn kho hiện tại.',
    alertPrSuccess: 'Dự thảo yêu cầu mua hàng đã được trình.',
    alertApproveSuccess: 'Đã phê duyệt. Số lượng mua đã tự động nhập vào kho.'
  }
};

type PartCategory = 'MECHANICAL' | 'ELECTRICAL' | 'CONSUMABLE';
type PartStatus = 'NORMAL' | 'LOW_STOCK' | 'OUT_OF_STOCK';
type PrStatus = 'NONE' | 'PENDING';

interface SparePart {
  id: string;
  partCode: string;
  partName: string;
  category: PartCategory;
  location: string;
  currentStock: number;
  purchaseQty: number; // 💡 부품 구입량 (안전재고 역할 수행)
  unitPrice: number;
  status: PartStatus;
  prStatus: PrStatus;
}

// 💡 안전재고(부품 구입량)를 기준으로 상태 업데이트
const updateStatus = (cur: number, safety: number): PartStatus => {
  if (cur === 0) return 'OUT_OF_STOCK';
  if (cur <= safety) return 'LOW_STOCK';
  return 'NORMAL';
};

const initialData: SparePart[] = [
  { id: 'SP-001', partCode: 'PRT-9F3B2', partName: 'AC 서보 모터 5kW', category: 'ELECTRICAL', location: 'Rack A-01-01', currentStock: 2, purchaseQty: 10, unitPrice: 450000, status: 'LOW_STOCK', prStatus: 'NONE' },
  { id: 'SP-002', partCode: 'PRT-2A1C4', partName: '깊은 홈 볼 베어링 6204', category: 'MECHANICAL', location: 'Rack B-03-12', currentStock: 150, purchaseQty: 50, unitPrice: 8500, status: 'NORMAL', prStatus: 'NONE' },
  { id: 'SP-003', partCode: 'PRT-8E4D1', partName: '근접 센서 12mm', category: 'ELECTRICAL', location: 'Rack C-02-05', currentStock: 0, purchaseQty: 20, unitPrice: 25000, status: 'OUT_OF_STOCK', prStatus: 'PENDING' },
  { id: 'SP-004', partCode: 'PRT-7D2F5', partName: 'V벨트 A형 45인치', category: 'MECHANICAL', location: 'Rack B-05-02', currentStock: 3, purchaseQty: 15, unitPrice: 12000, status: 'LOW_STOCK', prStatus: 'NONE' },
  { id: 'SP-005', partCode: 'PRT-5B9E2', partName: '작동유 ISO VG 68 (20L)', category: 'CONSUMABLE', location: 'Floor D-01', currentStock: 8, purchaseQty: 5, unitPrice: 65000, status: 'NORMAL', prStatus: 'NONE' },
];

export default function SparePartsManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'WARNING'>('All');
  const [filterCat, setFilterCat] = useState<'All' | PartCategory>('All');
  const [records, setRecords] = useState<SparePart[]>(initialData);
  
  // 모달 상태 관리
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newPart, setNewPart] = useState({
    partCode: '', partName: '', category: 'MECHANICAL' as PartCategory, location: '',
    currentStock: 0, purchaseQty: 0, unitPrice: 0
  });

  const [txModal, setTxModal] = useState<{ isOpen: boolean; type: 'IN' | 'OUT'; part: SparePart | null }>({ isOpen: false, type: 'IN', part: null });
  const [txData, setTxData] = useState({ qty: 1, worker: '', note: '' });

  const [prModal, setPrModal] = useState<{ isOpen: boolean; part: SparePart | null }>({ isOpen: false, part: null });
  const [prReason, setPrReason] = useState('');

  const processedData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.partName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.partCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : (item.status === 'LOW_STOCK' || item.status === 'OUT_OF_STOCK');
      const matchCat = filterCat === 'All' ? true : item.category === filterCat;
      
      return matchSearch && matchStatus && matchCat;
    });
  }, [searchTerm, filterStatus, filterCat, records]);

  const stats = useMemo(() => {
    let total = records.length;
    let lowStock = 0;
    let outOfStock = 0;
    let totalValue = 0;

    records.forEach(r => {
      if (r.status === 'LOW_STOCK') lowStock++;
      if (r.status === 'OUT_OF_STOCK') outOfStock++;
      totalValue += (r.currentStock * r.unitPrice);
    });

    return { total, lowStock, outOfStock, totalValue };
  }, [records]);

  const formatMoney = (val: number) => `₩${val.toLocaleString('ko-KR')}`;

  // 부품명 입력 시 자동 해시 코드 생성
  const handlePartNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    let hash = 0;
    for (let i = 0; i < val.length; i++) {
      hash = (Math.imul(31, hash) + val.charCodeAt(i)) | 0;
    }
    const autoCode = val ? `PRT-${Math.abs(hash).toString(16).substring(0, 5).toUpperCase()}` : '';
    setNewPart({ ...newPart, partName: val, partCode: autoCode });
  };

  const handleSaveNewPart = () => {
    if (!newPart.partCode || !newPart.partName || !newPart.location) {
      alert(t.alertMissing); return;
    }
    const newRecord: SparePart = {
      id: `SP-NEW-${Date.now()}`,
      partCode: newPart.partCode,
      partName: newPart.partName,
      category: newPart.category,
      location: newPart.location,
      currentStock: newPart.currentStock,
      purchaseQty: newPart.purchaseQty,
      unitPrice: newPart.unitPrice,
      status: updateStatus(newPart.currentStock, newPart.purchaseQty),
      prStatus: 'NONE'
    };
    setRecords([newRecord, ...records]);
    setIsNewModalOpen(false);
    alert(t.alertSuccess);
    setNewPart({ partCode: '', partName: '', category: 'MECHANICAL', location: '', currentStock: 0, purchaseQty: 0, unitPrice: 0 });
  };

  const handleSubmitTx = () => {
    if (!txModal.part) return;
    if (txData.qty <= 0) return;

    if (txModal.type === 'OUT' && txData.qty > txModal.part.currentStock) {
      alert(t.alertStockOut); return;
    }

    setRecords(records.map(r => {
      if (r.id === txModal.part!.id) {
        const newStock = txModal.type === 'IN' ? r.currentStock + txData.qty : r.currentStock - txData.qty;
        return { ...r, currentStock: newStock, status: updateStatus(newStock, r.purchaseQty) };
      }
      return r;
    }));

    setTxModal({ isOpen: false, type: 'IN', part: null });
    setTxData({ qty: 1, worker: '', note: '' });
    alert(t.alertSuccess);
  };

  // 💡 리스트에서 구입량(안전재고) 수기 입력 핸들러
  const handleUpdatePurchaseQty = (id: string, newQty: number) => {
    setRecords(records.map(r => {
      if (r.id === id) {
        return { ...r, purchaseQty: newQty, status: updateStatus(r.currentStock, newQty) };
      }
      return r;
    }));
  };

  const handleSubmitPr = () => {
    if (!prModal.part) return;
    setRecords(records.map(r => r.id === prModal.part!.id ? { ...r, prStatus: 'PENDING' } : r));
    setPrModal({ isOpen: false, part: null });
    setPrReason('');
    alert(t.alertPrSuccess);
  };

  const handleApprovePr = (id: string) => {
    setRecords(records.map(r => {
      if (r.id === id) {
        const newStock = r.currentStock + r.purchaseQty;
        return { ...r, currentStock: newStock, status: updateStatus(newStock, r.purchaseQty), prStatus: 'NONE' };
      }
      return r;
    }));
    alert(t.alertApproveSuccess);
  };

  const handleExport = async () => {
    let csvContent = '\uFEFF부품코드,분류,부품명,보관위치,현재재고,구입량(안전재고),단가,상태\n';
    processedData.forEach(r => {
      csvContent += `"${r.partCode}","${r.category}","${r.partName}","${r.location}",${r.currentStock},${r.purchaseQty},${r.unitPrice},"${r.status}"\n`;
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
    link.download = `SpareParts_Inventory_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const getCatName = (cat: PartCategory) => {
    if (cat === 'MECHANICAL') return t.catMechanical;
    if (cat === 'ELECTRICAL') return t.catElectrical;
    return t.catConsumable;
  };

  const getStatusUI = (status: PartStatus) => {
    if (status === 'NORMAL') return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: CheckCircle, label: t.statusNormal };
    if (status === 'LOW_STOCK') return { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300', icon: AlertTriangle, label: t.statusLow };
    return { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-300', icon: AlertOctagon, label: t.statusOut };
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><Wrench size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Plus size={16}/> {t.btnNewPart}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Package size={14} className="text-indigo-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.total} <span className="text-base font-bold text-slate-500">품목</span></p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-amber-600 flex items-center gap-1.5 mb-2 relative z-10"><AlertTriangle size={14}/> {t.kpiLowStock}</p>
          <p className="text-3xl font-black text-amber-700 relative z-10">{stats.lowStock} <span className="text-base font-bold text-amber-500">품목</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><AlertOctagon size={14}/> {t.kpiOutOfStock}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{stats.outOfStock} <span className="text-base font-bold text-rose-500">품목</span></p>
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-slate-300 flex items-center gap-1.5 mb-2 relative z-10"><DollarSign size={14}/> {t.kpiTotalValue}</p>
          <p className="text-2xl font-black text-white relative z-10 truncate">{formatMoney(stats.totalValue)}</p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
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
            <div className="relative flex-1 lg:flex-none">
              <select value={filterCat} onChange={e => setFilterCat(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer">
                <option value="All">{t.catAll}</option>
                <option disabled>──────────</option>
                <option value="MECHANICAL">{t.catMechanical}</option>
                <option value="ELECTRICAL">{t.catElectrical}</option>
                <option value="CONSUMABLE">{t.catConsumable}</option>
              </select>
              <Layers size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
            </div>

            <div className="relative flex-1 lg:flex-none">
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer">
                <option value="All">{t.filterAll}</option>
                <option value="WARNING">{t.filterWarning}</option>
              </select>
              <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1250px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colPartId}</th>
                <th className="p-4 w-32">{t.colCategory}</th>
                <th className="p-4 w-[280px]">{t.colName}</th>
                {/* 💡 분리된 현재 재고 및 부품 구입량 헤더 */}
                <th className="p-4 text-center w-28">{t.colCurStock}</th>
                <th className="p-4 text-center w-32">{t.colPurchaseQty}</th>
                <th className="p-4 text-right w-40">{t.colPrice}</th>
                <th className="p-4 text-center w-36">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-56">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const ui = getStatusUI(item.status);
                const StatusIcon = ui.icon;

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50">
                    <td className="p-4 pl-6">
                      <p className="font-black text-indigo-600">{item.partCode}</p>
                    </td>

                    <td className="p-4">
                      <span className={`inline-block px-2.5 py-1 text-[10px] font-black rounded-md
                        ${item.category === 'MECHANICAL' ? 'bg-slate-200 text-slate-700' : item.category === 'ELECTRICAL' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                        {getCatName(item.category)}
                      </span>
                    </td>
                    
                    <td className="p-4">
                      <p className="font-black text-slate-900 truncate">{item.partName}</p>
                      <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-slate-500">
                        <Archive size={10} className="text-slate-400"/> {item.location}
                      </div>
                    </td>
                    
                    {/* 💡 현재 재고 영역 */}
                    <td className="p-4 text-center">
                      <span className={`text-sm font-black ${item.status === 'NORMAL' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {item.currentStock.toLocaleString()}
                      </span>
                    </td>

                    {/* 💡 구입량 (안전재고) 수기 입력 영역 */}
                    <td className="p-4 text-center">
                      <input 
                        type="number" 
                        min="0"
                        value={item.purchaseQty}
                        onChange={(e) => handleUpdatePurchaseQty(item.id, Number(e.target.value))}
                        className="w-16 px-2 py-1 bg-white border border-slate-300 rounded text-xs font-bold text-center text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors hover:bg-slate-50"
                        title="이 수치 이하로 떨어지면 재고 부족(Low Stock)으로 표시됩니다."
                      />
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex flex-col items-end">
                        <span className="text-xs font-bold text-slate-500">{formatMoney(item.unitPrice)}</span>
                        <span className="text-[11px] font-black text-slate-800 mt-0.5 bg-slate-100 px-2 py-0.5 rounded">
                          {formatMoney(item.currentStock * item.unitPrice)}
                        </span>
                      </div>
                    </td>
                    
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center gap-1.5">
                        <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider border w-24 shadow-sm ${ui.bg} ${ui.text} ${ui.border}`}>
                          <StatusIcon size={12}/> {ui.label}
                        </span>
                        {item.prStatus === 'PENDING' && (
                          <span className="text-[9px] font-black bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded animate-pulse border border-indigo-200">
                            {t.statusReqPending}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="p-4 text-center pr-6">
                      <div className="flex flex-wrap gap-2 justify-center">
                        <button 
                          onClick={() => setTxModal({ isOpen: true, type: 'IN', part: item })}
                          className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-[11px] font-black shadow-sm transition-colors"
                        >
                          <ArrowDownToLine size={12}/> {t.btnInbound}
                        </button>
                        <button 
                          onClick={() => setTxModal({ isOpen: true, type: 'OUT', part: item })}
                          className="flex items-center gap-1 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-[11px] font-black shadow-sm transition-colors"
                        >
                          <ArrowUpFromLine size={12}/> {t.btnOutbound}
                        </button>

                        {(item.status === 'LOW_STOCK' || item.status === 'OUT_OF_STOCK') && item.prStatus === 'NONE' && (
                          <button 
                            onClick={() => setPrModal({ isOpen: true, part: item })}
                            className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors w-full justify-center"
                          >
                            <FileText size={12}/> {t.btnPurchaseReq}
                          </button>
                        )}

                        {item.prStatus === 'PENDING' && (
                          <button 
                            onClick={() => handleApprovePr(item.id)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors w-full justify-center"
                          >
                            <Stamp size={12}/> {t.btnApprove}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              
              {processedData.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-16 text-center">
                    <p className="font-black text-lg text-slate-400">조회된 부품이 없습니다.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 신규 예비부품 등록 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:hidden p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Settings2 size={20} className="text-indigo-300"/>
                <h2 className="text-lg font-black">{t.modalNewTitle}</h2>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors">
                <X size={20} className="text-indigo-200 hover:text-white"/>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4 bg-slate-50 overflow-y-auto max-h-[70vh]">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblPartName}</label>
                <input 
                  type="text" 
                  placeholder="부품명을 입력하면 코드가 자동 생성됩니다."
                  value={newPart.partName} 
                  onChange={handlePartNameChange} 
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblPartCode}</label>
                  <input 
                    type="text" 
                    value={newPart.partCode} 
                    onChange={e => setNewPart({...newPart, partCode: e.target.value})} 
                    className="w-full px-3 py-2 bg-indigo-50 border border-indigo-200 rounded-lg text-sm font-black text-indigo-700 focus:outline-none focus:border-indigo-500" 
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.colCategory}</label>
                  <select value={newPart.category} onChange={e => setNewPart({...newPart, category: e.target.value as PartCategory})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 cursor-pointer">
                    <option value="MECHANICAL">{t.catMechanical}</option>
                    <option value="ELECTRICAL">{t.catElectrical}</option>
                    <option value="CONSUMABLE">{t.catConsumable}</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblLocation}</label>
                  <input type="text" placeholder="예: Rack A-01-01" value={newPart.location} onChange={e => setNewPart({...newPart, location: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-200">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblCurStock}</label>
                  <input type="number" value={newPart.currentStock} onChange={e => setNewPart({...newPart, currentStock: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-black text-slate-600 leading-tight">{t.lblPurchaseQty}</label>
                  <input type="number" value={newPart.purchaseQty} onChange={e => setNewPart({...newPart, purchaseQty: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblUnitPrice}</label>
                  <input type="number" value={newPart.unitPrice} onChange={e => setNewPart({...newPart, unitPrice: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSaveNewPart} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2">
                <CheckCircle size={16}/> {t.btnNewPart}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 입고 / 출고 처리 모달 */}
      {txModal.isOpen && txModal.part && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:hidden p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className={`${txModal.type === 'IN' ? 'bg-emerald-600' : 'bg-rose-600'} text-white px-6 py-4 flex justify-between items-center`}>
              <div className="flex items-center gap-2">
                {txModal.type === 'IN' ? <ArrowDownToLine size={20}/> : <ArrowUpFromLine size={20}/>}
                <h2 className="text-lg font-black">{txModal.type === 'IN' ? t.modalInTitle : t.modalOutTitle}</h2>
              </div>
              <button onClick={() => setTxModal({ isOpen: false, type: 'IN', part: null })} className="hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                <X size={20}/>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4 bg-slate-50">
              <div className="bg-white p-4 border border-slate-200 rounded-xl">
                <p className="font-black text-slate-900 text-lg">{txModal.part.partName}</p>
                <div className="flex gap-4 mt-2 text-sm font-bold text-slate-500">
                  <span>코드: {txModal.part.partCode}</span>
                  <span>위치: {txModal.part.location}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-xs font-black text-slate-400">현재 재고</span>
                  <span className="text-xl font-black text-indigo-600">{txModal.part.currentStock.toLocaleString()} <span className="text-sm">EA</span></span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 mt-2">
                <label className="text-xs font-black text-slate-600">{t.lblQty}</label>
                <input type="number" min="1" value={txData.qty} onChange={e => setTxData({...txData, qty: Number(e.target.value)})} className={`w-full px-3 py-3 bg-white border-2 rounded-lg text-lg font-black focus:outline-none ${txModal.type === 'IN' ? 'border-emerald-200 focus:border-emerald-500 text-emerald-700' : 'border-rose-200 focus:border-rose-500 text-rose-700'}`} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblWorker}</label>
                <input type="text" value={txData.worker} onChange={e => setTxData({...txData, worker: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-slate-500" />
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblNote}</label>
                <input type="text" value={txData.note} onChange={e => setTxData({...txData, note: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-slate-500" />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setTxModal({ isOpen: false, type: 'IN', part: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSubmitTx} className={`px-5 py-2.5 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2 ${txModal.type === 'IN' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'}`}>
                <CheckCircle size={16}/> {t.btnSubmit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 구매 요청 기안 모달 */}
      {prModal.isOpen && prModal.part && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:hidden p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FileText size={20} className="text-indigo-300"/>
                <h2 className="text-lg font-black">{t.modalPrTitle}</h2>
              </div>
              <button onClick={() => setPrModal({ isOpen: false, part: null })} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors">
                <X size={20} className="text-indigo-200 hover:text-white"/>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4 bg-slate-50">
              <div className="bg-white p-4 border border-slate-200 rounded-xl">
                <p className="font-black text-slate-900 text-lg">{prModal.part.partName}</p>
                <div className="flex gap-4 mt-2 text-sm font-bold text-slate-500">
                  <span>현재 재고: <span className="text-rose-600">{prModal.part.currentStock} EA</span></span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 mt-2">
                <label className="text-xs font-black text-slate-600">{t.lblPrQty}</label>
                <input 
                  type="number" 
                  value={prModal.part.purchaseQty} 
                  disabled
                  className="w-full px-3 py-3 bg-slate-100 border border-slate-200 rounded-lg text-lg font-black text-slate-500 cursor-not-allowed" 
                />
                <p className="text-[10px] font-bold text-indigo-500">💡 설정된 '부품 구입량' 기준으로 기안이 작성됩니다.</p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblPrReason}</label>
                <textarea 
                  rows={3}
                  value={prReason} 
                  onChange={e => setPrReason(e.target.value)} 
                  placeholder="예: 예방 보전 및 재고 소진으로 인한 구매 요청"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 resize-none" 
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setPrModal({ isOpen: false, part: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSubmitPr} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2">
                <CheckCircle size={16}/> {t.btnSubmitPr}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}