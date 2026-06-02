import React, { useState, useMemo } from 'react';
import { 
  Activity, Download, Printer, Calendar, 
  BarChart2, PieChart, Clock, Target, 
  AlertTriangle, CheckCircle, Settings, Search, Filter
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '공장 종합 설비 효율 (OEE) 리포트', desc: '설비별 가동률, 성능, 양품률을 분석하여 생산성 손실을 추적하고 종합 효율을 관리합니다.',
    btnExport: 'OEE 데이터 다운로드', btnPrint: 'OEE 보고서 인쇄',
    
    // KPI
    kpiAvailability: '시간 가동률 (Availability)', kpiPerformance: '성능 가동률 (Performance)', 
    kpiQuality: '양품률 (Quality)', kpiOee: '종합 설비 효율 (OEE)',
    
    // Table
    searchPlaceholder: '설비명, 라인, 그룹 검색',
    colEquip: '설비명 (Equipment)', colStatus: '현재 상태', 
    colA: '가동률 (A)', colP: '성능 (P)', colQ: '양품률 (Q)', colOee: 'OEE 점수',
    
    statusRunning: '가동 중', statusStopped: '정지/대기', statusMaintenance: '설비 점검',
    
    filterAll: '전체 설비',
    alertNoData: '다운로드할 데이터가 없습니다.',
    csvHeaders: '설비그룹,설비명,상태,가동률(A),성능가동률(P),양품률(Q),OEE점수',
    reportTitle: '설비 종합 효율 (OEE) 분석 보고서'
  },
  EN: { 
    title: 'Overall Equipment Effectiveness (OEE)', desc: 'Analyze Availability, Performance, and Quality to track productivity losses and manage overall efficiency.',
    btnExport: 'Export OEE Data', btnPrint: 'Print OEE Report',
    
    kpiAvailability: 'Availability (A)', kpiPerformance: 'Performance (P)', 
    kpiQuality: 'Quality (Q)', kpiOee: 'Overall OEE',
    
    searchPlaceholder: 'Search equipment, line, group',
    colEquip: 'Equipment', colStatus: 'Current Status', 
    colA: 'Availability (A)', colP: 'Performance (P)', colQ: 'Quality (Q)', colOee: 'OEE Score',
    
    statusRunning: 'Running', statusStopped: 'Stopped/Idle', statusMaintenance: 'Maintenance',
    
    filterAll: 'All Equipment',
    alertNoData: 'No data to export.',
    csvHeaders: 'Group,Equipment,Status,Availability(A),Performance(P),Quality(Q),OEE',
    reportTitle: 'Overall Equipment Effectiveness (OEE) Report'
  },
  VN: { 
    title: 'Báo cáo Hiệu suất Tổng thể (OEE)', desc: 'Phân tích Mức độ sẵn sàng, Hiệu suất và Chất lượng để theo dõi tổn thất năng suất và quản lý hiệu quả.',
    btnExport: 'Xuất Dữ liệu OEE', btnPrint: 'In Báo cáo OEE',
    
    kpiAvailability: 'Mức sẵn sàng (A)', kpiPerformance: 'Hiệu suất (P)', 
    kpiQuality: 'Chất lượng (Q)', kpiOee: 'Chỉ số OEE',
    
    searchPlaceholder: 'Tìm thiết bị, dây chuyền, nhóm',
    colEquip: 'Thiết bị', colStatus: 'Trạng thái', 
    colA: 'Mức sẵn sàng (A)', colP: 'Hiệu suất (P)', colQ: 'Chất lượng (Q)', colOee: 'Điểm OEE',
    
    statusRunning: 'Đang chạy', statusStopped: 'Đã dừng', statusMaintenance: 'Bảo trì',
    
    filterAll: 'Tất cả Thiết bị',
    alertNoData: 'Không có dữ liệu để xuất.',
    csvHeaders: 'Nhom,ThietBi,TrangThai,MucSanSang(A),HieuSuat(P),ChatLuong(Q),OEE',
    reportTitle: 'Báo cáo Phân tích Hiệu suất Tổng thể (OEE)'
  }
};

type EquipStatus = 'RUNNING' | 'STOPPED' | 'MAINTENANCE';

interface OeeRecord {
  id: string;
  name: string;
  group: string;
  status: EquipStatus;
  avail: number; // Availability %
  perf: number;  // Performance %
  qual: number;  // Quality %
}

// 💡 OEE 데이터 (CNC 1~3호기 등 기존 요청 반영)
const mockOeeData: OeeRecord[] = [
  { id: 'MCH-001', name: 'CNC 1호기', group: '가공 라인', status: 'RUNNING', avail: 92.5, perf: 95.0, qual: 99.1 },
  { id: 'MCH-002', name: 'CNC 2호기', group: 'MAINTENANCE', status: 'MAINTENANCE', avail: 65.0, perf: 88.0, qual: 98.0 },
  { id: 'MCH-003', name: 'CNC 3호기', group: '가공 라인', status: 'RUNNING', avail: 96.0, perf: 98.5, qual: 99.8 },
  { id: 'L-01', name: 'SMT 라인 1', group: '조립 라인', status: 'RUNNING', avail: 88.0, perf: 92.0, qual: 97.5 },
  { id: 'L-02', name: 'SMT 라인 2', group: '조립 라인', status: 'STOPPED', avail: 75.5, perf: 85.0, qual: 95.0 },
  { id: 'PKG-01', name: '자동 포장기 A', group: '포장 라인', status: 'RUNNING', avail: 98.0, perf: 99.0, qual: 99.9 },
];

export default function OeeReport({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  
  // 데이터 계산
  const processedData = useMemo(() => {
    return mockOeeData.map(item => {
      // OEE = A * P * Q
      const oee = (item.avail / 100) * (item.perf / 100) * (item.qual / 100) * 100;
      return { ...item, oee };
    }).filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.group.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // 상단 전체 평균 통계 계산
  const stats = useMemo(() => {
    if (processedData.length === 0) return { avail: 0, perf: 0, qual: 0, oee: 0 };
    
    let sumA = 0, sumP = 0, sumQ = 0, sumOee = 0;
    processedData.forEach(item => {
      sumA += item.avail; sumP += item.perf; sumQ += item.qual; sumOee += item.oee;
    });
    
    const count = processedData.length;
    return {
      avail: (sumA / count).toFixed(1),
      perf: (sumP / count).toFixed(1),
      qual: (sumQ / count).toFixed(1),
      oee: (sumOee / count).toFixed(1)
    };
  }, [processedData]);

  const handleExport = async () => {
    if (processedData.length === 0) return alert(t.alertNoData);

    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvHeaders}\n`;

    processedData.forEach(item => {
      csvContent += `"${item.group}","${item.name}","${item.status}",${item.avail},${item.perf},${item.qual},${item.oee.toFixed(1)}\n`;
    });

    const exportFileName = `OEE_Report_${new Date().toISOString().split('T')[0]}.csv`;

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

  const handlePrint = () => {
    window.print();
  };

  // OEE 점수에 따른 색상 지정 함수
  const getOeeColor = (val: number) => {
    if (val >= 85) return 'text-emerald-600';
    if (val >= 70) return 'text-amber-500';
    return 'text-rose-600';
  };

  const getOeeBg = (val: number) => {
    if (val >= 85) return 'bg-emerald-500';
    if (val >= 70) return 'bg-amber-400';
    return 'bg-rose-500';
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800 print:bg-white print:p-0 print:m-0">
      
      {/* 💡 [보고서 출력용 헤더] (인쇄시에만 보임) */}
      <div className="hidden print:block mb-8 text-center border-b-2 border-slate-800 pb-4">
        <h1 className="text-3xl font-black text-slate-900 tracking-tighter mb-2">{t.reportTitle}</h1>
        <p className="text-sm font-bold text-slate-600">조회일자: {new Date().toLocaleDateString('ko-KR')} | 시스템 자동 산출</p>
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
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={handlePrint} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Printer size={16}/> {t.btnPrint}
          </button>
        </div>
      </div>

      {/* 💡 OEE 핵심 KPI 요약 카드 (상단 대시보드) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:grid-cols-4 print:gap-4 print:mb-6">
        <div className="bg-white p-6 print:p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center relative overflow-hidden group">
          <p className="text-xs font-black text-slate-500 flex items-center gap-1.5 mb-2 relative z-10"><Clock size={14} className="text-blue-500"/> {t.kpiAvailability}</p>
          <p className="text-4xl print:text-2xl font-black text-slate-800 relative z-10">{stats.avail} <span className="text-xl font-bold text-slate-400">%</span></p>
        </div>
        <div className="bg-white p-6 print:p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center relative overflow-hidden group">
          <p className="text-xs font-black text-slate-500 flex items-center gap-1.5 mb-2 relative z-10"><BarChart2 size={14} className="text-amber-500"/> {t.kpiPerformance}</p>
          <p className="text-4xl print:text-2xl font-black text-slate-800 relative z-10">{stats.perf} <span className="text-xl font-bold text-slate-400">%</span></p>
        </div>
        <div className="bg-white p-6 print:p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center relative overflow-hidden group">
          <p className="text-xs font-black text-slate-500 flex items-center gap-1.5 mb-2 relative z-10"><CheckCircle size={14} className="text-emerald-500"/> {t.kpiQuality}</p>
          <p className="text-4xl print:text-2xl font-black text-slate-800 relative z-10">{stats.qual} <span className="text-xl font-bold text-slate-400">%</span></p>
        </div>
        
        {/* 최종 OEE 강조 카드 */}
        <div className="bg-gradient-to-br from-indigo-900 to-slate-800 print:bg-white print:border-slate-800 p-6 print:p-4 rounded-2xl border border-indigo-800 shadow-lg flex flex-col justify-center relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10 print:hidden"><Target size={120}/></div>
          <p className="text-xs font-black text-indigo-300 print:text-slate-900 flex items-center gap-1.5 mb-2 relative z-10"><Target size={14}/> {t.kpiOee}</p>
          <div className="flex items-end gap-2 relative z-10">
            <p className={`text-5xl print:text-3xl font-black ${getOeeColor(Number(stats.oee))} print:text-slate-900`}>
              {stats.oee}
            </p>
            <span className="text-2xl font-black text-indigo-200 print:text-slate-500 mb-1">%</span>
          </div>
        </div>
      </div>

      {/* Main Table Area (설비별 상세 현황) */}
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
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto w-full p-0 flex-1 print:overflow-visible">
          <table className="w-full text-left border-collapse min-w-[1000px] print:min-w-full">
            <thead className="bg-white border-b-2 border-slate-100 print:border-slate-800 text-[11px] print:text-[10px] font-black text-slate-400 print:text-slate-800 uppercase tracking-wider sticky top-0 z-10 print:static">
              <tr>
                <th className="p-4 pl-6 print:border print:p-2">{t.colEquip}</th>
                <th className="p-4 text-center print:border print:p-2">{t.colStatus}</th>
                <th className="p-4 w-48 print:border print:p-2">{t.colA}</th>
                <th className="p-4 w-48 print:border print:p-2">{t.colP}</th>
                <th className="p-4 w-48 print:border print:p-2">{t.colQ}</th>
                <th className="p-4 text-right pr-6 print:border print:p-2 text-indigo-500 print:text-slate-900">{t.colOee}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 print:divide-slate-400">
              {processedData.map((item) => {
                
                // 상태별 UI 설정
                let statusBg = ''; let statusText = ''; let statusBorder = ''; let label = '';
                if (item.status === 'RUNNING') { statusBg = 'bg-emerald-50'; statusText = 'text-emerald-700'; statusBorder = 'border-emerald-200'; label = t.statusRunning; }
                else if (item.status === 'STOPPED') { statusBg = 'bg-slate-100'; statusText = 'text-slate-600'; statusBorder = 'border-slate-200'; label = t.statusStopped; }
                else if (item.status === 'MAINTENANCE') { statusBg = 'bg-amber-100'; statusText = 'text-amber-700'; statusBorder = 'border-amber-300'; label = t.statusMaintenance; }

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50 print:text-[10px]">
                    
                    {/* 설비 정보 */}
                    <td className="p-4 pl-6 print:border print:p-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 text-slate-400 rounded-lg shrink-0 print:hidden"><Settings size={16}/></div>
                        <div>
                          <p className="font-black text-slate-900 text-base print:text-xs">{item.name}</p>
                          <p className="text-[10px] font-bold text-slate-500 mt-0.5 tracking-wider">{item.group}</p>
                        </div>
                      </div>
                    </td>
                    
                    {/* 현재 상태 */}
                    <td className="p-4 text-center print:border print:p-2">
                      <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider border w-24 shadow-sm print:border-none print:shadow-none print:p-0 ${statusBg} ${statusText} ${statusBorder} print:bg-transparent print:text-slate-800`}>
                        {label}
                      </span>
                    </td>
                    
                    {/* 💡 가동률 (A) - 미니 프로그레스 바 적용 */}
                    <td className="p-4 print:border print:p-2">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-xs font-black">
                          <span className="text-slate-800">{item.avail.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 print:hidden">
                          <div className="bg-blue-500 h-full rounded-full" style={{ width: `${item.avail}%` }}/>
                        </div>
                      </div>
                    </td>
                    
                    {/* 💡 성능 (P) */}
                    <td className="p-4 print:border print:p-2">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-xs font-black">
                          <span className="text-slate-800">{item.perf.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 print:hidden">
                          <div className="bg-amber-400 h-full rounded-full" style={{ width: `${item.perf}%` }}/>
                        </div>
                      </div>
                    </td>
                    
                    {/* 💡 양품률 (Q) */}
                    <td className="p-4 print:border print:p-2">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-xs font-black">
                          <span className="text-slate-800">{item.qual.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 print:hidden">
                          <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${item.qual}%` }}/>
                        </div>
                      </div>
                    </td>
                    
                    {/* OEE 점수 */}
                    <td className="p-4 text-right pr-6 print:border print:p-2">
                      <span className={`text-xl font-black print:text-sm ${getOeeColor(item.oee)} print:text-slate-900`}>
                        {item.oee.toFixed(1)}<span className="text-sm print:text-[10px] ml-0.5">%</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
              
              {processedData.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <Activity size={48} className="mb-4 opacity-20"/>
                      <p className="font-black text-lg text-slate-600">조회된 설비 데이터가 없습니다.</p>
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