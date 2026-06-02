import { useState, useRef } from 'react';
import { 
  GitBranch, Search, ScanLine, Box, ArrowRight, CheckCircle, Truck, Factory,
  ClipboardList, AlertTriangle
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { title: '공정 LOT 추적 시스템 (Traceability)', desc: '바코드/QR 스캔 기반 원자재(RM)부터 완제품(FG)까지의 정방향 및 역방향 추적' },
  EN: { title: 'LOT Traceability System', desc: 'Forward/Backward tracking from Raw Material to Finished Goods via QR/Barcode scan' },
  VN: { title: 'Hệ thống Truy xuất LOT', desc: 'Theo dõi tiến/lùi từ Nguyên liệu thô (RM) đến Thành phẩm (FG) qua quét mã QR/Barcode' }
};

// 💡 추적 이력 모의 데이터
const mockTraceData: Record<string, any> = {
  'FG-UNIT-1001': {
    target: 'FG-UNIT-1001',
    type: '완제품 (IUES 스마트 외벽 유닛)',
    nodes: [
      { step: '1. 자재 입고 (IQC)', desc: '수입검사 합격 및 창고 입고', items: ['AL-LOT-0528 (알루미늄 프레임)', 'GL-LOT-0528 (Low-E 코팅유리)', 'BP-LOT-009 (단열 백패널)'], icon: <Box size={20}/>, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
      { step: '2. 공정 투입 (MES)', desc: 'CNC 가공 및 조립 라인 투입', items: ['프레스 및 절단 가공 (작업자: 김태양)', '단열바 압입 및 가스켓 체결 (라인 A)'], icon: <Factory size={20}/>, color: 'text-amber-600 bg-amber-50 border-amber-200' },
      { step: '3. 완제품 조립 (IPQC)', desc: '유닛 조립 및 중간 검사', items: ['WIP-2605-A1 (반제품 상태)', '전기 절연 및 접지 테스트 (Pass)'], icon: <ClipboardList size={20}/>, color: 'text-teal-600 bg-teal-50 border-teal-200' },
      { step: '4. 최종 검사 (OQC)', desc: '품질 검사 센터 (QaCenter) 최종 판정', items: ['QA-2605-001 (합격)', '품질 보증서 자동 발행 완료'], icon: <CheckCircle size={20}/>, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
      { step: '5. 출하 및 배송 (Shipping)', desc: '출하 도크 상차 및 현장 배송 중', items: ['배송지: 하노이 R&D 센터 신축 현장', '차량번호: 29C-123.45'], icon: <Truck size={20}/>, color: 'text-blue-600 bg-blue-50 border-blue-200' },
    ]
  },
  'AL-LOT-0528': {
    target: 'AL-LOT-0528',
    type: '원자재 (알루미늄 6063-T5 프레임)',
    nodes: [
      { step: '1. 협력사 납품 (Vendor)', desc: '동국알미늄(베트남) 생산 및 출하', items: ['MTC (성적서 확인 완료)'], icon: <Truck size={20}/>, color: 'text-slate-600 bg-slate-50 border-slate-200' },
      { step: '2. 자재 입고 (IQC)', desc: 'QA 수입검사 (치수 및 표면 검사)', items: ['입고일: 2026-05-25', '검사결과: Pass'], icon: <Box size={20}/>, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
      { step: '3. 생산 투입 (WIP)', desc: 'CNC 가공 (절단 및 타공)', items: ['사용된 완제품 LOT: FG-UNIT-1001, FG-UNIT-1002'], icon: <Factory size={20}/>, color: 'text-amber-600 bg-amber-50 border-amber-200' },
    ]
  }
};

// 💡 컴포넌트 이름 변경: LotTraceability -> ProductionLotTracker
export default function ProductionLotTracker({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [scanInput, setScanInput] = useState('');
  const [traceResult, setTraceResult] = useState<any>(null);
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanInput.trim()) return;

    const data = mockTraceData[scanInput.trim().toUpperCase()];
    if (data) {
      setTraceResult(data);
      setError(false);
    } else {
      setTraceResult(null);
      setError(true);
    }
    inputRef.current?.blur();
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><GitBranch size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 min-h-0 gap-6">
        
        {/* 스캐너 입력부 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 shrink-0 flex flex-col items-center justify-center">
          <div className="max-w-2xl w-full">
            <label className="flex items-center gap-2 text-sm font-black text-slate-700 mb-3">
              <ScanLine size={18} className="text-emerald-600" /> 스캐너로 바코드/QR을 스캔하거나 LOT 번호를 직접 입력하세요
            </label>
            <form onSubmit={handleScan} className="relative flex items-center">
              <div className="absolute left-4 text-slate-400"><Search size={20}/></div>
              <input 
                ref={inputRef}
                type="text" 
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value)}
                placeholder="예: FG-UNIT-1001 또는 AL-LOT-0528"
                className="w-full pl-12 pr-32 py-4 bg-slate-50 border-2 border-emerald-200 rounded-xl text-lg font-black text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all shadow-inner uppercase placeholder:normal-case placeholder:text-slate-400 placeholder:font-bold"
                autoFocus
              />
              <button type="submit" className="absolute right-2 px-6 py-2.5 bg-emerald-600 text-white font-black rounded-lg hover:bg-emerald-700 transition-colors shadow-sm">
                추적 실행
              </button>
            </form>
            {error && (
              <p className="mt-3 text-sm font-bold text-rose-500 flex items-center gap-1">
                <AlertTriangle size={16}/> 조회된 이력이 없습니다. 올바른 LOT 번호를 스캔해주세요.
              </p>
            )}
          </div>
        </div>

        {/* LOT 이력 시각화 트리 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-y-auto custom-scrollbar p-8">
          {traceResult ? (
            <div className="max-w-5xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
              
              <div className="mb-8 border-b-2 border-slate-800 pb-4">
                <p className="text-sm font-bold text-emerald-600 mb-1">스캔된 대상 객체 (Target LOT)</p>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">{traceResult.target}</h2>
                <p className="text-lg font-bold text-slate-500 mt-1">{traceResult.type}</p>
              </div>

              {/* 가로형 타임라인 */}
              <div className="relative">
                <div className="absolute top-8 left-10 right-10 h-1 bg-slate-200 z-0 hidden md:block"></div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
                  {traceResult.nodes.map((node: any, index: number) => (
                    <div key={index} className="flex flex-col items-center md:items-start text-center md:text-left relative">
                      
                      {/* 화살표 */}
                      {index < traceResult.nodes.length - 1 && (
                        <div className="hidden md:block absolute top-6 right-[-20px] text-slate-300">
                          <ArrowRight size={24}/>
                        </div>
                      )}

                      <div className={`w-16 h-16 rounded-2xl border-4 flex items-center justify-center mb-4 shadow-sm mx-auto md:mx-0 bg-white ${node.color}`}>
                        {node.icon}
                      </div>

                      <h3 className="text-[15px] font-black text-slate-800 mb-1 px-2 md:px-0 bg-white">{node.step}</h3>
                      <p className="text-xs font-bold text-slate-500 mb-3 px-2 md:px-0 bg-white">{node.desc}</p>
                      
                      <div className="w-full bg-slate-50 rounded-xl p-3 border border-slate-200 text-left shadow-inner">
                        <ul className="space-y-1.5">
                          {node.items.map((item: string, i: number) => (
                            <li key={i} className="text-xs font-bold text-slate-700 flex items-start gap-1.5 leading-tight">
                              <span className="text-emerald-500 font-black mt-[2px]">•</span> {item}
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
            <div className="h-full flex flex-col items-center justify-center text-slate-300">
              <GitBranch size={80} className="mb-4 opacity-20" />
              <p className="text-xl font-black text-slate-400">LOT 이력 대기중</p>
              <p className="text-sm font-bold mt-2 text-slate-400">상단에서 바코드를 스캔하시면 제조 파이프라인 이력이 표시됩니다.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}