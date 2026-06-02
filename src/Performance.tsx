import React, { useState, useMemo } from 'react';
import { 
  Target, Search, Download, CheckCircle, AlertTriangle, 
  BarChart, TrendingUp, X, Printer, FileText, Activity,
  ArrowUpRight, ArrowDownRight, Layers
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: 'ISO 성과 관리 (KPI Management)', desc: 'ISO 9001/14001 품질 및 환경 경영 목표에 따른 부서별 핵심 성과 지표(KPI)를 추적합니다.',
    searchPlaceholder: '부서명 또는 지표명 검색',
    btnExport: 'KPI 대장 다운로드', btnReport: '성과 보고서 인쇄',
    emptyTitle: '좌측에서 평가 부서를 선택해주세요', emptyDesc: '목록에서 부서를 선택하시면 상세 KPI 달성 현황 및 분석 리포트를 확인할 수 있습니다.',
    summaryTotal: '전체 관리 지표', summaryAchieved: '목표 달성 (Achieved)', summaryRisk: '위험/미달 (At Risk)',
    lblDept: '평가 부서', lblManager: '책임자', lblEvalPeriod: '평가 기간',
    colKpiName: '성과 지표명 (KPI)', colTarget: '목표치', colCurrent: '현재치', colProgress: '진행률', colStatus: '상태',
    statusAchieved: '달성', statusOnTrack: '정상 진행', statusAtRisk: '위험/미달',
    alertExportSuccess: 'ISO KPI 성과 대장 파일이 성공적으로 저장되었습니다.',
    csvTitle: 'ISO 성과 관리 대장',
    csvHeaders: '부서명,지표명,목표치,현재치,단위,상태',
    csvFileName: 'ISO_KPI_관리대장'
  },
  EN: { 
    title: 'ISO KPI Management', desc: 'Track department-specific Key Performance Indicators (KPIs) aligned with ISO 9001/14001 Quality & Environmental objectives.',
    searchPlaceholder: 'Search department or KPI',
    btnExport: 'Download KPI Ledger', btnReport: 'Print Report',
    emptyTitle: 'Please select a department', emptyDesc: 'Select a department from the list to view detailed KPI achievements and analysis reports.',
    summaryTotal: 'Total KPIs', summaryAchieved: 'Achieved', summaryRisk: 'At Risk',
    lblDept: 'Department', lblManager: 'Manager', lblEvalPeriod: 'Evaluation Period',
    colKpiName: 'KPI Name', colTarget: 'Target', colCurrent: 'Current', colProgress: 'Progress', colStatus: 'Status',
    statusAchieved: 'Achieved', statusOnTrack: 'On Track', statusAtRisk: 'At Risk',
    alertExportSuccess: 'The ISO KPI ledger has been successfully saved.',
    csvTitle: 'ISO KPI Ledger',
    csvHeaders: 'Department,KPI Name,Target,Current,Unit,Status',
    csvFileName: 'ISO_KPI_Ledger'
  },
  VN: { 
    title: 'Quản lý KPI ISO', desc: 'Theo dõi các Chỉ số Hiệu suất Chính (KPI) theo phòng ban phù hợp với mục tiêu Chất lượng & Môi trường ISO 9001/14001.',
    searchPlaceholder: 'Tìm phòng ban hoặc KPI',
    btnExport: 'Tải xuống Sổ KPI', btnReport: 'In Báo cáo',
    emptyTitle: 'Vui lòng chọn một phòng ban', emptyDesc: 'Chọn một phòng ban từ danh sách để xem chi tiết đạt KPI và báo cáo phân tích.',
    summaryTotal: 'Tổng số KPI', summaryAchieved: 'Đã đạt', summaryRisk: 'Rủi ro',
    lblDept: 'Phòng ban', lblManager: 'Người quản lý', lblEvalPeriod: 'Kỳ đánh giá',
    colKpiName: 'Tên KPI', colTarget: 'Mục tiêu', colCurrent: 'Hiện tại', colProgress: 'Tiến độ', colStatus: 'Trạng thái',
    statusAchieved: 'Đã đạt', statusOnTrack: 'Đúng tiến độ', statusAtRisk: 'Rủi ro',
    alertExportSuccess: 'Sổ cái KPI ISO đã được lưu thành công.',
    csvTitle: 'Sổ cái KPI ISO',
    csvHeaders: 'Phòng ban,Tên KPI,Mục tiêu,Hiện tại,Đơn vị,Trạng thái',
    csvFileName: 'SoCai_KPI_ISO'
  }
};

interface KpiItem {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: string;
  direction: 'UP' | 'DOWN'; // UP: 높을수록 좋음, DOWN: 낮을수록 좋음
  status: 'ACHIEVED' | 'ON_TRACK' | 'AT_RISK';
}

interface DepartmentKpi {
  id: string;
  deptName: string;
  manager: string;
  period: string;
  kpis: KpiItem[];
  score: number; // 종합 점수
}

// 💡 모의 데이터 설정 (ISO 9001/14001 관련 KPI)
const mockKpiData: DepartmentKpi[] = [
  {
    id: 'DEPT-QC', deptName: '품질관리부 (QC)', manager: 'Le Thi B', period: '2026년 상반기 (H1)', score: 92,
    kpis: [
      { id: 'K-QC-1', name: '고객 불만 접수 건수', target: 5, current: 2, unit: '건', direction: 'DOWN', status: 'ACHIEVED' },
      { id: 'K-QC-2', name: '최종 검사 불량률', target: 0.5, current: 0.3, unit: '%', direction: 'DOWN', status: 'ACHIEVED' },
      { id: 'K-QC-3', name: '계측기 교정 준수율', target: 100, current: 98, unit: '%', direction: 'UP', status: 'ON_TRACK' },
    ]
  },
  {
    id: 'DEPT-PROD', deptName: '생산부 (Production)', manager: 'Nguyen Van A', period: '2026년 상반기 (H1)', score: 78,
    kpis: [
      { id: 'K-PR-1', name: '생산 목표 달성률', target: 95, current: 92, unit: '%', direction: 'UP', status: 'ON_TRACK' },
      { id: 'K-PR-2', name: '에너지 사용 절감률 (ISO 14001)', target: 5.0, current: 2.1, unit: '%', direction: 'UP', status: 'AT_RISK' },
      { id: 'K-PR-3', name: '설비 가동 중단 시간', target: 20, current: 28, unit: '시간', direction: 'DOWN', status: 'AT_RISK' },
    ]
  },
  {
    id: 'DEPT-SALES', deptName: '해외영업본부 (Sales)', manager: '김팀장 (Kim)', period: '2026년 상반기 (H1)', score: 96,
    kpis: [
      { id: 'K-SA-1', name: '신규 고객사 확보', target: 10, current: 12, unit: '개사', direction: 'UP', status: 'ACHIEVED' },
      { id: 'K-SA-2', name: '고객 만족도 점수 (CSAT)', target: 90, current: 94, unit: '점', direction: 'UP', status: 'ACHIEVED' },
      { id: 'K-SA-3', name: '수주 처리 지연 건수', target: 2, current: 0, unit: '건', direction: 'DOWN', status: 'ACHIEVED' },
    ]
  },
  {
    id: 'DEPT-HR', deptName: '인사총무팀 (HR & Admin)', manager: '박과장 (Park)', period: '2026년 상반기 (H1)', score: 85,
    kpis: [
      { id: 'K-HR-1', name: '법정 의무 교육 이수율', target: 100, current: 85, unit: '%', direction: 'UP', status: 'AT_RISK' },
      { id: 'K-HR-2', name: '산업재해 발생 건수 (ISO 45001)', target: 0, current: 0, unit: '건', direction: 'DOWN', status: 'ACHIEVED' },
      { id: 'K-HR-3', name: '폐기물 재활용률 (ISO 14001)', target: 70, current: 68, unit: '%', direction: 'UP', status: 'ON_TRACK' },
    ]
  }
];

export default function ISOPerformance({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<DepartmentKpi | null>(null);

  const filteredData = useMemo(() => {
    return mockKpiData.filter(d => 
      d.deptName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      d.kpis.some(k => k.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm]);

  // 전체 통계 계산
  const allKpis = mockKpiData.flatMap(d => d.kpis);
  const totalCount = allKpis.length;
  const achievedCount = allKpis.filter(k => k.status === 'ACHIEVED').length;
  const riskCount = allKpis.filter(k => k.status === 'AT_RISK').length;

  const calculateProgress = (kpi: KpiItem) => {
    if (kpi.direction === 'UP') {
      return Math.min((kpi.current / kpi.target) * 100, 100);
    } else {
      // DOWN (낮을수록 좋음)의 경우
      if (kpi.current <= kpi.target) return 100;
      const excess = kpi.current - kpi.target;
      // 타겟 대비 두 배 초과면 0%, 그 사이면 비율로 계산 (단순화된 시각적 로직)
      const ratio = Math.max(0, 100 - (excess / kpi.target) * 100);
      return kpi.target === 0 ? 0 : ratio;
    }
  };

  const handleExportLedger = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvTitle}\n\n`;
    csvContent += `${t.csvHeaders}\n`;

    filteredData.forEach(dept => {
      dept.kpis.forEach(kpi => {
        const statusText = kpi.status === 'ACHIEVED' ? t.statusAchieved : kpi.status === 'AT_RISK' ? t.statusAtRisk : t.statusOnTrack;
        csvContent += `"${dept.deptName}","${kpi.name}",${kpi.target},${kpi.current},"${kpi.unit}","${statusText}"\n`;
      });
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
    // 💡 전체 화면 스크롤: min-h-screen 적용, overflow-hidden 제거
    <div className="w-full min-h-screen flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Target size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <button onClick={handleExportLedger} className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-900 transition-colors shadow-md">
          <Download size={16}/> {t.btnExport}
        </button>
      </div>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0 print:hidden">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.summaryTotal}</p>
            <p className="text-2xl font-black text-slate-800 mt-1">{totalCount} <span className="text-sm font-bold text-slate-500">개</span></p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><Layers size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-emerald-600 uppercase tracking-widest">{t.summaryAchieved}</p>
            <p className="text-2xl font-black text-emerald-700 mt-1">{achievedCount} <span className="text-sm font-bold text-emerald-500">개</span></p>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600"><CheckCircle size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-rose-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-rose-500 uppercase tracking-widest">{t.summaryRisk}</p>
            <p className="text-2xl font-black text-rose-700 mt-1">{riskCount} <span className="text-sm font-bold text-rose-500">개</span></p>
          </div>
          <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600"><AlertTriangle size={24}/></div>
        </div>
      </div>

      {/* Main Content Area (전체 화면 스크롤 기반 Split Layout) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0 mt-2 flex-1">
        
        {/* Left Side: 부서 목록 */}
        <div className={`md:w-[380px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedDept ? 'hidden md:flex' : 'flex'}`}>
          {/* 💡 검색바 Sticky 상단 고정 */}
          <div className="p-5 bg-slate-50 border-b border-slate-100 rounded-tl-2xl md:sticky md:top-0 md:z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50 h-full">
            {filteredData.map(dept => {
              const hasRisk = dept.kpis.some(k => k.status === 'AT_RISK');
              const isExcellent = dept.score >= 90;
              const scoreColor = isExcellent ? 'text-emerald-600' : hasRisk ? 'text-rose-600' : 'text-blue-600';
              
              return (
                <div 
                  key={dept.id} 
                  onClick={() => setSelectedDept(dept)} 
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedDept?.id === dept.id ? 'shadow-md ring-2 ring-indigo-500/30 border-indigo-300 bg-indigo-50/30' : 'hover:border-indigo-300 shadow-sm bg-white border-slate-200'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-base font-black text-slate-900 truncate">{dept.deptName}</span>
                    {hasRisk && <AlertTriangle size={16} className="text-rose-500 animate-pulse shrink-0"/>}
                  </div>
                  <p className="text-xs font-bold text-slate-500">{t.lblManager}: {dept.manager}</p>
                  
                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-end">
                    <div className="text-[10px] font-bold text-slate-400">부서 종합 평가 점수</div>
                    <span className={`text-sm font-black ${scoreColor}`}>
                      {dept.score} 점
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 상세 KPI 리포트 뷰 */}
        <div className={`flex-1 flex flex-col bg-slate-50 print:bg-white print:overflow-visible rounded-r-2xl ${!selectedDept ? 'hidden md:flex' : 'flex'}`}>
          {selectedDept ? (
            <div className="flex flex-col">
              
              {/* 💡 Detail Toolbar (Sticky 상단 고정) */}
              <div className="bg-slate-800 px-5 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white shrink-0 print:hidden shadow-md md:rounded-tr-2xl md:sticky md:top-0 md:z-20">
                <div className="flex items-center gap-3">
                  <Activity size={20} className="shrink-0 text-indigo-400"/>
                  <h3 className="font-bold truncate text-lg">{selectedDept.deptName} <span className="text-sm font-normal text-slate-400 ml-2">KPI 상세 리포트</span></h3>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button onClick={() => setSelectedDept(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                  <button onClick={() => window.print()} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm flex-1 sm:flex-none">
                    <Printer size={14}/> <span className="hidden sm:inline">{t.btnReport}</span>
                  </button>
                </div>
              </div>

              {/* Detail Content (자연스러운 페이지 스크롤) */}
              <div className="p-6 sm:p-10 flex flex-col gap-8">
                
                {/* 부서 정보 헤더 */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                  <div>
                    <p className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">{t.lblEvalPeriod}</p>
                    <h2 className="text-2xl font-black text-slate-800 mt-1">{selectedDept.period}</h2>
                    <p className="text-sm font-bold text-slate-500 mt-2">{t.lblManager}: {selectedDept.manager}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">종합 평가 점수</p>
                    <div className="flex items-center gap-2 justify-end">
                      <p className={`text-3xl font-black ${selectedDept.score >= 90 ? 'text-emerald-600' : selectedDept.score < 80 ? 'text-rose-600' : 'text-blue-600'}`}>
                        {selectedDept.score} <span className="text-lg">점</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* KPI 데이터 테이블 */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                  <div className="bg-indigo-50 px-6 py-4 flex items-center gap-2 border-b border-indigo-100">
                    <BarChart size={18} className="text-indigo-600"/>
                    <h3 className="text-sm font-black text-indigo-900 tracking-widest">핵심 성과 지표 (KPI) 상세 내역</h3>
                  </div>
                  <div className="overflow-x-auto w-full p-0">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                      <thead className="bg-slate-50 border-b-2 border-slate-200 text-xs font-black text-slate-500 uppercase">
                        <tr>
                          <th className="p-4">{t.colKpiName}</th>
                          <th className="p-4 text-center">방향</th>
                          <th className="p-4 text-right">{t.colTarget}</th>
                          <th className="p-4 text-right">{t.colCurrent}</th>
                          <th className="p-4 w-48">{t.colProgress}</th>
                          <th className="p-4 text-center">{t.colStatus}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedDept.kpis.map((kpi) => {
                          const isAchieved = kpi.status === 'ACHIEVED';
                          const isRisk = kpi.status === 'AT_RISK';
                          const statusColor = isAchieved ? 'bg-emerald-100 text-emerald-700' : isRisk ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700';
                          const statusText = isAchieved ? t.statusAchieved : isRisk ? t.statusAtRisk : t.statusOnTrack;
                          const progress = calculateProgress(kpi);

                          return (
                            <tr key={kpi.id} className="hover:bg-slate-50 transition-colors">
                              <td className="p-4 font-black text-slate-800">{kpi.name}</td>
                              <td className="p-4 text-center">
                                {kpi.direction === 'UP' ? (
                                  <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded"><TrendingUp size={12}/> 최대화</span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded"><TrendingUp size={12} className="rotate-180"/> 최소화</span>
                                )}
                              </td>
                              <td className="p-4 text-right font-bold text-slate-500">{kpi.target} <span className="text-xs">{kpi.unit}</span></td>
                              <td className={`p-4 text-right font-black ${isRisk ? 'text-rose-600' : 'text-slate-900'}`}>{kpi.current} <span className="text-xs font-bold text-slate-500">{kpi.unit}</span></td>
                              <td className="p-4">
                                <div className="flex items-center gap-2">
                                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                                    <div className={`h-full rounded-full transition-all duration-1000 ${isAchieved ? 'bg-emerald-500' : isRisk ? 'bg-rose-500' : 'bg-blue-500'}`} style={{ width: `${progress}%` }}></div>
                                  </div>
                                  <span className="text-xs font-bold text-slate-500 w-8 text-right">{progress.toFixed(0)}%</span>
                                </div>
                              </td>
                              <td className="p-4 text-center">
                                <span className={`text-[10px] font-black px-2.5 py-1.5 rounded-md ${statusColor}`}>{statusText}</span>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* AI 인사이트 박스 (선택적 표시) */}
                {selectedDept.kpis.some(k => k.status === 'AT_RISK') && (
                  <div className="bg-rose-50 border border-rose-200 p-5 rounded-2xl flex items-start gap-4">
                    <AlertTriangle size={24} className="text-rose-600 mt-0.5 shrink-0"/>
                    <div>
                      <h3 className="text-base font-black text-rose-900">시정 및 예방 조치 (CAPA) 필요</h3>
                      <p className="text-sm font-bold text-rose-700 mt-1 leading-relaxed">
                        현재 미달(At Risk) 상태인 핵심 성과 지표가 발견되었습니다. ISO 규격 요구사항에 따라 <strong>부적합 발생 원인을 분석하고 8D Report 또는 시정 조치 계획서를 제출</strong>하시기 바랍니다.
                      </p>
                    </div>
                  </div>
                )}

              </div>
            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50/50 rounded-r-2xl">
              <Target size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}