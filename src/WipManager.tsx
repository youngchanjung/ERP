import React, { useState, useMemo } from 'react';
import { 
  Activity, Search, Download, ArrowRight, 
  Clock, AlertTriangle, PlayCircle, PauseCircle,
  Layers, Package, FastForward, CheckCircle2,
  RefreshCw, Filter, Calculator, Printer, DollarSign
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '생산 재공품 관리 (WIP)', desc: '공정별 재공품 현황을 추적하고 이동평균법 기반의 재공 금액을 산출 및 관리합니다.',
    searchPlaceholder: '작업지시 번호, 품목명, 공정명 검색',
    btnExport: 'WIP 현황 다운로드', btnRefresh: '실시간 동기화', btnPrint: '금액 보고서 인쇄',
    
    sumTotalWip: '총 재공품 수량', sumLots: '진행 중인 LOT', sumStagnant: '장기 체공 (정체)', sumTotalValue: '총 재공 금액 (이동평균)',
    
    colWoId: '작업지시 / LOT', colItem: '품목 정보', colProcess: '현재 공정 (Routing)', 
    colQty: '수량 (양품/불량)', colAging: '체공 시간', colStatus: '상태', 
    colUnitCost: '단가 (이동평균)', colTotalValue: '재공 금액', colAction: '공정 이동',
    
    statusInProcess: '진행 중', statusStagnant: '공정 정체', statusHold: '보류 (Hold)', filterAll: '전체 상태',
    
    btnMoveNext: '다음 공정', btnHold: '보류 설정',
    
    alertMove: '해당 LOT를 다음 공정으로 이동 처리합니다.',
    alertNoData: '다운로드할 데이터가 없습니다.',
    emptySearch: '조회된 재공품(WIP) 내역이 없습니다.',
    csvHeaders: '작업지시,LOT번호,품목코드,품목명,현재공정,다음공정,양품수량,불량수량,체공시간,상태,이동평균단가,재공금액',
    
    reportTitle: '재공품(WIP) 금액 산출 보고서 [이동평균법 적용]'
  },
  EN: { 
    title: 'WIP Management', desc: 'Track WIP status and calculate WIP value based on moving average method.',
    searchPlaceholder: 'Search WO No., Item, Process',
    btnExport: 'Export WIP', btnRefresh: 'Live Sync', btnPrint: 'Print Val Report',
    
    sumTotalWip: 'Total WIP Qty', sumLots: 'Active LOTs', sumStagnant: 'Stagnant', sumTotalValue: 'Total WIP Value (Moving Avg)',
    
    colWoId: 'WO / LOT No.', colItem: 'Item Info', colProcess: 'Current Process', 
    colQty: 'Qty (Good/Defect)', colAging: 'Aging Time', colStatus: 'Status', 
    colUnitCost: 'Unit Cost (Avg)', colTotalValue: 'Total Value', colAction: 'Move',
    
    statusInProcess: 'In Process', statusStagnant: 'Stagnant', statusHold: 'On Hold', filterAll: 'All Status',
    
    btnMoveNext: 'Move Next', btnHold: 'Set Hold',
    
    alertMove: 'Moving this LOT to the next routing process.',
    alertNoData: 'No data to download.',
    emptySearch: 'No WIP records found.',
    csvHeaders: 'WorkOrder,LOT,ItemCode,ItemName,CurrentProcess,NextProcess,GoodQty,DefectQty,AgingHours,Status,AvgUnitCost,TotalValue',
    
    reportTitle: 'Work In Process (WIP) Valuation Report [Moving Average]'
  },
  VN: { 
    title: 'Quản lý Bán thành phẩm (WIP)', desc: 'Theo dõi WIP và tính toán giá trị dựa trên phương pháp bình quân gia quyền.',
    searchPlaceholder: 'Tìm số Lệnh SX, Mặt hàng, Công đoạn',
    btnExport: 'Xuất WIP', btnRefresh: 'Đồng bộ Trực tiếp', btnPrint: 'In Báo cáo Giá trị',
    
    sumTotalWip: 'Tổng SL WIP', sumLots: 'LOT đang chạy', sumStagnant: 'Ứ đọng', sumTotalValue: 'Tổng Giá trị WIP (Bình quân)',
    
    colWoId: 'Số Lệnh SX / LOT', colItem: 'Thông tin Mặt hàng', colProcess: 'Công đoạn Hiện tại', 
    colQty: 'SL (Tốt/Lỗi)', colAging: 'Thời gian Chờ', colStatus: 'Trạng thái', 
    colUnitCost: 'Đơn giá (BQ)', colTotalValue: 'Tổng Giá trị', colAction: 'Chuyển',
    
    statusInProcess: 'Đang xử lý', statusStagnant: 'Ứ đọng', statusHold: 'Tạm giữ', filterAll: 'Tất cả Trạng thái',
    
    btnMoveNext: 'Tiếp theo', btnHold: 'Giữ lại',
    
    alertMove: 'Chuyển LOT này sang công đoạn tiếp theo.',
    alertNoData: 'Không có dữ liệu để tải xuống.',
    emptySearch: 'Không tìm thấy hồ sơ WIP nào.',
    csvHeaders: 'MaDonHang,LOT,MaMatHang,TenMatHang,CongDoanHienTai,CongDoanTiepTheo,SLTot,SLLoi,ThoiGianCho,TrangThai,DonGiaBQ,TongGiaTri',
    
    reportTitle: 'Báo cáo Định giá Bán thành phẩm (WIP) [Bình quân gia quyền]'
  }
};

type WipStatus = 'IN_PROCESS' | 'STAGNANT' | 'HOLD';
type FilterStatus = 'All' | 'IN_PROCESS' | 'STAGNANT' | 'HOLD';

interface WipRecord {
  id: string;
  lotNo: string;
  itemCode: string;
  itemName: string;
  currentProcess: string;
  nextProcess: string;
  goodQty: number;
  defectQty: number;
  agingHours: number;
  status: WipStatus;
  unitCost: number; // 💡 이동평균단가
}

// 💡 데모 데이터 (이동평균단가 추가)
const mockWipData: WipRecord[] = [
  { id: 'WO-2605-001', lotNo: 'LOT-A-101', itemCode: 'PCB-MAIN-A', itemName: '메인보드 PCB ASSY', currentProcess: 'SMT 마운트', nextProcess: 'Reflow (리플로우)', goodQty: 1200, defectQty: 2, agingHours: 1.5, status: 'IN_PROCESS', unitCost: 45000 },
  { id: 'WO-2605-002', lotNo: 'LOT-A-102', itemCode: 'CTRL-BOX-01', itemName: '제어반 컨트롤러', currentProcess: '외관 검사', nextProcess: '포장 대기', goodQty: 450, defectQty: 15, agingHours: 28.5, status: 'STAGNANT', unitCost: 125000 },
  { id: 'WO-2605-003', lotNo: 'LOT-B-201', itemCode: 'MTR-DRV-02', itemName: '모터 드라이버 모듈', currentProcess: '조립 1공정', nextProcess: '조립 2공정', goodQty: 800, defectQty: 0, agingHours: 4.2, status: 'IN_PROCESS', unitCost: 85000 },
  { id: 'WO-2605-004', lotNo: 'LOT-C-305', itemCode: 'PKG-SET-05', itemName: '수출용 포장 세트', currentProcess: '자재 대기', nextProcess: '1차 포장', goodQty: 2000, defectQty: 0, agingHours: 72.0, status: 'HOLD', unitCost: 12000 },
  { id: 'WO-2605-005', lotNo: 'LOT-A-105', itemCode: 'PCB-SUB-B', itemName: '서브보드 PCB ASSY', currentProcess: 'Reflow (리플로우)', nextProcess: 'AOI 검사', goodQty: 3000, defectQty: 12, agingHours: 0.5, status: 'IN_PROCESS', unitCost: 32000 },
];

export default function WipManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('All');
  const [wipList, setWipList] = useState<WipRecord[]>(mockWipData);
  const [isSyncing, setIsSyncing] = useState(false);

  // 💡 1. 텍스트 검색 및 상태 필터링 동시 적용
  const filteredData = useMemo(() => {
    return wipList.filter(item => {
      const matchSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.lotNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.currentProcess.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchFilter = filterStatus === 'All' || item.status === filterStatus;
      return matchSearch && matchFilter;
    });
  }, [searchTerm, filterStatus, wipList]);

  // 💡 2. 통계 및 재공 금액(이동평균) 계산
  const stats = useMemo(() => {
    let totalQty = 0;
    let stagnantCount = 0;
    let totalValue = 0;

    filteredData.forEach(item => {
      totalQty += item.goodQty;
      totalValue += (item.goodQty * item.unitCost); // 재공 금액 = 수량 * 이동평균단가
      if (item.status === 'STAGNANT') stagnantCount++;
    });

    return { totalLots: filteredData.length, totalQty, stagnantCount, totalValue };
  }, [filteredData]);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 800);
  };

  const handleMoveNext = (id: string) => {
    alert(t.alertMove);
    setWipList(wipList.filter(wip => wip.id !== id));
  };

  // 💡 3. 탐색기를 이용한 CSV 다운로드
  const handleExport = async () => {
    if (filteredData.length === 0) return alert(t.alertNoData);

    let csvContent = '\uFEFF'; // BOM
    csvContent += `${t.csvHeaders}\n`;

    filteredData.forEach(item => {
      const totalCost = item.goodQty * item.unitCost;
      csvContent += `"${item.id}","${item.lotNo}","${item.itemCode}","${item.itemName}","${item.currentProcess}","${item.nextProcess}",${item.goodQty},${item.defectQty},${item.agingHours},"${item.status}",${item.unitCost},${totalCost}\n`;
    });

    const exportFileName = `WIP_Status_Report_${new Date().toISOString().split('T')[0]}.csv`;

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

  // 💡 4. 보고서 인쇄 뷰 호출
  const handlePrint = () => {
    window.print();
  };

  const formatMoney = (val: number) => {
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800 print:bg-white print:p-0 print:m-0">
      
      {/* 💡 [보고서 출력용 히든 헤더] (인쇄시에만 보임) */}
      <div className="hidden print:block mb-8 text-center border-b-2 border-slate-800 pb-4">
        <h1 className="text-3xl font-black text-slate-900 tracking-tighter mb-2">{t.reportTitle}</h1>
        <p className="text-sm font-bold text-slate-600">출력일자: {new Date().toLocaleString('ko-KR')} | 인쇄자: 최고관리자(Admin)</p>
        <div className="flex justify-end mt-4">
          <table className="border-collapse border border-slate-800 text-xs font-bold text-center">
            <tbody>
              <tr><td className="border border-slate-800 px-4 py-1 bg-slate-100">작성</td><td className="border border-slate-800 px-4 py-1 bg-slate-100">검토</td><td className="border border-slate-800 px-4 py-1 bg-slate-100">승인</td></tr>
              <tr><td className="border border-slate-800 px-4 py-6 w-16"></td><td className="border border-slate-800 px-4 py-6 w-16"></td><td className="border border-slate-800 px-4 py-6 w-16"></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Activity size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleSync} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <RefreshCw size={16} className={isSyncing ? "animate-spin text-indigo-500" : ""}/>
          </button>
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={handlePrint} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Printer size={16}/> {t.btnPrint}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:grid-cols-4 print:gap-4 print:mb-6">
        <div className="bg-white p-6 print:p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Layers size={14} className="text-indigo-400 print:text-slate-600"/> {t.sumLots}</p>
          <p className="text-3xl print:text-2xl font-black text-slate-800">{stats.totalLots} <span className="text-base font-bold text-slate-500">LOT</span></p>
        </div>
        <div className="bg-white p-6 print:p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Package size={14} className="text-emerald-500 print:text-slate-600"/> {t.sumTotalWip}</p>
          <p className="text-3xl print:text-2xl font-black text-slate-800">{stats.totalQty.toLocaleString()} <span className="text-base font-bold text-slate-500">EA</span></p>
        </div>
        <div className="bg-white p-6 print:p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2 relative z-10"><AlertTriangle size={14} className="text-rose-500 print:text-slate-600"/> {t.sumStagnant}</p>
          <p className="text-3xl print:text-2xl font-black text-rose-600 print:text-slate-800 relative z-10">{stats.stagnantCount} <span className="text-base font-bold text-rose-400">건</span></p>
        </div>
        <div className="bg-indigo-50 print:bg-white p-6 print:p-4 rounded-2xl border border-indigo-200 print:border-slate-800 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-indigo-600 print:text-slate-800 flex items-center gap-1.5 mb-2 relative z-10"><Calculator size={14}/> {t.sumTotalValue}</p>
          <p className="text-2xl print:text-xl font-black text-indigo-700 print:text-slate-900 relative z-10 truncate">{formatMoney(stats.totalValue)}</p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 print:border-none print:shadow-none overflow-hidden flex flex-col">
        
        {/* Toolbar (Sticky) - 인쇄 시 숨김 */}
        <div className="print:hidden p-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-10">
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
          
          {/* 💡 상태 필터 드롭다운 활성화 */}
          <div className="relative">
            <select 
              value={filterStatus} 
              onChange={e => setFilterStatus(e.target.value as FilterStatus)}
              className="appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="All">{t.filterAll}</option>
              <option disabled>──────────</option>
              <option value="IN_PROCESS">{t.statusInProcess}</option>
              <option value="STAGNANT">{t.statusStagnant}</option>
              <option value="HOLD">{t.statusHold}</option>
            </select>
            <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto w-full p-0 flex-1 print:overflow-visible">
          <table className="w-full text-left border-collapse min-w-[1200px] print:min-w-full">
            <thead className="bg-white border-b-2 border-slate-100 print:border-slate-800 text-[11px] print:text-[10px] font-black text-slate-400 print:text-slate-800 uppercase tracking-wider sticky top-0 z-10 print:static">
              <tr>
                <th className="p-4 pl-6 print:border print:p-2">{t.colWoId}</th>
                <th className="p-4 print:border print:p-2">{t.colItem}</th>
                <th className="p-4 print:border print:p-2">{t.colProcess}</th>
                <th className="p-4 text-right print:border print:p-2">{t.colQty}</th>
                <th className="p-4 text-center print:border print:p-2">{t.colAging}</th>
                <th className="p-4 text-center print:border print:p-2">{t.colStatus}</th>
                <th className="p-4 text-right bg-slate-50 print:bg-transparent print:border print:p-2 text-indigo-500 print:text-slate-800">{t.colUnitCost}</th>
                <th className="p-4 text-right bg-slate-50 print:bg-transparent print:border print:p-2 text-indigo-500 print:text-slate-800">{t.colTotalValue}</th>
                <th className="p-4 text-center pr-6 print:hidden">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 print:divide-slate-400">
              {filteredData.map((item) => {
                const totalCost = item.goodQty * item.unitCost; // 재공금액 산출
                
                // 상태별 UI 설정
                let statusBg = ''; let statusText = ''; let statusBorder = ''; let Icon = PlayCircle; let label = '';
                if (item.status === 'IN_PROCESS') { statusBg = 'bg-emerald-50'; statusText = 'text-emerald-700'; statusBorder = 'border-emerald-200'; Icon = CheckCircle2; label = t.statusInProcess; }
                else if (item.status === 'STAGNANT') { statusBg = 'bg-amber-100'; statusText = 'text-amber-700'; statusBorder = 'border-amber-300'; Icon = AlertTriangle; label = t.statusStagnant; }
                else if (item.status === 'HOLD') { statusBg = 'bg-rose-100'; statusText = 'text-rose-700'; statusBorder = 'border-rose-300'; Icon = PauseCircle; label = t.statusHold; }

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50 print:text-[10px]">
                    <td className="p-4 pl-6 print:border print:p-2">
                      <p className="font-black text-indigo-600 print:text-slate-900">{item.id}</p>
                      <p className="text-xs print:text-[9px] font-bold text-slate-500 mt-0.5">{item.lotNo}</p>
                    </td>
                    
                    <td className="p-4 print:border print:p-2">
                      <p className="font-black text-slate-900">{item.itemName}</p>
                      <p className="text-[10px] print:text-[9px] font-bold text-slate-400 mt-0.5 tracking-wider">{item.itemCode}</p>
                    </td>
                    
                    <td className="p-4 print:border print:p-2">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-slate-800 print:bg-slate-100 text-white print:text-slate-800 rounded text-xs print:text-[9px] font-black">{item.currentProcess}</span>
                        <ArrowRight size={12} className="text-slate-300 print:hidden"/>
                      </div>
                    </td>
                    
                    <td className="p-4 text-right print:border print:p-2">
                      <span className="text-sm font-black text-slate-800">{item.goodQty.toLocaleString()}</span>
                    </td>
                    
                    <td className="p-4 text-center print:border print:p-2">
                      <span className={`text-sm font-black ${item.agingHours > 24 ? 'text-amber-600 print:text-slate-800' : 'text-slate-700'}`}>
                        {item.agingHours} <span className="text-[10px]">Hrs</span>
                      </span>
                    </td>

                    <td className="p-4 text-center print:border print:p-2">
                      <span className={`inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-black border print:border-none print:p-0 ${statusBg} ${statusText} ${statusBorder} print:bg-transparent print:text-slate-800`}>
                        {label}
                      </span>
                    </td>
                    
                    {/* 💡 이동평균단가 및 재공금액 컬럼 추가 */}
                    <td className="p-4 text-right bg-slate-50 print:bg-transparent print:border print:p-2 font-bold text-slate-600">
                      {formatMoney(item.unitCost)}
                    </td>
                    <td className="p-4 text-right bg-slate-50 print:bg-transparent print:border print:p-2 font-black text-indigo-700 print:text-slate-900">
                      {formatMoney(totalCost)}
                    </td>

                    <td className="p-4 text-center pr-6 print:hidden">
                      <div className="flex gap-2 justify-center">
                        <button onClick={() => handleMoveNext(item.id)} className="flex items-center justify-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors whitespace-nowrap">
                          <FastForward size={12}/> {t.btnMoveNext}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              
              {/* 💡 인쇄 시에만 보이는 보고서 합계 행 */}
              <tr className="hidden print:table-row bg-slate-100 font-black text-sm">
                <td colSpan={3} className="p-2 border border-slate-800 text-center">합 계 (Total)</td>
                <td className="p-2 border border-slate-800 text-right">{stats.totalQty.toLocaleString()}</td>
                <td colSpan={3} className="p-2 border border-slate-800 text-center">총 재공 금액</td>
                <td className="p-2 border border-slate-800 text-right text-indigo-700">{formatMoney(stats.totalValue)}</td>
              </tr>
              
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={9} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <Activity size={48} className="mb-4 opacity-20"/>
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