import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 💡 라우팅 이동을 위한 훅 추가
import { 
  TrendingUp, Users, Factory, ShoppingCart, 
  DollarSign, Package, Activity, AlertTriangle, 
  Clock, CheckCircle, ArrowRight, BarChart3,
  Wallet, Truck, ShieldCheck, Zap, Boxes, LayoutDashboard
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function Dashboard({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const navigate = useNavigate(); // 💡 네비게이션 함수 초기화

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNum = (num: number) => num.toLocaleString('ko-KR');
  const formatMillions = (num: number) => (num / 1000000).toLocaleString('ko-KR', { maximumFractionDigits: 0 });

  // 💡 경영진 핵심 KPI 데이터 (시뮬레이션)
  const kpis = {
    revenue: 1250000000,
    targetRevenue: 1500000000,
    opProfit: 185000000,
    cashBalance: 845000000,
    inventoryValue: 2500000000,
  };

  return (
    <div className="w-full h-full flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f4f6f9] overflow-y-auto custom-scrollbar pb-10">
      
      {/* 💡 표준 UI/UX 헤더 영역 (회계 전표 관리와 동일한 디자인 테마 적용) */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <LayoutDashboard size={24}/>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">전사 통합 관제 대시보드 (Executive Dashboard)</h1>
            <p className="text-xs text-[#64748b] mt-1">IUES 전사 자원 관리 시스템 - 경영진 실시간 관제 센터</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 px-5 py-2.5 rounded-xl border border-slate-200">
          <div>
            <p className="text-[10px] font-bold text-slate-500 text-right">실시간 기준 일시</p>
            <p className="text-sm font-black text-slate-800 tracking-wider">
              {currentTime.toLocaleDateString('ko-KR')} {currentTime.toLocaleTimeString('ko-KR')}
            </p>
          </div>
          <Clock size={16} className="text-slate-400 ml-2" />
        </div>
      </div>

      {/* 💡 최상단: 재무 및 핵심 KPI (Finance & Overview) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200/80 flex flex-col relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 text-blue-50 opacity-50 group-hover:scale-110 transition-transform"><TrendingUp size={120}/></div>
          <p className="text-sm font-black text-slate-500 mb-1 z-10 flex items-center gap-2"><TrendingUp size={16} className="text-blue-500"/> 당월 누적 수주/매출</p>
          <p className="text-3xl font-black text-slate-900 z-10 mt-2">{formatMillions(kpis.revenue)} <span className="text-base font-bold text-slate-500">백만원</span></p>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden z-10">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(kpis.revenue / kpis.targetRevenue) * 100}%` }}></div>
          </div>
          <p className="text-xs font-bold text-slate-400 mt-2 z-10 text-right">목표 달성률 {((kpis.revenue / kpis.targetRevenue) * 100).toFixed(1)}%</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200/80 flex flex-col relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 text-emerald-50 opacity-50 group-hover:scale-110 transition-transform"><BarChart3 size={120}/></div>
          <p className="text-sm font-black text-slate-500 mb-1 z-10 flex items-center gap-2"><BarChart3 size={16} className="text-emerald-500"/> 당월 예상 영업이익</p>
          <p className="text-3xl font-black text-slate-900 z-10 mt-2">{formatMillions(kpis.opProfit)} <span className="text-base font-bold text-slate-500">백만원</span></p>
          <div className="mt-auto pt-4 flex items-center gap-2 text-emerald-600 z-10 font-bold text-sm">
            <TrendingUp size={16}/> 전월 대비 +12.5% 상승
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200/80 flex flex-col relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 text-violet-50 opacity-50 group-hover:scale-110 transition-transform"><Wallet size={120}/></div>
          <p className="text-sm font-black text-slate-500 mb-1 z-10 flex items-center gap-2"><Wallet size={16} className="text-violet-500"/> 가용 자금 (Cash Balance)</p>
          <p className="text-3xl font-black text-slate-900 z-10 mt-2">{formatMillions(kpis.cashBalance)} <span className="text-base font-bold text-slate-500">백만원</span></p>
          <div className="mt-auto pt-4 flex items-center gap-2 text-violet-600 z-10 font-bold text-sm">
            <CheckCircle size={16}/> 유동성 확보 상태 양호
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200/80 flex flex-col relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 text-amber-50 opacity-50 group-hover:scale-110 transition-transform"><Boxes size={120}/></div>
          <p className="text-sm font-black text-slate-500 mb-1 z-10 flex items-center gap-2"><Boxes size={16} className="text-amber-500"/> 통합 재고 자산 가치</p>
          <p className="text-3xl font-black text-slate-900 z-10 mt-2">{formatMillions(kpis.inventoryValue)} <span className="text-base font-bold text-slate-500">백만원</span></p>
          <div className="mt-auto pt-4 flex items-center gap-2 text-amber-600 z-10 font-bold text-sm">
            <AlertTriangle size={16}/> 일부 원자재 안전재고 미달
          </div>
        </div>
      </div>

      {/* 💡 중앙 영역: 4대 핵심 모듈 상세 대시보드 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 flex-1 min-h-0">
        
        {/* 1. 영업 & CRM (Sales) */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <span className="p-2 bg-blue-100 text-blue-600 rounded-lg"><TrendingUp size={18}/></span> 영업 / 수주 현황
            </h2>
            {/* 💡 [수주 계약 원장] 라우팅 연결 */}
            <button onClick={() => navigate('/sales-order')} className="text-xs font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
              상세보기 &rarr;
            </button>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-black text-xs">A테크</div>
                <div><p className="font-bold text-slate-800">프레스 부품 대량 수주건</p><p className="text-xs text-slate-500">2026-05-25 | 납기 06-15</p></div>
              </div>
              <div className="text-right"><p className="font-black text-slate-800 text-base">{formatNum(150000000)}</p><p className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded">생산 대기</p></div>
            </div>
            <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-xs">M사</div>
                <div><p className="font-bold text-slate-800">자동화 설비 파츠 납품</p><p className="text-xs text-slate-500">2026-05-24 | 납기 06-10</p></div>
              </div>
              <div className="text-right"><p className="font-black text-slate-800 text-base">{formatNum(85000000)}</p><p className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded">생산 진행중</p></div>
            </div>
            <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-black text-xs">B공업</div>
                <div><p className="font-bold text-slate-800">샘플 초도 물량 발주</p><p className="text-xs text-slate-500">2026-05-20 | 납기 05-30</p></div>
              </div>
              <div className="text-right"><p className="font-black text-slate-800 text-base">{formatNum(12000000)}</p><p className="text-[10px] font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded">출하 대기</p></div>
            </div>
          </div>
        </div>

        {/* 2. 생산 & 품질 (Manufacturing) */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <span className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><Factory size={18}/></span> 생산 / 설비 관제 (OEE)
            </h2>
            {/* 💡 [생산 관제 센터] 라우팅 연결 */}
            <button onClick={() => navigate('/factory')} className="text-xs font-bold text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors">
              공장 대시보드 &rarr;
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs font-bold text-slate-500 mb-1">설비 가동률</p>
              <p className="text-2xl font-black text-emerald-600">88.5%</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs font-bold text-slate-500 mb-1">성능 효율</p>
              <p className="text-2xl font-black text-blue-600">92.0%</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs font-bold text-slate-500 mb-1">품질 합격률</p>
              <p className="text-2xl font-black text-indigo-600">99.8%</p>
            </div>
          </div>

          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-xl text-red-800">
              <AlertTriangle size={18} className="text-red-500 shrink-0"/>
              <div className="flex-1"><p className="text-sm font-black">CNC 2호기 비정상 정지 (Andon)</p><p className="text-xs text-red-600/80">공무팀 점검 중 (다운타임 15분째)</p></div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800">
              <ShieldCheck size={18} className="text-emerald-500 shrink-0"/>
              <div className="flex-1"><p className="text-sm font-black">A테크 납품건 최종 품질검사(OQC) 통과</p><p className="text-xs text-emerald-600/80">합격률 100% / 출하 지시 완료</p></div>
            </div>
          </div>
        </div>

        {/* 3. 구매 & 자재 (Purchasing & Inventory) */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <span className="p-2 bg-amber-100 text-amber-600 rounded-lg"><ShoppingCart size={18}/></span> 구매 / SCM 현황
            </h2>
            {/* 💡 [스마트 발주] 라우팅 연결 */}
            <button onClick={() => navigate('/smart-po')} className="text-xs font-bold text-amber-600 hover:bg-amber-50 px-3 py-1.5 rounded-lg transition-colors">
              스마트 발주 &rarr;
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
              <div className="p-3 bg-white rounded-full shadow-sm text-slate-600"><Truck size={20}/></div>
              <div><p className="text-xs font-bold text-slate-500">입고 대기 물량</p><p className="text-xl font-black text-slate-800">12<span className="text-sm font-medium"> 건</span></p></div>
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-center gap-4">
              <div className="p-3 bg-white rounded-full shadow-sm text-amber-600"><AlertTriangle size={20}/></div>
              <div><p className="text-xs font-bold text-amber-700">안전재고 미달 품목</p><p className="text-xl font-black text-amber-700">3<span className="text-sm font-medium"> 건</span></p></div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden text-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                <tr><th className="p-3">품목명</th><th className="p-3 text-right">현재고</th><th className="p-3 text-center">상태</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="p-3 font-bold text-slate-700">CR 1.0T 철판</td><td className="p-3 text-right font-black text-rose-500">800 EA</td><td className="p-3 text-center"><span className="px-2 py-0.5 bg-rose-100 text-rose-700 rounded text-[10px] font-bold">긴급 발주요망</span></td></tr>
                <tr><td className="p-3 font-bold text-slate-700">AL 프로파일</td><td className="p-3 text-right font-black text-slate-700">1,500 EA</td><td className="p-3 text-center"><span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-[10px] font-bold">발주 진행중</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. 인사 & 근태 (HR & Payroll) */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <span className="p-2 bg-purple-100 text-purple-600 rounded-lg"><Users size={18}/></span> 인사 / 근태 현황
            </h2>
            {/* 💡 [인사 현황] 라우팅 연결 */}
            <button onClick={() => navigate('/hr-status')} className="text-xs font-bold text-purple-600 hover:bg-purple-50 px-3 py-1.5 rounded-lg transition-colors">
              인사 현황 &rarr;
            </button>
          </div>
          
          <div className="flex gap-4 mb-6">
            <div className="flex-1 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 border-4 border-emerald-500 flex items-center justify-center text-xl font-black text-slate-800 shadow-sm">42</div>
              <p className="text-xs font-bold text-slate-500 mt-2">정상 출근</p>
            </div>
            <div className="flex-1 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 border-4 border-amber-400 flex items-center justify-center text-xl font-black text-slate-800 shadow-sm">3</div>
              <p className="text-xs font-bold text-slate-500 mt-2">지각/조퇴</p>
            </div>
            <div className="flex-1 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 border-4 border-rose-400 flex items-center justify-center text-xl font-black text-slate-800 shadow-sm">2</div>
              <p className="text-xs font-bold text-slate-500 mt-2">연차/결근</p>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-auto">
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm font-bold text-slate-600 flex items-center gap-2"><Wallet size={16} className="text-purple-500"/> 당월 누적 예상 인건비</p>
              <p className="text-lg font-black text-purple-700">{formatNum(145000000)} <span className="text-xs text-slate-500">원</span></p>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full rounded-full" style={{ width: '85%' }}></div>
            </div>
            <p className="text-xs text-slate-400 text-right mt-1">예산 대비 85% 소진</p>
          </div>
        </div>

      </div>
    </div>
  );
}