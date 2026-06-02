import { useState } from 'react';
import { QrCode, CheckSquare, Package, AlertTriangle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FieldMode() {
  const navigate = useNavigate();

  const menuItems = [
    { label: 'QR 스캔', icon: QrCode, color: 'bg-blue-500' },
    { label: '공정 보고', icon: CheckSquare, color: 'bg-emerald-500' },
    { label: '재고 확인', icon: Package, color: 'bg-indigo-500' },
    { label: '장비 알람', icon: AlertTriangle, color: 'bg-amber-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      {/* 상단 헤더 */}
      <div className="flex items-center justify-between mb-8 pt-4">
        <button onClick={() => navigate('/')} className="p-4 bg-gray-800 rounded-2xl">
          <ArrowLeft className="w-8 h-8" />
        </button>
        <h1 className="text-2xl font-black">현장 작업 모드</h1>
        <div className="w-16"></div> {/* 정렬용 */}
      </div>

      {/* 대형 버튼 그리드 */}
      <div className="grid grid-cols-2 gap-4">
        {menuItems.map((item, idx) => (
          <button key={idx} className={`${item.color} h-40 rounded-3xl flex flex-col items-center justify-center shadow-lg transition-transform active:scale-95`}>
            <item.icon className="w-16 h-16 mb-4" />
            <span className="text-xl font-bold">{item.label}</span>
          </button>
        ))}
      </div>

      {/* 하단 시스템 상태 */}
      <div className="mt-8 p-6 bg-gray-800 rounded-3xl border border-gray-700">
        <p className="text-gray-400 font-bold mb-2">실시간 상태</p>
        <div className="flex justify-between items-center">
          <p className="text-2xl font-black">정상 가동 중</p>
          <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}