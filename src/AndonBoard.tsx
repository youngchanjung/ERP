import React, { useState, useEffect } from 'react';
import { 
  AlertOctagon, CheckCircle, Wrench, PackageX, 
  ShieldAlert, Clock, BellRing, Activity, 
  Volume2, User, Play, Check
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '안돈 상황판 (Andon Board)', desc: '생산 라인의 이상 발생을 실시간으로 감지하고 신속한 조치를 관제합니다.',
    btnSound: '경보음 (ON/OFF)',
    
    sumActive: '현재 발생 알람', sumUnack: '미조치 알람', sumMttr: '평균 조치 시간(MTTR)', sumOee: '종합 가동률',
    
    statusNormal: '정상 가동', statusMaterial: '자재 부족', statusEquip: '설비 고장', statusQuality: '품질 이상',
    
    secActiveAlerts: '실시간 안돈 발생 로그',
    colLine: '발생 설비 / 공정', colType: '이상 유형', colTime: '발생 및 조치 시간', 
    colStatus: '상태', colAction: '대응 액션',
    
    alertNew: '발생 (대기중)', alertStarted: '조치 준비중', alertInProgress: '조치 진행중', alertResolved: '조치 완료',
    btnStart: '조치 시작', btnInProgress: '조치 중', btnResolve: '조치 완료',
    
    lblElapsed: '총 경과', lblActionTime: '실제 조치',
    
    msgStart: '담당자로 지정되어 조치 준비를 시작합니다.',
    msgInProgress: '실제 수리 및 조치 작업을 시작합니다.',
    msgResolve: '조치가 완료되어 설비가 정상 가동으로 전환됩니다.'
  },
  EN: { 
    title: 'Andon Board', desc: 'Real-time monitoring of production line abnormalities and rapid response control.',
    btnSound: 'Siren (ON/OFF)',
    
    sumActive: 'Active Alerts', sumUnack: 'Unacknowledged', sumMttr: 'Avg MTTR', sumOee: 'Overall OEE',
    
    statusNormal: 'Running Normal', statusMaterial: 'Material Shortage', statusEquip: 'Equip Failure', statusQuality: 'Quality Issue',
    
    secActiveAlerts: 'Real-time Andon Logs',
    colLine: 'Equipment / Station', colType: 'Alert Type', colTime: 'Time Tracking', 
    colStatus: 'Status', colAction: 'Action',
    
    alertNew: 'New (Waiting)', alertStarted: 'Acknowledged', alertInProgress: 'In Progress', alertResolved: 'Resolved',
    btnStart: 'Start', btnInProgress: 'Work', btnResolve: 'Resolve',
    
    lblElapsed: 'Elapsed', lblActionTime: 'Action Time',
    
    msgStart: 'You are assigned. Preparation started.',
    msgInProgress: 'Actual repair/action started.',
    msgResolve: 'Alert resolved. Equipment returning to normal.'
  },
  VN: { 
    title: 'Bảng Andon', desc: 'Giám sát thời gian thực các bất thường của dây chuyền và kiểm soát phản hồi nhanh.',
    btnSound: 'Còi báo (BẬT/TẮT)',
    
    sumActive: 'Báo động Đang mở', sumUnack: 'Chưa xác nhận', sumMttr: 'T.gian Xử lý TB', sumOee: 'Hiệu suất (OEE)',
    
    statusNormal: 'Bình thường', statusMaterial: 'Thiếu Vật tư', statusEquip: 'Lỗi Thiết bị', statusQuality: 'Lỗi Chất lượng',
    
    secActiveAlerts: 'Nhật ký Andon Trực tiếp',
    colLine: 'Thiết bị / Trạm', colType: 'Loại Lỗi', colTime: 'Thời gian theo dõi', 
    colStatus: 'Trạng thái', colAction: 'Hành động',
    
    alertNew: 'Mới (Chờ)', alertStarted: 'Đã nhận', alertInProgress: 'Đang xử lý', alertResolved: 'Đã giải quyết',
    btnStart: 'Bắt đầu', btnInProgress: 'Tiến hành', btnResolve: 'Hoàn thành',
    
    lblElapsed: 'Đã qua', lblActionTime: 'T.gian Xử lý',
    
    msgStart: 'Đã xác nhận. Đang chuẩn bị.',
    msgInProgress: 'Bắt đầu công việc sửa chữa thực tế.',
    msgResolve: 'Đã giải quyết xong. Thiết bị trở lại bình thường.'
  }
};

type AlertType = 'MATERIAL' | 'EQUIPMENT' | 'QUALITY' | 'NORMAL';
type ActionStatus = 'NEW' | 'STARTED' | 'IN_PROGRESS' | 'RESOLVED';

interface Station {
  id: string;
  name: string;
  type: AlertType;
}

interface AndonLog {
  id: string;
  stationId: string;
  stationName: string;
  type: AlertType;
  createdAt: number;
  startedAt?: number;
  inProgressAt?: number;
  resolvedAt?: number;
  status: ActionStatus;
  operator: string;
}

const NOW = Date.now();
const MIN = 60000;

// 초기 기기 및 공정 세팅
const initialStations: Station[] = [
  { id: 'MCH-001', name: 'CNC 1호기', type: 'NORMAL' },
  { id: 'MCH-002', name: 'CNC 2호기', type: 'EQUIPMENT' },
  { id: 'MCH-003', name: 'CNC 3호기', type: 'MATERIAL' },
  { id: 'L2-S1', name: '조립 라인 A (1공정)', type: 'QUALITY' },
  { id: 'L3-S1', name: '포장 라인 (외관검사)', type: 'NORMAL' },
];

// 초기 로그 세팅 (시간 계산을 위해 Date.now() 기준 오프셋 적용)
const initialLogs: AndonLog[] = [
  { id: 'ALT-004', stationId: 'L2-S1', stationName: '조립 라인 A (1공정)', type: 'QUALITY', createdAt: NOW - 20 * MIN, startedAt: NOW - 18 * MIN, inProgressAt: NOW - 10 * MIN, status: 'IN_PROGRESS', operator: '최반장' },
  { id: 'ALT-003', stationId: 'L3-S1', stationName: '포장 라인 (외관검사)', type: 'QUALITY', createdAt: NOW - 42 * MIN, startedAt: NOW - 40 * MIN, inProgressAt: NOW - 35 * MIN, resolvedAt: NOW - 5 * MIN, status: 'RESOLVED', operator: '김품질 대리' },
  { id: 'ALT-002', stationId: 'MCH-002', stationName: 'CNC 2호기', type: 'EQUIPMENT', createdAt: NOW - 15 * MIN, startedAt: NOW - 2 * MIN, status: 'STARTED', operator: '관리자' },
  { id: 'ALT-001', stationId: 'MCH-003', stationName: 'CNC 3호기', type: 'MATERIAL', createdAt: NOW - 8 * MIN, status: 'NEW', operator: '-' },
];

export default function AndonBoard({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [stations, setStations] = useState<Station[]>(initialStations);
  const [logs, setLogs] = useState<AndonLog[]>(initialLogs);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // 💡 실시간 시간 트래킹을 위한 초 단위 타이머
  const [currentTime, setCurrentTime] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 대응 액션 핸들러
  const handleStart = (id: string) => {
    setLogs(logs.map(l => l.id === id ? { ...l, status: 'STARTED', startedAt: Date.now(), operator: '관리자' } : l));
  };

  const handleInProgress = (id: string) => {
    setLogs(logs.map(l => l.id === id ? { ...l, status: 'IN_PROGRESS', inProgressAt: Date.now() } : l));
  };

  const handleResolve = (id: string, stationId: string) => {
    setLogs(logs.map(l => l.id === id ? { ...l, status: 'RESOLVED', resolvedAt: Date.now() } : l));
    setStations(stations.map(s => s.id === stationId ? { ...s, type: 'NORMAL' } : s));
  };

  // 시간 포맷팅 헬퍼
  const formatTime = (ts: number) => new Date(ts).toLocaleTimeString('en-US', {hour: '2-digit', minute:'2-digit'});
  const getElapsedMinutes = (start: number, end: number) => Math.floor((end - start) / MIN);

  const getStyleByType = (type: AlertType) => {
    switch (type) {
      case 'NORMAL': return { bg: 'bg-emerald-50', border: 'border-emerald-500', text: 'text-emerald-700', icon: CheckCircle, label: t.statusNormal, pulse: false };
      case 'MATERIAL': return { bg: 'bg-amber-100', border: 'border-amber-500', text: 'text-amber-800', icon: PackageX, label: t.statusMaterial, pulse: true };
      case 'EQUIPMENT': return { bg: 'bg-rose-100', border: 'border-rose-600', text: 'text-rose-800', icon: Wrench, label: t.statusEquip, pulse: true };
      case 'QUALITY': return { bg: 'bg-purple-100', border: 'border-purple-500', text: 'text-purple-800', icon: ShieldAlert, label: t.statusQuality, pulse: true };
    }
  };

  const activeAlertsCount = logs.filter(l => l.status !== 'RESOLVED').length;
  const unackAlertsCount = logs.filter(l => l.status === 'NEW').length;

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl relative overflow-hidden">
            {activeAlertsCount > 0 && <span className="absolute inset-0 bg-rose-200 opacity-50 animate-ping rounded-xl"></span>}
            <AlertOctagon size={28} className="relative z-10"/>
          </div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black transition-colors shadow-sm border
              ${soundEnabled ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-white text-slate-400 border-slate-200'}`}
          >
            {soundEnabled ? <Volume2 size={18}/> : <Volume2 size={18} className="opacity-50"/>}
            {t.btnSound}
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:hidden">
        <div className="bg-rose-50 p-6 rounded-2xl border-2 border-rose-300 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><BellRing size={14}/> {t.sumActive}</p>
          <p className="text-4xl font-black text-rose-700 relative z-10">{activeAlertsCount} <span className="text-base font-bold text-rose-500">건</span></p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-amber-600 flex items-center gap-1.5 mb-2"><AlertOctagon size={14}/> {t.sumUnack}</p>
          <p className="text-3xl font-black text-amber-700">{unackAlertsCount} <span className="text-base font-bold text-amber-500">건</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Clock size={14}/> {t.sumMttr}</p>
          <p className="text-3xl font-black text-slate-800">18 <span className="text-base font-bold text-slate-500">Mins</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Activity size={14}/> {t.sumOee}</p>
          <p className="text-3xl font-black text-slate-800">82.5 <span className="text-base font-bold text-slate-500">%</span></p>
        </div>
      </div>

      {/* 실시간 기기 현황판 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stations.map(station => {
          const style = getStyleByType(station.type);
          const Icon = style.icon;
          
          // 해당 기기의 활성 알람 찾기 및 경과 시간 계산
          const activeLog = logs.find(l => l.stationId === station.id && l.status !== 'RESOLVED');
          const elapsedMinutes = activeLog ? getElapsedMinutes(activeLog.createdAt, currentTime) : 0;
          
          return (
            <div 
              key={station.id} 
              className={`rounded-2xl p-5 border-2 shadow-sm flex flex-col justify-between h-40 transition-all
                ${style.bg} ${style.border} ${style.pulse ? 'ring-4 ring-offset-2 ring-rose-500/20 shadow-rose-500/30' : ''}`}
            >
              <div className="flex justify-between items-start">
                <h3 className={`font-black text-base truncate pr-2 ${style.text}`}>{station.name}</h3>
                <div className={`${style.pulse ? 'animate-bounce' : ''} ${style.text}`}>
                  <Icon size={24} />
                </div>
              </div>
              
              <div className="mt-auto">
                <span className={`inline-block px-3 py-1 rounded-lg text-xs font-black tracking-widest bg-white/60 mb-2 ${style.text}`}>
                  {style.label}
                </span>
                {station.type !== 'NORMAL' && (
                  <div className={`text-3xl font-black flex items-center gap-2 ${style.text}`}>
                    <Clock size={20}/> {elapsedMinutes} <span className="text-sm font-bold">Mins</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 💡 활성 안돈 로그 목록 (조치 액션 및 실시간 트래킹) */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col mt-2">
        <div className="p-5 bg-slate-900 border-b border-slate-800 flex justify-between items-center sticky top-0 z-10">
          <h3 className="text-sm font-black text-white flex items-center gap-2 tracking-widest"><AlertOctagon size={18} className="text-rose-500"/> {t.secActiveAlerts}</h3>
        </div>

        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[950px]">
            <thead className="bg-slate-50 border-b-2 border-slate-200 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-5 pl-6">{t.colLine}</th>
                <th className="p-5">{t.colType}</th>
                <th className="p-5">{t.colTime}</th>
                <th className="p-5 text-center">{t.colStatus}</th>
                <th className="p-5 text-center pr-6 w-40">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => {
                const style = getStyleByType(log.type);
                const isResolved = log.status === 'RESOLVED';
                
                // 시간 계산
                const totalElapsed = getElapsedMinutes(log.createdAt, log.resolvedAt || currentTime);
                const actionTime = log.inProgressAt ? getElapsedMinutes(log.inProgressAt, log.resolvedAt || currentTime) : 0;
                
                return (
                  <tr key={log.id} className={`transition-colors hover:bg-slate-50 ${isResolved ? 'opacity-50 grayscale bg-slate-50' : ''}`}>
                    <td className="p-5 pl-6">
                      <div className="flex flex-col">
                        <span className="font-black text-slate-900 text-base">{log.stationName}</span>
                        <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{log.id}</span>
                      </div>
                    </td>
                    <td className="p-5">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black border ${style.bg} ${style.border} ${style.text}`}>
                        <style.icon size={14}/> {style.label}
                      </span>
                    </td>
                    
                    {/* 💡 실시간 시간 트래킹 영역 */}
                    <td className="p-5">
                      <div className="flex flex-col gap-1">
                        <span className="font-bold text-slate-700 text-sm">{formatTime(log.createdAt)} 발생</span>
                        <div className="flex flex-col mt-0.5 space-y-0.5">
                          {!isResolved && (
                            <span className="text-[11px] font-black text-rose-600 flex items-center gap-1">
                              <Clock size={12}/> {t.lblElapsed}: {totalElapsed} 분
                            </span>
                          )}
                          {isResolved && (
                            <span className="text-[11px] font-black text-slate-500 flex items-center gap-1">
                              <Clock size={12}/> 총 소요: {totalElapsed} 분
                            </span>
                          )}
                          {(log.inProgressAt || isResolved) && (
                            <span className="text-[11px] font-black text-indigo-600 flex items-center gap-1">
                              <Activity size={12}/> {t.lblActionTime}: {actionTime} 분
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* 상태 표시 */}
                    <td className="p-5 text-center">
                      <div className="flex flex-col items-center gap-1">
                        {log.status === 'NEW' && <span className="px-2.5 py-1 bg-rose-100 text-rose-700 text-[10px] font-black rounded-md animate-pulse">{t.alertNew}</span>}
                        {log.status === 'STARTED' && <span className="px-2.5 py-1 bg-amber-100 text-amber-700 text-[10px] font-black rounded-md">{t.alertStarted}</span>}
                        {log.status === 'IN_PROGRESS' && <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-black rounded-md">{t.alertInProgress}</span>}
                        {log.status === 'RESOLVED' && <span className="px-2.5 py-1 bg-slate-100 text-slate-500 text-[10px] font-black rounded-md">{t.alertResolved}</span>}
                        
                        {log.operator !== '-' && <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 mt-1"><User size={10}/> {log.operator}</span>}
                      </div>
                    </td>

                    {/* 💡 3단계 대응 액션 버튼 */}
                    <td className="p-5 text-center pr-6">
                      {!isResolved ? (
                        <div className="flex flex-col justify-center">
                          {log.status === 'NEW' && (
                            <button onClick={() => handleStart(log.id)} className="flex items-center justify-center gap-1.5 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-[11px] font-black shadow-sm transition-colors w-full">
                              <Play size={12}/> {t.btnStart}
                            </button>
                          )}
                          {log.status === 'STARTED' && (
                            <button onClick={() => handleInProgress(log.id)} className="flex items-center justify-center gap-1.5 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-[11px] font-black shadow-md transition-colors w-full">
                              <Wrench size={12}/> {t.btnInProgress}
                            </button>
                          )}
                          {log.status === 'IN_PROGRESS' && (
                            <button onClick={() => handleResolve(log.id, log.stationId)} className="flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[11px] font-black shadow-md transition-colors w-full">
                              <Check size={12}/> {t.btnResolve}
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-slate-400">-</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              
              {logs.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <CheckCircle size={48} className="mb-4 text-emerald-400 opacity-50"/>
                      <p className="font-black text-lg text-slate-600">현재 발생한 안돈 알람이 없습니다.</p>
                      <p className="text-sm font-bold text-slate-400 mt-1">모든 기기가 정상 가동 중입니다.</p>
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