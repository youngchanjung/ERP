import React, { useState, useMemo } from 'react';
import { 
  Truck, Search, Download, MapPin, 
  CheckCircle, Clock, Navigation, 
  CreditCard, DollarSign, FileText, 
  AlertTriangle, Filter, Calculator
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '물류 및 물동량 정산 관리', desc: '제품 출하부터 도착까지의 물류 현황을 관제하고 운송비 정산을 통합 관리합니다.',
    searchPlaceholder: '출하 번호, 고객사, 도착지 또는 운송사 검색',
    btnExport: '정산 내역 다운로드', btnSettle: '일괄 정산 처리',
    
    // Summary Cards
    summaryInTransit: '현재 배송 중', summaryDelivered: '당월 배송 완료', 
    summaryTotalCost: '당월 누적 운송비', summaryPendingCost: '미정산 운송비',
    
    // Table Columns
    colShipId: '출하/배송 번호', colCustomer: '고객사 및 도착지', colCarrier: '운송 정보 (운송사/차량)', 
    colDate: '출발/도착 일자', colShipStatus: '물류 상태', colCost: '운송비 (Freight Cost)', colSettleStatus: '정산 상태',
    
    // Badges & Statuses
    shipPending: '배송 준비', shipInTransit: '이동 중', shipDelivered: '도착 완료',
    settlePending: '미정산', settleCompleted: '정산 완료',
    
    // Filters & Alerts
    filterAll: '전체 보기',
    emptySearch: '조회된 물류/정산 내역이 없습니다.',
    alertSettle: '선택된 항목의 운송비 정산 처리가 완료되었습니다.',
    alertNoData: '다운로드할 데이터가 없습니다.',
    csvHeaders: '출하번호,고객사,도착지,운송사,차량번호,출발일,도착일,물류상태,정산상태,운송비,통화'
  },
  EN: { 
    title: 'Logistics & Freight Settlement', desc: 'Monitor logistics from shipment to delivery and manage freight cost settlements.',
    searchPlaceholder: 'Search shipment no, customer, destination or carrier',
    btnExport: 'Export Settlement', btnSettle: 'Batch Settle',
    
    summaryInTransit: 'Currently in Transit', summaryDelivered: 'Delivered (This Month)', 
    summaryTotalCost: 'Total Freight (Month)', summaryPendingCost: 'Pending Settlement',
    
    colShipId: 'Shipment No.', colCustomer: 'Customer & Destination', colCarrier: 'Carrier Info', 
    colDate: 'Dep/Arr Date', colShipStatus: 'Logistics Status', colCost: 'Freight Cost', colSettleStatus: 'Settlement',
    
    shipPending: 'Pending', shipInTransit: 'In Transit', shipDelivered: 'Delivered',
    settlePending: 'Unsettled', settleCompleted: 'Settled',
    
    filterAll: 'Show All',
    emptySearch: 'No logistics or settlement records found.',
    alertSettle: 'Freight settlement for selected items has been completed.',
    alertNoData: 'No data to download.',
    csvHeaders: 'ShipmentNo,Customer,Destination,Carrier,VehicleNo,DepartDate,ArriveDate,ShipStatus,SettleStatus,Cost,Currency'
  },
  VN: { 
    title: 'Hậu cần & Quyết toán Vận chuyển', desc: 'Theo dõi hậu cần từ khi giao hàng đến khi nhận và quản lý quyết toán chi phí vận chuyển.',
    searchPlaceholder: 'Tìm số lô hàng, khách hàng, điểm đến hoặc nhà vận chuyển',
    btnExport: 'Xuất Quyết toán', btnSettle: 'Quyết toán Hàng loạt',
    
    summaryInTransit: 'Đang vận chuyển', summaryDelivered: 'Đã giao (Tháng này)', 
    summaryTotalCost: 'Tổng phí VC (Tháng)', summaryPendingCost: 'Chờ Quyết toán',
    
    colShipId: 'Số Lô hàng', colCustomer: 'Khách hàng & Điểm đến', colCarrier: 'Thông tin Vận chuyển', 
    colDate: 'Ngày đi/đến', colShipStatus: 'Trạng thái', colCost: 'Phí Vận chuyển', colSettleStatus: 'Quyết toán',
    
    shipPending: 'Chờ xử lý', shipInTransit: 'Đang giao', shipDelivered: 'Đã giao',
    settlePending: 'Chưa thanh toán', settleCompleted: 'Đã thanh toán',
    
    filterAll: 'Xem tất cả',
    emptySearch: 'Không tìm thấy hồ sơ hậu cần hoặc quyết toán nào.',
    alertSettle: 'Đã hoàn tất quyết toán chi phí vận chuyển cho các mục đã chọn.',
    alertNoData: 'Không có dữ liệu để tải xuống.',
    csvHeaders: 'MaDonHang,KhachHang,DiemDen,NhaVanChuyen,BienSo,NgayDi,NgayDen,TrangThaiVanChuyen,TrangThaiThanhToan,PhiVanChuyen,TienTe'
  }
};

type ShipStatus = '배송 준비' | '이동 중' | '도착 완료';
type SettleStatus = '미정산' | '정산 완료';
type FilterStatus = 'All' | 'Unsettled' | 'Settled' | 'Pending' | 'InTransit' | 'Delivered';

interface LogisticsRecord {
  id: string;
  customer: string;
  destination: string;
  carrier: string;
  vehicleNo: string;
  departDate: string;
  arriveDate: string | null;
  shipStatus: ShipStatus;
  settleStatus: SettleStatus;
  cost: number;
  currency: string;
}

const mockLogisticsData: LogisticsRecord[] = [
  { id: 'SHP-202605-001', customer: '(주)삼성전자', destination: '수원사업장 3물류센터', carrier: 'CJ대한통운', vehicleNo: '경기80바 1234', departDate: '2026-05-20', arriveDate: '2026-05-20', shipStatus: '도착 완료', settleStatus: '정산 완료', cost: 450000, currency: 'KRW' },
  { id: 'SHP-202605-002', customer: 'LG에너지솔루션', destination: '오창공장 제2도크', carrier: '로젠택배 (기업물류)', vehicleNo: '충북99사 5678', departDate: '2026-05-21', arriveDate: null, shipStatus: '이동 중', settleStatus: '미정산', cost: 680000, currency: 'KRW' },
  { id: 'SHP-202605-003', customer: 'Vina Steel Co.', destination: 'Hai Phong Port, Vietnam', carrier: 'KCTC Vina', vehicleNo: '29C-123.45', departDate: '2026-05-18', arriveDate: '2026-05-21', shipStatus: '도착 완료', settleStatus: '미정산', cost: 2500, currency: 'USD' },
  { id: 'SHP-202605-004', customer: '(주)에코프로', destination: '포항 영일만산단', carrier: '현대글로비스', vehicleNo: '경북77아 9012', departDate: '2026-05-22', arriveDate: null, shipStatus: '배송 준비', settleStatus: '미정산', cost: 520000, currency: 'KRW' },
  { id: 'SHP-202605-005', customer: '현대자동차', destination: '울산공장 조립3부', carrier: 'CJ대한통운', vehicleNo: '울산11가 3344', departDate: '2026-05-15', arriveDate: '2026-05-15', shipStatus: '도착 완료', settleStatus: '정산 완료', cost: 850000, currency: 'KRW' },
];

export default function Logistics({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('All');
  const [records, setRecords] = useState<LogisticsRecord[]>(mockLogisticsData);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // 💡 검색 및 상태 필터링 동시 적용
  const filteredData = useMemo(() => {
    return records.filter(item => {
      // 1. 텍스트 검색 확인
      const matchSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.carrier.toLowerCase().includes(searchTerm.toLowerCase());
      
      // 2. 상태 필터 확인
      let matchFilter = true;
      if (filterStatus === 'Unsettled') matchFilter = item.settleStatus === '미정산';
      else if (filterStatus === 'Settled') matchFilter = item.settleStatus === '정산 완료';
      else if (filterStatus === 'Pending') matchFilter = item.shipStatus === '배송 준비';
      else if (filterStatus === 'InTransit') matchFilter = item.shipStatus === '이동 중';
      else if (filterStatus === 'Delivered') matchFilter = item.shipStatus === '도착 완료';

      return matchSearch && matchFilter;
    });
  }, [searchTerm, filterStatus, records]);

  // 통계 계산
  const stats = useMemo(() => {
    let inTransit = 0;
    let delivered = 0;
    let totalCostKrw = 0;
    let pendingCostKrw = 0; 

    records.forEach(item => {
      if (item.shipStatus === '이동 중') inTransit++;
      if (item.shipStatus === '도착 완료') delivered++;
      
      const costValue = item.currency === 'USD' ? item.cost * 1350 : item.cost;
      totalCostKrw += costValue;
      if (item.settleStatus === '미정산') pendingCostKrw += costValue;
    });

    return { inTransit, delivered, totalCostKrw, pendingCostKrw };
  }, [records]);

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredData.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredData.map(i => i.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const handleSettle = () => {
    if (selectedIds.size === 0) return alert("정산할 항목을 선택해주세요.");
    
    setRecords(records.map(rec => {
      if (selectedIds.has(rec.id) && rec.settleStatus === '미정산') {
        return { ...rec, settleStatus: '정산 완료' };
      }
      return rec;
    }));
    setSelectedIds(new Set());
    alert(t.alertSettle);
  };

  // 💡 탐색기 기반 엑셀(CSV) 다운로드 기능
  const handleExport = async () => {
    // 체크된 항목이 있으면 체크된 것만, 없으면 현재 필터링된 목록 전체를 다운로드
    const dataToExport = selectedIds.size > 0 
      ? filteredData.filter(item => selectedIds.has(item.id)) 
      : filteredData;

    if (dataToExport.length === 0) return alert(t.alertNoData);

    let csvContent = '\uFEFF'; // 한글 깨짐 방지 BOM
    csvContent += `${t.csvHeaders}\n`;

    dataToExport.forEach(item => {
      csvContent += `"${item.id}","${item.customer}","${item.destination}","${item.carrier}","${item.vehicleNo}","${item.departDate}","${item.arriveDate || ''}","${item.shipStatus}","${item.settleStatus}",${item.cost},"${item.currency}"\n`;
    });

    const exportFileName = `Logistics_Settlement_${new Date().toISOString().split('T')[0]}.csv`;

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

  const formatMoney = (val: number, currency: string) => {
    if (currency === 'USD') return `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (currency === 'VND') return `${Math.round(val).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Truck size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {/* 💡 정산 내역 다운로드 버튼에 handleExport 연결 */}
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={handleSettle} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Calculator size={16}/> {t.btnSettle}
          </button>
        </div>
      </div>

      {/* Logistics Status Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-indigo-300 group">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Navigation size={14} className="text-indigo-400"/> {t.summaryInTransit}</p>
          <p className="text-3xl font-black text-slate-800 group-hover:text-indigo-700 transition-colors">{stats.inTransit} <span className="text-base font-bold text-slate-500">건</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-emerald-300">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><CheckCircle size={14} className="text-emerald-500"/> {t.summaryDelivered}</p>
          <p className="text-3xl font-black text-slate-800">{stats.delivered} <span className="text-base font-bold text-slate-500">건</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><DollarSign size={14} className="text-slate-500"/> {t.summaryTotalCost}</p>
          <p className="text-2xl font-black text-slate-800">{formatMoney(stats.totalCostKrw, 'KRW')}</p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden transition-all">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><AlertTriangle size={14}/> {t.summaryPendingCost}</p>
          <p className="text-2xl font-black text-rose-700 relative z-10">{formatMoney(stats.pendingCostKrw, 'KRW')}</p>
        </div>
      </div>

      {/* Main Content Area (Table) */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Toolbar (Sticky) */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 rounded-t-2xl flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-10">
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
          
          {/* 💡 상태 필터 활성화 (드롭다운 Select) */}
          <div className="relative">
            <select 
              value={filterStatus} 
              onChange={e => setFilterStatus(e.target.value as FilterStatus)}
              className="appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-50 shadow-sm transition-colors focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="All">{t.filterAll}</option>
              <option value="Unsettled">{t.settlePending}</option>
              <option value="Settled">{t.settleCompleted}</option>
              <option disabled>──────────</option>
              <option value="Pending">{t.shipPending}</option>
              <option value="InTransit">{t.shipInTransit}</option>
              <option value="Delivered">{t.shipDelivered}</option>
            </select>
            <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
          </div>
        </div>

        {/* Table Content (전체 스크롤 대응) */}
        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-5 pl-6 w-12 text-center">
                  <input type="checkbox" checked={selectedIds.size === filteredData.length && filteredData.length > 0} onChange={toggleSelectAll} className="w-4 h-4 accent-indigo-600 rounded cursor-pointer" />
                </th>
                <th className="p-5">{t.colShipId}</th>
                <th className="p-5">{t.colCustomer}</th>
                <th className="p-5">{t.colCarrier}</th>
                <th className="p-5">{t.colDate}</th>
                <th className="p-5 text-center">{t.colShipStatus}</th>
                <th className="p-5 text-right">{t.colCost}</th>
                <th className="p-5 text-center pr-6">{t.colSettleStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item) => {
                const isSelected = selectedIds.has(item.id);
                
                // 물류 상태 렌더링
                let shipBadgeColor = '';
                let ShipIcon = Clock;
                let shipLabel = '';
                
                if (item.shipStatus === '배송 준비') { shipBadgeColor = 'bg-slate-100 text-slate-600 border-slate-200'; ShipIcon = Clock; shipLabel = t.shipPending; }
                else if (item.shipStatus === '이동 중') { shipBadgeColor = 'bg-indigo-100 text-indigo-700 border-indigo-200 animate-pulse'; ShipIcon = Navigation; shipLabel = t.shipInTransit; }
                else { shipBadgeColor = 'bg-emerald-100 text-emerald-700 border-emerald-200'; ShipIcon = CheckCircle; shipLabel = t.shipDelivered; }

                // 정산 상태 렌더링
                const isSettled = item.settleStatus === '정산 완료';
                const settleLabel = isSettled ? t.settleCompleted : t.settlePending;

                return (
                  <tr key={item.id} className={`transition-colors group hover:bg-slate-50 ${isSelected ? 'bg-indigo-50/30' : ''}`}>
                    <td className="p-5 pl-6 text-center">
                      <input type="checkbox" checked={isSelected} onChange={() => toggleSelect(item.id)} className="w-4 h-4 accent-indigo-600 rounded cursor-pointer" />
                    </td>
                    
                    {/* 출하 번호 */}
                    <td className="p-5">
                      <div className="flex items-center gap-2">
                        <FileText size={16} className="text-slate-400 shrink-0"/>
                        <span className="font-black text-slate-900">{item.id}</span>
                      </div>
                    </td>
                    
                    {/* 고객사 및 목적지 */}
                    <td className="p-5">
                      <p className="font-black text-slate-800">{item.customer}</p>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mt-1">
                        <MapPin size={12} className="text-indigo-400 shrink-0"/>
                        <span className="truncate max-w-[200px]">{item.destination}</span>
                      </div>
                    </td>
                    
                    {/* 운송사 정보 */}
                    <td className="p-5">
                      <p className="font-bold text-slate-700 flex items-center gap-1.5"><Truck size={14} className="text-slate-400"/> {item.carrier}</p>
                      <p className="text-xs font-bold text-slate-500 mt-1 pl-5">{item.vehicleNo}</p>
                    </td>
                    
                    {/* 일정 */}
                    <td className="p-5">
                      <div className="flex flex-col gap-1 text-xs font-bold">
                        <p className="text-slate-600">출발: {item.departDate}</p>
                        <p className={item.arriveDate ? "text-emerald-600" : "text-slate-400"}>
                          도착: {item.arriveDate || '미도착'}
                        </p>
                      </div>
                    </td>
                    
                    {/* 물류 배송 상태 */}
                    <td className="p-5 text-center">
                      <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black tracking-wider border w-28 shadow-sm ${shipBadgeColor}`}>
                        <ShipIcon size={12}/> {shipLabel}
                      </span>
                    </td>
                    
                    {/* 운송비 금액 */}
                    <td className="p-5 text-right">
                      <p className="font-black text-slate-900 text-base">{formatMoney(item.cost, item.currency)}</p>
                    </td>

                    {/* 정산 상태 */}
                    <td className="p-5 text-center pr-6">
                      <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider w-24
                        ${isSettled ? 'bg-slate-100 text-slate-500' : 'bg-rose-50 text-rose-600 border border-rose-200'}`}>
                        {isSettled ? <CheckCircle size={12}/> : <CreditCard size={12}/>}
                        {settleLabel}
                      </span>
                    </td>
                  </tr>
                );
              })}
              
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <Truck size={48} className="mb-4 opacity-20"/>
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