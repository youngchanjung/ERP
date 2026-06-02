import { useState, useRef, useEffect } from 'react';
import { 
  GitBranch, Search, ScanLine, Box, ArrowRight, ArrowLeft, CheckCircle, 
  Truck, Factory, Layers, RotateCcw, List, Activity, AlertTriangle, Calendar, Download
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { title: '통합 공정 LOT 추적 및 현황 (Traceability)', desc: '생산 LOT 전체 진행 현황 모니터링 및 바코드 스캔 기반의 시각적 정/역방향 추적' },
  EN: { title: 'Integrated LOT Traceability', desc: 'Monitor overall LOT status and visual forward/backward tracking via scanner' },
  VN: { title: 'Hệ thống Truy xuất LOT Tích hợp', desc: 'Giám sát trạng thái LOT và theo dõi tiến/lùi qua quét mã vạch' }
};

interface TraceNode { step: string; name: string; timestamp: string; worker?: string; details: string[]; icon: any; color: string; }
interface TraceResult { targetLot: string; type: string; direction: 'FORWARD' | 'BACKWARD'; nodes: TraceNode[]; }

// 💡 1. [기존 기능] 공정 LOT 현황 데이터 (List View 용)
const lotListData = [
  { id: 'FG-UNIT-1001', item: 'IUES 완제품 유닛 (1층)', qty: 15, process: '출하 대기', startDate: '2026-05-25', status: '완료' },
  { id: 'FG-UNIT-1002', item: 'IUES 완제품 유닛 (2층)', qty: 20, process: '최종 조립 (IPQC)', startDate: '2026-05-27', status: '진행중' },
  { id: 'WIP-2605-A1', item: '프레임 반제품 (가공)', qty: 50, process: 'CNC 가공', startDate: '2026-05-28', status: '진행중' },
  { id: 'RM-AL-0528', item: '알루미늄 6063-T5', qty: 500, process: '자재 창고 (입고)', startDate: '2026-05-20', status: '대기' },
];

// 💡 2. [신규 기능] 스캐너 연동 시각화 트리 데이터 (Tree View 용)
const mockDatabase: Record<string, TraceResult> = {
  'FG-UNIT-1001': {
    targetLot: 'FG-UNIT-1001', type: '완제품 (Finished Goods)', direction: 'BACKWARD',
    nodes: [
      { step: 'Step 4', name: '출하 및 배송 (Shipping)', timestamp: '2026-05-28 14:30', worker: '물류팀 이운송', details: ['배송지: 하노이 R&D 센터 신축 현장', '차량번호: 29C-123.45', '출하검사(OQC): Pass'], icon: <Truck size={24}/>, color: 'text-blue-600 bg-blue-50 border-blue-200' },
      { step: 'Step 3', name: '유닛 완제품 조립 (MES)', timestamp: '2026-05-27 09:15', worker: '조립 1라인 박조립', details: ['전기 절연저항 테스트 합격', '투입 반제품: WIP-2605-A1', '실란트 마감 완료'], icon: <Layers size={24}/>, color: 'text-teal-600 bg-teal-50 border-teal-200' },
      { step: 'Step 2', name: '프레스 및 가공 (MES)', timestamp: '2026-05-26 11:00', worker: '가공팀 김태양', details: ['알루미늄 프레임 절단/타공', 'CNC 1호기 가동 (정상)', '치수 공차 검사 합격'], icon: <Factory size={24}/>, color: 'text-amber-600 bg-amber-50 border-amber-200' },
      { step: 'Step 1', name: '원자재 입고 (IQC)', timestamp: '2026-05-25 10:00', worker: '품질팀 최검수', details: ['AL-LOT-0528 (알루미늄 프레임)', 'GL-LOT-0528 (Low-E 코팅유리)', '공급사: 동국알미늄(베트남)'], icon: <Box size={24}/>, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    ]
  },
  'RM-AL-0528': {
    targetLot: 'RM-AL-0528', type: '원자재 (Raw Material)', direction: 'FORWARD',
    nodes: [
      { step: 'Step 1', name: '협력사 납품 및 입고 (IQC)', timestamp: '2026-05-25 10:00', worker: '품질팀 최검수', details: ['입고량: 500 EA', '공급사: 동국알미늄(베트남)', 'MTC 및 외관검사 Pass'], icon: <Box size={24}/>, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
      { step: 'Step 2', name: '프레스 가공 투입 (MES)', timestamp: '2026-05-26 11:00', worker: '가공팀 김태양', details: ['사용량: 150 EA', '생성된 반제품: WIP-2605-A1', '불량율: 0.2%'], icon: <Factory size={24}/>, color: 'text-amber-600 bg-amber-50 border-amber-200' },
      { step: 'Step 3', name: '완제품 조립 완료 (FG)', timestamp: '2026-05-27 15:30', worker: '조립 1라인 박조립', details: ['조립된 완제품 LOT:', 'FG-UNIT-1001', 'FG-UNIT-1002'], icon: <Layers size={24}/>, color: 'text-teal-600 bg-teal-50 border-teal-200' },
      { step: 'Step 4', name: '고객사 인도 (Shipping)', timestamp: '2026-05-28 14:30', worker: '물류팀 이운송', details: ['하노이 R&D 현장 (FG-UNIT-1001)', '보관 대기 중 (FG-UNIT-1002)'], icon: <Truck size={24}/>, color: 'text-blue-600 bg-blue-50 border-blue-200' },
    ]
  }
};

export default function LotTraceability({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [activeTab, setActiveTab] = useState<'LIST' | 'SCAN'>('LIST');
  const [searchTerm, setSearchTerm] = useState('');
  
  // 스캐너 관련 상태
  const [scanInput, setScanInput] = useState('');
  const [traceResult, setTraceResult] = useState<TraceResult | null>(null);
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // 리스트에서 LOT 클릭 시 스캐너 탭으로 이동하여 자동 추적
  const jumpToTrace = (lotId: string) => {
    setActiveTab('SCAN');
    setScanInput(lotId);
    executeTrace(lotId);
  };

  const executeTrace = (query: string) => {
    const data = mockDatabase[query.trim().toUpperCase()];
    if (data) {
      setTraceResult(data);
      setError(false);
    } else {
      setTraceResult(null);
      setError(true);
    }
    inputRef.current?.blur();
  };

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanInput.trim()) return;
    executeTrace(scanInput);
  };

  const handleReset = () => {
    setTraceResult(null);
    setScanInput('');
    setError(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const filteredList = lotListData.filter(lot => 
    lot.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    lot.item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 💡 엑셀 탐색기 저장 기능
  const handleExportExcel = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `공정 LOT 종합 현황\n\n`;
    csvContent += `LOT 번호,품목명 (Item),수량 (Qty),현재 공정 (Process),발행 일자,상태\n`;

    filteredList.forEach(lot => {
      csvContent += `${lot.id},"${lot.item}",${lot.qty},"${lot.process}",${lot.startDate},${lot.status}\n`;
    });

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `공정LOT현황_${new Date().toISOString().split('T')[0]}.csv`,
          types: [{ description: 'CSV 엑셀 파일', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
        alert('엑셀 파일이 지정된 위치에 성공적으로 저장되었습니다.');
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `공정LOT현황.csv`;
        link.click();
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error(err);
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* 💡 Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><GitBranch size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      {/* 💡 Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-xl gap-1 shrink-0 w-fit">
        <button onClick={() => setActiveTab('LIST')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'LIST' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
          <List size={16}/> 공정 LOT 종합 현황 (목록)
        </button>
        <button onClick={() => {setActiveTab('SCAN'); setTimeout(()=>inputRef.current?.focus(), 100);}} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'SCAN' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
          <ScanLine size={16}/> 바코드 스캔 추적 (시각화)
        </button>
      </div>

      {/* 💡 Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col min-h-0 overflow-hidden">
        
        {/* =========================================================
            탭 1: 기존 공정 LOT 현황 (List View)
        ========================================================= */}
        {activeTab === 'LIST' && (
          <div className="flex flex-col h-full animate-in fade-in">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center shrink-0">
              <div className="relative w-72">
                <input 
                  type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
                  placeholder="LOT 번호 또는 품목명 검색" 
                  className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" 
                />
                <Search size={16} className="absolute left-3 top-2.5 text-slate-400"/>
              </div>
              {/* 💡 엑셀 탐색기 저장 버튼 */}
              <button onClick={handleExportExcel} className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-900 transition-colors shadow-sm">
                <Download size={16}/> 현황 엑셀 다운로드
              </button>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
              <table className="w-full text-center text-sm border-collapse">
                <thead className="bg-slate-100 border-b-2 border-slate-200 sticky top-0">
                  <tr>
                    <th className="p-3">LOT 번호</th>
                    <th className="p-3 text-left">품목명 (Item)</th>
                    <th className="p-3">수량 (Qty)</th>
                    <th className="p-3">현재 공정 (Process)</th>
                    <th className="p-3">발행 일자</th>
                    <th className="p-3">상태</th>
                    <th className="p-3 w-32">동작</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredList.map(lot => (
                    <tr key={lot.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3 font-black text-indigo-700">{lot.id}</td>
                      <td className="p-3 font-bold text-slate-800 text-left">{lot.item}</td>
                      <td className="p-3 font-bold text-slate-600">{lot.qty}</td>
                      <td className="p-3 font-bold text-slate-600">{lot.process}</td>
                      <td className="p-3 text-slate-500 flex items-center justify-center gap-1.5"><Calendar size={14}/>{lot.startDate}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-black ${lot.status === '완료' ? 'bg-emerald-100 text-emerald-700' : lot.status === '진행중' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'}`}>
                          {lot.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <button onClick={() => jumpToTrace(lot.id)} className="px-3 py-1.5 bg-indigo-50 border border-indigo-200 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors">
                          이력 추적
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredList.length === 0 && (
                    <tr><td colSpan={7} className="p-8 text-slate-400 font-bold">검색된 LOT 내역이 없습니다.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =========================================================
            탭 2: 바코드 스캔 기반 시각적 추적 (Tree View)
        ========================================================= */}
        {activeTab === 'SCAN' && (
          <div className="flex flex-col h-full p-6 sm:p-8 overflow-y-auto custom-scrollbar animate-in fade-in bg-slate-50/50">
            
            {/* 스캐너 입력부 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 shrink-0 flex flex-col items-center justify-center relative overflow-hidden mb-6">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500"></div>
              <div className="max-w-2xl w-full">
                <label className="flex items-center gap-2 text-sm font-black text-slate-700 mb-3">
                  <ScanLine size={18} className="text-indigo-600" /> 스캐너로 바코드/QR을 스캔하거나 LOT 번호를 직접 입력하세요
                </label>
                <form onSubmit={handleScanSubmit} className="relative flex items-center">
                  <div className="absolute left-4 text-slate-400"><Search size={20}/></div>
                  <input 
                    ref={inputRef} type="text" value={scanInput} onChange={(e) => setScanInput(e.target.value)}
                    placeholder="예: FG-UNIT-1001 (역추적) 또는 RM-AL-0528 (정추적)"
                    className="w-full pl-12 pr-32 py-3.5 bg-slate-50 border-2 border-indigo-200 rounded-xl text-lg font-black text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner uppercase placeholder:normal-case placeholder:text-slate-400 placeholder:font-bold"
                  />
                  <button type="submit" className="absolute right-2 px-6 py-2 bg-indigo-600 text-white font-black rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
                    조회
                  </button>
                </form>
                {error && (
                  <p className="mt-3 text-sm font-bold text-rose-500 flex items-center gap-1 animate-in slide-in-from-top-2">
                    <AlertTriangle size={16}/> 조회된 이력이 없습니다. 시스템에 등록된 LOT 번호인지 확인해주세요.
                  </p>
                )}
              </div>
            </div>

            {/* 시각화 트리 (Genealogy) */}
            {traceResult ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-6xl mx-auto w-full animate-in slide-in-from-bottom-4 duration-500">
                <div className="mb-10 border-b-2 border-slate-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-black px-2 py-1 rounded bg-slate-800 text-white tracking-widest">TARGET LOT</span>
                      <span className={`text-xs font-black px-2 py-1 rounded flex items-center gap-1 ${traceResult.direction === 'BACKWARD' ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {traceResult.direction === 'BACKWARD' ? <ArrowLeft size={14}/> : <ArrowRight size={14}/>} 
                        {traceResult.direction === 'BACKWARD' ? '역추적 (불량 원인 조사)' : '정추적 (사용처 및 리콜 조사)'}
                      </span>
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">{traceResult.targetLot}</h2>
                    <p className="text-base font-bold text-slate-500 mt-1">{traceResult.type}</p>
                  </div>
                  <button onClick={handleReset} className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg font-bold text-sm transition-colors border border-slate-200">
                    <RotateCcw size={16}/> 초기화
                  </button>
                </div>

                {/* 가로형 파이프라인 트리 */}
                <div className="relative mt-8">
                  <div className="absolute top-10 left-[10%] right-[10%] h-1.5 bg-slate-200 z-0 hidden lg:block rounded-full"></div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
                    {traceResult.nodes.map((node, index) => (
                      <div key={index} className="flex flex-col relative group">
                        
                        {/* 데스크탑 화살표 */}
                        {index < traceResult.nodes.length - 1 && (
                          <div className="hidden lg:flex absolute top-7 right-[-28px] text-slate-300 w-10 h-10 items-center justify-center bg-white rounded-full z-20">
                            {traceResult.direction === 'BACKWARD' ? <ArrowLeft size={28}/> : <ArrowRight size={28}/>}
                          </div>
                        )}

                        {/* 노드 아이콘 */}
                        <div className={`w-20 h-20 rounded-2xl border-4 flex items-center justify-center mb-5 shadow-sm mx-auto bg-white transition-transform group-hover:scale-110 ${node.color}`}>
                          {node.icon}
                        </div>

                        {/* 노드 타이틀 */}
                        <div className="text-center mb-4">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{node.step}</span>
                          <h3 className="text-base font-black text-slate-800 leading-tight mt-1">{node.name}</h3>
                          <p className="text-[11px] font-bold text-indigo-600 mt-1.5">{node.timestamp}</p>
                        </div>
                        
                        {/* 상세 내역 카드 */}
                        <div className="w-full bg-slate-50/80 rounded-xl p-4 border border-slate-200 text-left shadow-inner flex-1">
                          <p className="text-[11px] font-bold text-slate-400 mb-2 border-b border-slate-200 pb-1">작업자: {node.worker}</p>
                          <ul className="space-y-2">
                            {node.details.map((detail, i) => (
                              <li key={i} className="text-[12px] font-bold text-slate-700 flex items-start gap-1.5 leading-tight">
                                <span className="text-indigo-400 font-black mt-0.5">•</span> 
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-300 animate-in fade-in min-h-[400px]">
                <div className="relative mb-6">
                  <ScanLine size={80} className="text-slate-200" />
                  <div className="absolute top-0 left-0 w-full h-1 bg-indigo-400 animate-[scan_2s_ease-in-out_infinite]"></div>
                </div>
                <p className="text-xl font-black text-slate-400">스캔 대기중</p>
                <p className="text-sm font-bold mt-2 text-slate-400 text-center">
                  LOT 번호를 스캔하시면 이력 시각화가 시작됩니다.<br/>(참고: 기존 목록에서 '이력 추적' 버튼을 눌러도 자동 연결됩니다)
                </p>
              </div>
            )}
          </div>
        )}

      </div>

      <style>{`
        @keyframes scan { 0% { top: 0; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
      `}</style>
    </div>
  );
}