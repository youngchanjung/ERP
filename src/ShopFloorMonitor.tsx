import { useState, useEffect } from 'react';
import { Zap, AlertTriangle, CheckCircle, Clock, Server } from 'lucide-react';

export default function ShopFloorMonitor() {
  const [timestamp, setTimestamp] = useState(new Date().toLocaleTimeString());

  // 5초마다 새로고침 시뮬레이션 (실제로는 API 폴링 로직이 들어갑니다)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimestamp(new Date().toLocaleTimeString());
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full bg-slate-900 text-white p-8 overflow-hidden flex flex-col">
      {/* 헤더 */}
      <div className="flex justify-between items-center mb-8 border-b border-slate-700 pb-4">
        <h1 className="text-4xl font-black text-white flex items-center">
          <Zap className="w-10 h-10 mr-4 text-yellow-400" /> 생산 현장 실시간 관제 (Andon)
        </h1>
        <div className="text-right">
          <div className="text-sm text-slate-400 font-bold">마지막 갱신</div>
          <div className="text-2xl font-mono font-bold text-emerald-400">{timestamp}</div>
        </div>
      </div>

      {/* KPI 그리드 */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {[
          { label: '목표 달성률', value: '94.2%', color: 'text-emerald-400' },
          { label: '가동 설비', value: '14 / 16', color: 'text-blue-400' },
          { label: '현재 생산량', value: '1,280 EA', color: 'text-white' },
          { label: '진행 이슈', value: '1 건', color: 'text-red-400' },
        ].map((kpi, i) => (
          <div key={i} className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-slate-400 font-bold mb-2">{kpi.label}</p>
            <h2 className={`text-4xl font-black ${kpi.color}`}>{kpi.value}</h2>
          </div>
        ))}
      </div>

      {/* 설비 상황판 */}
      <div className="flex-1 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-slate-800 p-6 rounded-2xl border border-slate-700">
          <h3 className="text-xl font-bold mb-6 text-slate-300">설비별 실시간 가동 현황</h3>
          <div className="grid grid-cols-2 gap-4">
            {['압출기 1호기', '압출기 2호기', '도장 라인 A', '도장 라인 B', '프레스 500t', 'CNC 가공기'].map((name, i) => (
              <div key={i} className="bg-slate-700 p-4 rounded-xl flex justify-between items-center">
                <span className="font-bold text-lg">{name}</span>
                <span className="px-3 py-1 bg-emerald-900 text-emerald-300 rounded-full text-xs font-bold animate-pulse">● 가동중</span>
              </div>
            ))}
          </div>
        </div>

        {/* 이슈 알림창 */}
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
          <h3 className="text-xl font-bold mb-6 text-slate-300">진행 중인 이슈 (이벤트)</h3>
          <div className="bg-red-900/20 border border-red-700/50 p-4 rounded-xl">
            <div className="flex items-center text-red-400 font-bold mb-2">
              <AlertTriangle className="w-5 h-5 mr-2" /> 프레스 500t 온도 이상
            </div>
            <p className="text-sm text-slate-300">기준 온도 초과로 인한 정지 주의 (10:45 발생)</p>
          </div>
        </div>
      </div>
    </div>
  );
}