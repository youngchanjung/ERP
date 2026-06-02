import { useState } from 'react';
import { Activity, Cpu, HardDrive, Server, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

export default function HealthCheck() {
  const [metrics] = useState({
    cpu: 42,
    memory: 68,
    dbLatency: 18,
    uptime: '99.98%'
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg flex items-center justify-between text-white">
        <h2 className="text-2xl font-black flex items-center">
          <Activity className="w-8 h-8 mr-4 text-emerald-400" /> 시스템 인프라 관제 (Health Check)
        </h2>
        <button className="flex items-center bg-white text-slate-800 px-6 py-2 rounded-xl font-bold hover:bg-gray-100">
          <RefreshCw className="w-4 h-4 mr-2" /> 새로고침
        </button>
      </div>

      {/* 실시간 메트릭 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'CPU 사용량', value: `${metrics.cpu}%`, icon: Cpu, color: 'text-blue-500' },
          { label: '메모리 사용량', value: `${metrics.memory}%`, icon: HardDrive, color: 'text-purple-500' },
          { label: 'DB 응답속도', value: `${metrics.dbLatency}ms`, icon: Server, color: 'text-amber-500' },
          { label: '시스템 가동률', value: metrics.uptime, icon: CheckCircle, color: 'text-emerald-500' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <item.icon className={`w-8 h-8 mb-4 ${item.color}`} />
            <p className="text-gray-500 text-sm font-bold">{item.label}</p>
            <h3 className="text-2xl font-black text-gray-800">{item.value}</h3>
          </div>
        ))}
      </div>

      {/* 상태 로그 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h3 className="font-bold text-gray-800 mb-6 flex items-center">
          <Server className="w-5 h-5 mr-2 text-indigo-600" /> 서비스 상태 상세
        </h3>
        <div className="space-y-4">
          {['API 서버 (Node.js)', '데이터베이스 (PostgreSQL)', 'Redis 캐시', '프론트엔드 (React)'].map((service) => (
            <div key={service} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
              <span className="font-bold text-gray-700">{service}</span>
              <div className="flex items-center text-emerald-600 font-bold">
                <CheckCircle className="w-5 h-5 mr-2" /> 정상 가동
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}