import { useState, useEffect } from 'react';
import { Cpu, Scan, Scale, Wifi, Zap, Settings2, Link as LinkIcon, Unlink, Activity } from 'lucide-react';

export default function HardwareInterface() {
  // 장비 연결 상태
  const [plcStatus, setPlcStatus] = useState('connected'); // connected, disconnected
  const [scaleStatus, setScaleStatus] = useState('disconnected');
  const [scannerStatus, setScannerStatus] = useState('connected');

  // 실시간 수집 데이터 시뮬레이션
  const [plcData, setPlcData] = useState({ temp: 185.4, rpm: 1200, pressure: 45.2 });
  const [weight, setWeight] = useState('0.000');
  const [lastScan, setLastScan] = useState('B-7729104 (합격)');

  // PLC 데이터 실시간 변동 시뮬레이션
  useEffect(() => {
    if (plcStatus === 'connected') {
      const interval = setInterval(() => {
        setPlcData(prev => ({
          temp: +(prev.temp + (Math.random() - 0.5)).toFixed(1),
          rpm: Math.floor(prev.rpm + (Math.random() * 20 - 10)),
          pressure: +(prev.pressure + (Math.random() - 0.5) * 0.5).toFixed(1)
        }));
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [plcStatus]);

  // 저울 데이터 연동 시뮬레이션 (Web Serial API 가상 연동)
  const connectScale = () => {
    setScaleStatus('connecting');
    setTimeout(() => {
      setScaleStatus('connected');
      setWeight('12.450'); // 가상의 첫 측정값
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* 헤더 */}
      <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black mb-2 flex items-center">
            <Cpu className="w-8 h-8 mr-4 text-emerald-400" /> 하드웨어 인터페이스 (IoT Edge)
          </h2>
          <p className="text-slate-400 font-medium">PLC, 전자저울, 바코드 스캐너 등 현장 기기의 실시간 데이터를 직접 수신합니다.</p>
        </div>
        <div className="flex space-x-2">
          <span className="flex items-center bg-slate-800 px-4 py-2 rounded-lg text-sm font-bold text-emerald-400 border border-slate-700">
            <Wifi className="w-4 h-4 mr-2" /> Edge Server Online
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* 1. PLC (설비 제어기) 연동 카드 */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50">
            <h3 className="text-xl font-black text-gray-800 flex items-center">
              <Zap className="w-6 h-6 mr-2 text-indigo-600" /> PLC (압출기 1호기)
            </h3>
            {plcStatus === 'connected' ? (
              <span className="flex items-center text-emerald-600 text-sm font-bold px-3 py-1 bg-emerald-50 rounded-full animate-pulse">
                <Activity className="w-4 h-4 mr-1" /> 연동중
              </span>
            ) : (
              <span className="text-rose-500 text-sm font-bold">연결 끊김</span>
            )}
          </div>
          <div className="p-6 flex-1 space-y-4">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="text-gray-500 font-bold text-sm">실린더 온도</span>
              <span className="font-mono font-black text-xl text-slate-800">{plcData.temp} °C</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="text-gray-500 font-bold text-sm">모터 회전수</span>
              <span className="font-mono font-black text-xl text-slate-800">{plcData.rpm} RPM</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="text-gray-500 font-bold text-sm">사출 압력</span>
              <span className="font-mono font-black text-xl text-slate-800">{plcData.pressure} MPa</span>
            </div>
          </div>
          <div className="p-4 bg-gray-50 border-t border-gray-100">
            <button className="w-full py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-100 flex justify-center items-center">
              <Settings2 className="w-4 h-4 mr-2" /> OPC UA 통신 설정
            </button>
          </div>
        </div>

        {/* 2. 산업용 전자저울 (RS232 / Web Serial) */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50">
            <h3 className="text-xl font-black text-gray-800 flex items-center">
              {/* 💡 MonitorWeight 대신 Scale 로 수정된 부분 */}
              <Scale className="w-6 h-6 mr-2 text-sky-600" /> 카스(CAS) 전자저울
            </h3>
            {scaleStatus === 'connected' ? (
              <span className="text-sky-600 text-sm font-bold px-3 py-1 bg-sky-50 rounded-full">연결됨</span>
            ) : (
              <span className="text-gray-400 text-sm font-bold">대기중</span>
            )}
          </div>
          <div className="p-6 flex-1 flex flex-col items-center justify-center">
            <div className="text-gray-500 font-bold mb-2">현재 측정 중량</div>
            <div className={`text-5xl font-mono font-black py-6 px-8 rounded-2xl border-4 ${scaleStatus === 'connected' ? 'border-sky-500 text-sky-600 bg-sky-50' : 'border-gray-200 text-gray-400 bg-gray-50'}`}>
              {weight} <span className="text-2xl">kg</span>
            </div>
          </div>
          <div className="p-4 bg-gray-50 border-t border-gray-100">
            {scaleStatus === 'disconnected' ? (
              <button onClick={connectScale} className="w-full py-3 bg-sky-600 text-white rounded-xl font-bold hover:bg-sky-700 flex justify-center items-center shadow-md transition-all">
                <LinkIcon className="w-5 h-5 mr-2" /> Web Serial 포트 연결
              </button>
            ) : scaleStatus === 'connecting' ? (
              <button disabled className="w-full py-3 bg-sky-400 text-white rounded-xl font-bold flex justify-center items-center cursor-not-allowed">
                <Activity className="w-5 h-5 mr-2 animate-spin" /> 포트 스캔 중...
              </button>
            ) : (
              <button onClick={() => setScaleStatus('disconnected')} className="w-full py-3 bg-white border-2 border-rose-200 text-rose-500 rounded-xl font-bold hover:bg-rose-50 flex justify-center items-center transition-all">
                <Unlink className="w-5 h-5 mr-2" /> 연결 해제
              </button>
            )}
          </div>
        </div>

        {/* 3. 바코드/QR 스캐너 (USB HID) */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50">
            <h3 className="text-xl font-black text-gray-800 flex items-center">
              <Scan className="w-6 h-6 mr-2 text-amber-500" /> 고정형 QR 스캐너
            </h3>
            <span className="text-emerald-600 text-sm font-bold px-3 py-1 bg-emerald-50 rounded-full">수신 대기중</span>
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex-1 bg-gray-800 rounded-xl p-4 flex flex-col justify-end relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500/30 animate-pulse"></div>
              <p className="text-gray-400 text-xs font-mono mb-1">최근 스캔 로그 (COM3)</p>
              <p className="text-amber-400 font-mono font-bold">{'>'} B-7729102 (합격)</p>
              <p className="text-amber-400 font-mono font-bold">{'>'} B-7729103 (합격)</p>
              <p className="text-emerald-400 font-mono font-black text-lg mt-2 flex items-center">
                {'>'} {lastScan} <span className="w-2 h-5 bg-emerald-400 ml-1 animate-ping"></span>
              </p>
            </div>
          </div>
          <div className="p-4 bg-gray-50 border-t border-gray-100">
            <p className="text-xs text-gray-500 text-center font-bold">스캐너 입력은 키보드 이벤트(HID)로 자동 캡처됩니다.</p>
          </div>
        </div>

      </div>
    </div>
  );
}