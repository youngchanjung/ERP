import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Zap, Activity, DollarSign, Leaf, UploadCloud, 
  FileText, CheckCircle, AlertTriangle, RefreshCw,
  Search, Download, Factory, Settings, FileCheck
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '에너지 관제 시스템 (EMS)', desc: '공장 내 설비별 실시간 전력 사용량을 모니터링하고 AI 기반 전기요금 정산을 수행합니다.',
    btnRefresh: '실시간 동기화', btnExport: '에너지 리포트 다운로드',
    
    // KPI
    kpiUsage: '당월 누적 전력 사용량', kpiPeak: '최대 수요 전력 (Peak)', 
    kpiCost: '당월 예상 전기요금', kpiCarbon: '탄소 배출량 (CO2 eq)',
    
    // AI Bill Upload
    secBillUpload: 'AI 전기요금 고지서 정산',
    uploadHint: '전기요금 고지서(PDF, JPG)를 드래그하거나 클릭하여 업로드하세요.',
    analyzing: 'AI가 고지서 데이터를 분석 중입니다...',
    parsedTitle: 'AI 인식 결과 확인',
    parsedCost: '청구 금액', parsedUsage: '청구 사용량', parsedPeak: '적용 피크 전력',
    btnApplyBill: '재무 결산에 반영', billApplied: '고지서 데이터가 재무 결산에 정상적으로 반영되었습니다.',
    
    // Table
    secFacility: '설비별 실시간 전력 현황', searchPlaceholder: '설비명, 라인 검색',
    colEquip: '설비명 (Equipment)', colStatus: '가동 상태', colRealtime: '실시간 전력 (kW)', 
    colDaily: '금일 누적 (kWh)', colMonthly: '당월 누적 (kWh)', colWarning: '효율 상태',
    
    statusRunning: '가동 중', statusStopped: '대기/정지',
    effGood: '정상', effWarning: '과다 사용 경고',
    
    emptySearch: '조회된 설비가 없습니다.'
  },
  EN: { 
    title: 'Energy Management System (EMS)', desc: 'Monitor real-time power usage by facility and perform AI-based electricity bill settlement.',
    btnRefresh: 'Live Sync', btnExport: 'Export Energy Report',
    
    kpiUsage: 'Monthly Power Usage', kpiPeak: 'Peak Demand (kW)', 
    kpiCost: 'Estimated Bill', kpiCarbon: 'Carbon Footprint (CO2 eq)',
    
    secBillUpload: 'AI Bill Settlement',
    uploadHint: 'Drag & drop or click to upload electricity bill (PDF, JPG).',
    analyzing: 'AI is analyzing bill data...',
    parsedTitle: 'AI Parse Result',
    parsedCost: 'Billed Amount', parsedUsage: 'Billed Usage', parsedPeak: 'Applied Peak',
    btnApplyBill: 'Apply to Settlement', billApplied: 'Bill data successfully applied to financial settlement.',
    
    secFacility: 'Real-time Power by Facility', searchPlaceholder: 'Search equipment, line',
    colEquip: 'Equipment', colStatus: 'Status', colRealtime: 'Real-time (kW)', 
    colDaily: 'Daily (kWh)', colMonthly: 'Monthly (kWh)', colWarning: 'Efficiency',
    
    statusRunning: 'Running', statusStopped: 'Idle/Stop',
    effGood: 'Normal', effWarning: 'High Usage Warning',
    
    emptySearch: 'No facilities found.'
  },
  VN: { 
    title: 'Hệ thống Quản lý Năng lượng (EMS)', desc: 'Giám sát mức sử dụng điện theo thời gian thực và quyết toán hóa đơn bằng AI.',
    btnRefresh: 'Đồng bộ', btnExport: 'Xuất Báo cáo',
    
    kpiUsage: 'Điện năng Tiêu thụ Tháng', kpiPeak: 'Nhu cầu Đỉnh (Peak)', 
    kpiCost: 'Ước tính Hóa đơn', kpiCarbon: 'Lượng Khí thải Carbon (CO2)',
    
    secBillUpload: 'Quyết toán Hóa đơn AI',
    uploadHint: 'Kéo thả hoặc nhấp để tải lên hóa đơn điện (PDF, JPG).',
    analyzing: 'AI đang phân tích dữ liệu hóa đơn...',
    parsedTitle: 'Kết quả Phân tích AI',
    parsedCost: 'Số tiền Lập HĐ', parsedUsage: 'Điện năng Lập HĐ', parsedPeak: 'Đỉnh Áp dụng',
    btnApplyBill: 'Áp dụng Quyết toán', billApplied: 'Dữ liệu hóa đơn đã được áp dụng thành công.',
    
    secFacility: 'Điện năng Thời gian thực', searchPlaceholder: 'Tìm thiết bị, dây chuyền',
    colEquip: 'Thiết bị', colStatus: 'Trạng thái', colRealtime: 'T.gian thực (kW)', 
    colDaily: 'Hàng ngày (kWh)', colMonthly: 'Hàng tháng (kWh)', colWarning: 'Hiệu suất',
    
    statusRunning: 'Đang chạy', statusStopped: 'Đã dừng',
    effGood: 'Bình thường', effWarning: 'Cảnh báo Tốn điện',
    
    emptySearch: 'Không tìm thấy thiết bị nào.'
  }
};

type BillStatus = 'IDLE' | 'PROCESSING' | 'REVIEW' | 'APPLIED';

interface FacilityEnergy {
  id: string;
  name: string;
  group: string;
  status: 'RUNNING' | 'STOPPED';
  realtimeKw: number;
  dailyKwh: number;
  monthlyKwh: number;
  efficiency: 'GOOD' | 'WARNING';
}

const mockFacilities: FacilityEnergy[] = [
  { id: 'MCH-001', name: 'CNC 1호기', group: '가공 라인', status: 'RUNNING', realtimeKw: 15.4, dailyKwh: 124.5, monthlyKwh: 3450, efficiency: 'GOOD' },
  { id: 'MCH-002', name: 'CNC 2호기', group: '가공 라인', status: 'RUNNING', realtimeKw: 22.8, dailyKwh: 185.0, monthlyKwh: 4120, efficiency: 'WARNING' },
  { id: 'MCH-003', name: 'CNC 3호기', group: '가공 라인', status: 'STOPPED', realtimeKw: 0.5, dailyKwh: 45.2, monthlyKwh: 2890, efficiency: 'GOOD' },
  { id: 'L-01', name: 'SMT 라인 1', group: '조립 라인', status: 'RUNNING', realtimeKw: 45.2, dailyKwh: 380.0, monthlyKwh: 11200, efficiency: 'GOOD' },
  { id: 'HVAC-01', name: '공조 설비 (A동)', group: '유틸리티', status: 'RUNNING', realtimeKw: 85.0, dailyKwh: 850.0, monthlyKwh: 25500, efficiency: 'WARNING' },
];

export default function EnergyManagementSystem({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [facilities, setFacilities] = useState<FacilityEnergy[]>(mockFacilities);
  
  // KPI States
  const [totalUsage, setTotalUsage] = useState(47160);
  const [peakLoad, setPeakLoad] = useState(342.5);
  const [estimatedCost, setEstimatedCost] = useState(5850000);
  const [carbonEmission, setCarbonEmission] = useState(21.5); // tons
  
  // Bill Upload States
  const [billStatus, setBillStatus] = useState<BillStatus>('IDLE');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [parsedData, setParsedData] = useState<any>(null);

  const filteredData = useMemo(() => {
    return facilities.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.group.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, facilities]);

  // Handle Bill Upload Process
  const processFile = (file: File) => {
    setUploadedFile(file);
    setBillStatus('PROCESSING');
    
    // Simulate AI parsing (2.5 seconds)
    setTimeout(() => {
      setParsedData({
        month: '2026-05',
        cost: 6125430, // 약간 더 나온 실제 청구금액
        usage: 47200,
        peak: 350.2
      });
      setBillStatus('REVIEW');
    }, 2500);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) processFile(e.target.files[0]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) processFile(e.dataTransfer.files[0]);
  };

  const handleApplyBill = () => {
    // 실제 청구금액으로 대시보드 업데이트
    setEstimatedCost(parsedData.cost);
    setTotalUsage(parsedData.usage);
    setPeakLoad(parsedData.peak);
    setBillStatus('APPLIED');
  };

  const formatMoney = (val: number) => `₩${Math.round(val).toLocaleString('ko-KR')}`;

  return (
    // 💡 전체 스크롤 적용 (min-h-screen)
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Zap size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <RefreshCw size={16}/> {t.btnRefresh}
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Download size={16}/> {t.btnExport}
          </button>
        </div>
      </div>

      {/* KPI Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-indigo-300">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Zap size={14} className="text-indigo-500"/> {t.kpiUsage}</p>
          <p className="text-3xl font-black text-slate-800">{totalUsage.toLocaleString()} <span className="text-base font-bold text-slate-500">kWh</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden transition-all">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><Activity size={14}/> {t.kpiPeak}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{peakLoad.toFixed(1)} <span className="text-base font-bold text-rose-500">kW</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-amber-300">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><DollarSign size={14} className="text-amber-500"/> {t.kpiCost}</p>
          <p className="text-3xl font-black text-slate-800">{formatMoney(estimatedCost)}</p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 shadow-sm flex flex-col justify-center transition-all">
          <p className="text-xs font-black text-emerald-600 flex items-center gap-1.5 mb-2"><Leaf size={14}/> {t.kpiCarbon}</p>
          <p className="text-3xl font-black text-emerald-700">{carbonEmission.toFixed(1)} <span className="text-base font-bold text-emerald-500">tCO2</span></p>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6 flex-1 items-start">
        
        {/* 💡 Left Section: AI Bill Settlement */}
        <div className="w-full xl:w-[420px] flex flex-col gap-4 shrink-0 xl:sticky xl:top-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col gap-6">
            <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 tracking-widest"><FileCheck size={18} className="text-indigo-500"/> {t.secBillUpload}</h3>
            
            {billStatus === 'IDLE' && (
              <div 
                className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 hover:border-indigo-400 transition-colors"
                onDragOver={e => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,image/*" onChange={handleFileSelect} />
                <UploadCloud size={40} className="text-slate-300 mb-4" />
                <p className="text-xs font-bold text-slate-500 leading-relaxed max-w-[220px]">{t.uploadHint}</p>
              </div>
            )}

            {billStatus === 'PROCESSING' && (
              <div className="bg-slate-900 rounded-xl p-8 shadow-inner border border-slate-700 relative overflow-hidden flex flex-col items-center justify-center text-center h-48">
                <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 shadow-[0_0_15px_#6366f1] animate-[scan_1.5s_ease-in-out_infinite] z-20"></div>
                <RefreshCw size={36} className="text-indigo-400 animate-spin mb-4 relative z-10"/>
                <p className="text-xs font-black text-indigo-300 tracking-wider relative z-10">{t.analyzing}</p>
                <p className="text-[10px] font-bold text-slate-500 mt-2 relative z-10">{uploadedFile?.name}</p>
              </div>
            )}

            {billStatus === 'REVIEW' && parsedData && (
              <div className="bg-white border-2 border-indigo-100 rounded-xl p-5 shadow-sm animate-in zoom-in-95">
                <div className="flex items-center gap-2 mb-4 text-indigo-700">
                  <CheckCircle size={20}/> <h4 className="font-black">{t.parsedTitle}</h4>
                </div>
                <div className="space-y-3 bg-slate-50 p-4 rounded-lg border border-slate-100 mb-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-slate-500">{t.parsedCost}</span>
                    <span className="font-black text-rose-600 text-lg">{formatMoney(parsedData.cost)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-500">{t.parsedUsage}</span>
                    <span className="font-black text-slate-800">{parsedData.usage.toLocaleString()} kWh</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-500">{t.parsedPeak}</span>
                    <span className="font-black text-slate-800">{parsedData.peak.toFixed(1)} kW</span>
                  </div>
                </div>
                <button onClick={handleApplyBill} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-black shadow-md transition-colors">
                  {t.btnApplyBill}
                </button>
              </div>
            )}

            {billStatus === 'APPLIED' && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center animate-in fade-in">
                <CheckCircle size={40} className="text-emerald-500 mx-auto mb-3"/>
                <p className="text-sm font-black text-emerald-700 mb-1">결산 반영 완료</p>
                <p className="text-xs font-bold text-emerald-600/80">{t.billApplied}</p>
              </div>
            )}

          </div>
        </div>

        {/* 💡 Right Section: Facility Power Table */}
        <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          
          <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-10">
            <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 tracking-widest"><Factory size={18} className="text-indigo-500"/> {t.secFacility}</h3>
            <div className="relative w-full sm:w-64">
              <input 
                type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
                placeholder={t.searchPlaceholder} 
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold focus:outline-none focus:border-indigo-500 shadow-sm" 
              />
              <Search size={14} className="absolute left-3.5 top-2.5 text-slate-400"/>
            </div>
          </div>

          <div className="overflow-x-auto w-full p-0 flex-1">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
                <tr>
                  <th className="p-4 pl-6">{t.colEquip}</th>
                  <th className="p-4 text-center">{t.colStatus}</th>
                  <th className="p-4 text-right text-indigo-500">{t.colRealtime}</th>
                  <th className="p-4 text-right">{t.colDaily}</th>
                  <th className="p-4 text-right">{t.colMonthly}</th>
                  <th className="p-4 text-center pr-6">{t.colWarning}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredData.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 text-slate-400 rounded-lg shrink-0"><Settings size={14}/></div>
                        <div>
                          <p className="font-black text-slate-900 text-sm">{item.name}</p>
                          <p className="text-[10px] font-bold text-slate-500 mt-0.5 tracking-wider">{item.group}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md text-[10px] font-black tracking-wider border w-20 shadow-sm
                        ${item.status === 'RUNNING' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                        {item.status === 'RUNNING' ? t.statusRunning : t.statusStopped}
                      </span>
                    </td>
                    
                    <td className="p-4 text-right">
                      <span className={`text-lg font-black ${item.status === 'RUNNING' ? 'text-indigo-600' : 'text-slate-400'}`}>
                        {item.realtimeKw.toFixed(1)}
                      </span>
                    </td>
                    
                    <td className="p-4 text-right font-black text-slate-700">{item.dailyKwh.toLocaleString()}</td>
                    <td className="p-4 text-right font-black text-slate-700">{item.monthlyKwh.toLocaleString()}</td>
                    
                    <td className="p-4 text-center pr-6">
                      {item.efficiency === 'GOOD' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-600"><CheckCircle size={14}/> {t.effGood}</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-black text-rose-600 animate-pulse"><AlertTriangle size={14}/> {t.effWarning}</span>
                      )}
                    </td>
                  </tr>
                ))}
                
                {filteredData.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-16 text-center text-slate-400">
                      <Zap size={40} className="mx-auto mb-3 opacity-20"/>
                      <p className="font-black text-sm">{t.emptySearch}</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}} />
    </div>
  );
}