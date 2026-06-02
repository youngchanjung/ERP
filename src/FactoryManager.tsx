import React, { useState, useEffect } from 'react';
import { 
  Factory, Activity, AlertTriangle, CheckCircle, 
  Play, Square, Wrench, BarChart2, 
  Download, RefreshCw, Layers, Clock, ToggleLeft, ToggleRight
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '생산 관제 센터 (Factory Control)', desc: '전체 생산 라인의 가동 상태와 작업 지시별 실시간 진척도를 모니터링합니다.',
    btnRefresh: '데이터 수동 동기화', btnExport: '생산 일보 다운로드',
    autoSync: '자동 동기화 (Auto Sync)',
    
    // KPI
    kpiOprRate: '종합 가동률 (OEE)', kpiTarget: '금일 목표 달성률', 
    kpiDefect: '평균 불량률', kpiAlerts: '라인 이상 알람',
    
    // Sections
    secLineStatus: '생산 라인 실시간 상태', secWorkOrders: '진행 중인 작업 지시 (WIP)',
    
    // Status
    statusRunning: '가동 중', statusStopped: '정지', statusMaintenance: '설비 점검',
    
    // Table Columns
    colWoId: '작업지시 번호', colLine: '생산 라인', colItem: '생산 품목', 
    colProgress: '생산 진척도 (목표/실적)', colStatus: '상태',
    
    alertSync: '생산 설비(PLC) 및 MES 데이터가 동기화되었습니다.',
    csvSec1: '--- 생산 라인 가동 현황 ---',
    csvSec2: '--- 진행 중인 작업 지시 (WIP) ---',
    csvHead1: '라인명,상태,현재품목,목표수량,생산수량,가동률',
    csvHead2: '작업지시번호,생산라인,품목코드,품목명,목표수량,생산수량,진척도,상태'
  },
  EN: { 
    title: 'Factory Control Center', desc: 'Monitor real-time operational status of all production lines and work order progress.',
    btnRefresh: 'Manual Sync', btnExport: 'Export Daily Report',
    autoSync: 'Auto Sync',
    
    kpiOprRate: 'Overall Opr. Rate (OEE)', kpiTarget: 'Daily Target Achieved', 
    kpiDefect: 'Avg. Defect Rate', kpiAlerts: 'Line Alerts',
    
    secLineStatus: 'Real-time Line Status', secWorkOrders: 'Active Work Orders (WIP)',
    
    statusRunning: 'Running', statusStopped: 'Stopped', statusMaintenance: 'Maintenance',
    
    colWoId: 'Work Order No.', colLine: 'Production Line', colItem: 'Product Item', 
    colProgress: 'Progress (Target/Actual)', colStatus: 'Status',
    
    alertSync: 'Equipment (PLC) and MES data have been synchronized.',
    csvSec1: '--- Production Line Status ---',
    csvSec2: '--- Active Work Orders (WIP) ---',
    csvHead1: 'LineName,Status,CurrentItem,TargetQty,ActualQty,Uptime',
    csvHead2: 'WorkOrderNo,Line,ItemCode,ItemName,TargetQty,ActualQty,Progress,Status'
  },
  VN: { 
    title: 'Trung tâm Điều khiển Sản xuất', desc: 'Giám sát trạng thái hoạt động của tất cả các dây chuyền và tiến độ lệnh sản xuất theo thời gian thực.',
    btnRefresh: 'Đồng bộ Thủ công', btnExport: 'Xuất Báo cáo Ngày',
    autoSync: 'Đồng bộ Tự động',
    
    kpiOprRate: 'Tỷ lệ HĐ Tổng thể (OEE)', kpiTarget: 'Đạt Mục tiêu Ngày', 
    kpiDefect: 'Tỷ lệ Lỗi TB', kpiAlerts: 'Cảnh báo Dây chuyền',
    
    secLineStatus: 'Trạng thái Dây chuyền', secWorkOrders: 'Lệnh SX đang thực hiện',
    
    statusRunning: 'Đang chạy', statusStopped: 'Đã dừng', statusMaintenance: 'Bảo trì',
    
    colWoId: 'Số Lệnh SX', colLine: 'Dây chuyền', colItem: 'Mặt hàng', 
    colProgress: 'Tiến độ (Mục tiêu/Thực tế)', colStatus: 'Trạng thái',
    
    alertSync: 'Dữ liệu thiết bị (PLC) và MES đã được đồng bộ.',
    csvSec1: '--- Trạng thái Dây chuyền ---',
    csvSec2: '--- Lệnh SX (WIP) ---',
    csvHead1: 'TenDayChuyen,TrangThai,MatHangHienTai,SLMucTieu,SLThucTe,ThoiGianHD',
    csvHead2: 'SoLenhSX,DayChuyen,MaMatHang,TenMatHang,SLMucTieu,SLThucTe,TienDo,TrangThai'
  }
};

type LineStatus = 'RUNNING' | 'STOPPED' | 'MAINTENANCE';

interface ProductionLine {
  id: string;
  name: string;
  status: LineStatus;
  currentItem: string;
  targetQty: number;
  actualQty: number;
  uptime: string;
}

interface WorkOrder {
  id: string;
  line: string;
  itemCode: string;
  itemName: string;
  target: number;
  actual: number;
  status: LineStatus;
}

const initialLines: ProductionLine[] = [
  { id: 'L1', name: 'SMT Line #1', status: 'RUNNING', currentItem: 'PCB-MAIN-A', targetQty: 5000, actualQty: 4250, uptime: '98.5%' },
  { id: 'L2', name: 'Assembly Line A', status: 'RUNNING', currentItem: 'CTRL-BOX-01', targetQty: 1000, actualQty: 680, uptime: '95.2%' },
  { id: 'L3', name: 'Packaging Line', status: 'STOPPED', currentItem: 'PKG-SET-05', targetQty: 2000, actualQty: 800, uptime: '45.0%' },
  { id: 'L4', name: 'SMT Line #2', status: 'MAINTENANCE', currentItem: '-', targetQty: 0, actualQty: 0, uptime: '0.0%' },
];

const initialWorkOrders: WorkOrder[] = [
  { id: 'WO-2605-001', line: 'SMT Line #1', itemCode: 'PCB-MAIN-A', itemName: '메인보드 PCB ASSY', target: 5000, actual: 4250, status: 'RUNNING' },
  { id: 'WO-2605-002', line: 'Assembly Line A', itemCode: 'CTRL-BOX-01', itemName: '제어반 컨트롤러', target: 1000, actual: 680, status: 'RUNNING' },
  { id: 'WO-2605-003', line: 'Packaging Line', itemCode: 'PKG-SET-05', itemName: '수출용 포장 세트', target: 2000, actual: 800, status: 'STOPPED' },
  { id: 'WO-2605-004', line: 'SMT Line #1', itemCode: 'PCB-SUB-B', itemName: '서브보드 PCB ASSY (대기)', target: 3000, actual: 0, status: 'RUNNING' },
  { id: 'WO-2605-005', line: 'Assembly Line B', itemCode: 'MTR-DRV-02', itemName: '모터 드라이버 모듈', target: 1500, actual: 1450, status: 'RUNNING' },
];

export default function FactoryManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  // 실시간 동기화를 위한 State 관리
  const [lines, setLines] = useState<ProductionLine[]>(initialLines);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(initialWorkOrders);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isAutoSync, setIsAutoSync] = useState(false);

  // 💡 생산 실적 시뮬레이션 함수 (가동 중인 설비의 실적을 랜덤하게 올림)
  const performSync = (silent: boolean = false) => {
    if (!silent) setIsSyncing(true);
    
    setTimeout(() => {
      setLines(prev => prev.map(line => ({
        ...line,
        actualQty: line.status === 'RUNNING' && line.actualQty < line.targetQty 
          ? Math.min(line.actualQty + Math.floor(Math.random() * 15) + 5, line.targetQty) 
          : line.actualQty
      })));
      
      setWorkOrders(prev => prev.map(wo => ({
        ...wo,
        actual: wo.status === 'RUNNING' && wo.actual < wo.target 
          ? Math.min(wo.actual + Math.floor(Math.random() * 15) + 5, wo.target) 
          : wo.actual
      })));
      
      if (!silent) {
        setIsSyncing(false);
        // alert(t.alertSync); // 반복적인 알림 방지를 위해 수동 동기화 시에만 토스트 띄우는 것이 좋습니다.
      }
    }, silent ? 0 : 800);
  };

  const handleManualSync = () => {
    performSync(false);
  };

  // 💡 자동 동기화 (Auto Sync) Effect - 3초마다 갱신
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoSync) {
      interval = setInterval(() => {
        performSync(true);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isAutoSync]);

  // 💡 생산일보 탐색기 엑셀(CSV) 다운로드 기능
  const handleExportDailyReport = async () => {
    let csvContent = '\uFEFF'; // BOM

    // 1. 라인 가동 현황
    csvContent += `${t.csvSec1}\n`;
    csvContent += `${t.csvHead1}\n`;
    lines.forEach(line => {
      csvContent += `"${line.name}","${line.status}","${line.currentItem}",${line.targetQty},${line.actualQty},"${line.uptime}"\n`;
    });

    csvContent += `\n${t.csvSec2}\n`;
    csvContent += `${t.csvHead2}\n`;
    workOrders.forEach(wo => {
      const progress = wo.target > 0 ? ((wo.actual / wo.target) * 100).toFixed(1) : '0.0';
      csvContent += `"${wo.id}","${wo.line}","${wo.itemCode}","${wo.itemName}",${wo.target},${wo.actual},"${progress}%","${wo.status}"\n`;
    });

    const exportFileName = `Factory_Daily_Report_${new Date().toISOString().split('T')[0]}.csv`;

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

  const getStatusDisplay = (status: LineStatus) => {
    switch(status) {
      case 'RUNNING': return { icon: Play, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200', label: t.statusRunning };
      case 'STOPPED': return { icon: Square, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200', label: t.statusStopped };
      case 'MAINTENANCE': return { icon: Wrench, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200', label: t.statusMaintenance };
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Factory size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* 자동 동기화 토글 */}
          <button 
            onClick={() => setIsAutoSync(!isAutoSync)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-black transition-colors shadow-sm border
              ${isAutoSync ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-slate-500 border-slate-200'}`}
          >
            {isAutoSync ? <ToggleRight size={20} className="text-emerald-500"/> : <ToggleLeft size={20}/>}
            {t.autoSync} {isAutoSync ? 'ON' : 'OFF'}
          </button>
          
          <button onClick={handleManualSync} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <RefreshCw size={16} className={isSyncing || isAutoSync ? "animate-spin text-indigo-500" : ""}/> {t.btnRefresh}
          </button>
          <button onClick={handleExportDailyReport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Download size={16}/> {t.btnExport}
          </button>
        </div>
      </div>

      {/* KPI Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-indigo-300 group">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Activity size={14} className="text-indigo-400"/> {t.kpiOprRate}</p>
          <p className="text-3xl font-black text-slate-800 group-hover:text-indigo-700 transition-colors">85.4 <span className="text-xl font-bold text-slate-500">%</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-emerald-300">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><CheckCircle size={14} className="text-emerald-500"/> {t.kpiTarget}</p>
          <p className="text-3xl font-black text-slate-800">92.1 <span className="text-xl font-bold text-slate-500">%</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-rose-300">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><BarChart2 size={14} className="text-rose-400"/> {t.kpiDefect}</p>
          <p className="text-3xl font-black text-slate-800">1.2 <span className="text-xl font-bold text-slate-500">%</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden transition-all">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><AlertTriangle size={14}/> {t.kpiAlerts}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">1 <span className="text-base font-bold text-rose-500">건</span></p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col gap-6 flex-1">
        
        {/* Production Lines Status Board */}
        <div>
          <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 tracking-widest mb-4 px-2"><Layers size={18} className="text-indigo-500"/> {t.secLineStatus}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {lines.map(line => {
              const display = getStatusDisplay(line.status);
              const Icon = display.icon;
              const progress = line.targetQty > 0 ? (line.actualQty / line.targetQty) * 100 : 0;
              
              return (
                <div key={line.id} className={`bg-white rounded-2xl p-5 border shadow-sm transition-all hover:shadow-md ${display.border}`}>
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-black text-slate-900 text-lg">{line.name}</h4>
                    <span className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider ${display.bg} ${display.color}`}>
                      <Icon size={12}/> {display.label}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Item</p>
                      <p className="font-bold text-slate-700 text-sm truncate">{line.currentItem}</p>
                    </div>
                    
                    {line.targetQty > 0 && (
                      <div>
                        <div className="flex justify-between text-xs font-black mb-1">
                          <span className="text-slate-500">Output</span>
                          <span className={`transition-colors ${isAutoSync && line.status === 'RUNNING' ? 'text-indigo-600' : 'text-slate-800'}`}>
                            {line.actualQty.toLocaleString()} / {line.targetQty.toLocaleString()}
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${line.status === 'RUNNING' ? 'bg-emerald-500' : 'bg-slate-300'}`} 
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Work Orders Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col flex-1 overflow-hidden mt-2">
          <div className="p-5 bg-slate-50 border-b border-slate-200 flex justify-between items-center sticky top-0 z-10">
            <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 tracking-widest"><Clock size={18} className="text-indigo-500"/> {t.secWorkOrders}</h3>
          </div>
          
          <div className="overflow-x-auto w-full p-0">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
                <tr>
                  <th className="p-5 pl-6">{t.colWoId}</th>
                  <th className="p-5">{t.colLine}</th>
                  <th className="p-5">{t.colItem}</th>
                  <th className="p-5 w-64">{t.colProgress}</th>
                  <th className="p-5 text-center pr-6">{t.colStatus}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {workOrders.map((wo) => {
                  const progress = wo.target > 0 ? (wo.actual / wo.target) * 100 : 0;
                  const display = getStatusDisplay(wo.status);
                  
                  return (
                    <tr key={wo.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-5 pl-6 font-black text-indigo-600">{wo.id}</td>
                      <td className="p-5 font-bold text-slate-600">{wo.line}</td>
                      <td className="p-5">
                        <p className="font-black text-slate-900">{wo.itemName}</p>
                        <p className="text-[10px] font-bold text-slate-500 mt-0.5 tracking-wider">{wo.itemCode}</p>
                      </td>
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <div className="flex-1">
                            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                              <div 
                                className={`h-full rounded-full transition-all duration-500 ${wo.status === 'RUNNING' ? 'bg-indigo-500' : 'bg-slate-400'}`} 
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>
                          <div className="w-24 text-right">
                            <p className="text-sm font-black text-slate-800">{progress.toFixed(1)}%</p>
                            <p className={`text-[10px] font-bold transition-colors ${isAutoSync && wo.status === 'RUNNING' ? 'text-indigo-500' : 'text-slate-400'}`}>
                              {wo.actual.toLocaleString()} / {wo.target.toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-5 text-center pr-6">
                        <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-full text-[10px] font-black tracking-wider border w-24 ${display.bg} ${display.color} ${display.border}`}>
                          {display.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}