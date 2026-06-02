import { useState } from 'react';
import { Globe, Languages, MapPin, DollarSign, Search, Plus, CheckCircle, Save } from 'lucide-react';

export default function LocalizationManager() {
  const [translations] = useState([
    { id: 'menu.dashboard', keyName: '메인 대시보드', ko: '종합 대시보드', vn: 'Bảng điều khiển tổng hợp', en: 'Main Dashboard', status: '완료' },
    { id: 'btn.save', keyName: '저장 버튼', ko: '저장하기', vn: 'Lưu lại', en: 'Save', status: '완료' },
    { id: 'label.leadTime', keyName: '리드타임', ko: '소요 시간 (일)', vn: 'Thời gian thực hiện (ngày)', en: 'Lead Time (Days)', status: '완료' },
    { id: 'msg.error.db', keyName: 'DB 에러 메시지', ko: '서버와 통신할 수 없습니다.', vn: 'Không thể giao tiếp với máy chủ.', en: 'Cannot communicate with the server.', status: '검토필요' },
  ]);

  const [regions] = useState([
    { code: 'KR', name: '대한민국 (Korea)', currency: 'KRW (₩)', timezone: 'UTC+9 (KST)', active: true },
    { code: 'VN', name: '베트남 (Vietnam)', currency: 'VND (₫)', timezone: 'UTC+7 (ICT)', active: true },
    { code: 'US', name: '미국 (United States)', currency: 'USD ($)', timezone: 'UTC-5 (EST)', active: false },
  ]);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* 헤더 영역 */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 p-8 rounded-3xl text-white shadow-lg flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black mb-2 flex items-center">
            <Globe className="w-8 h-8 mr-4 text-emerald-400" /> 다국어 및 현지화 관리 (Localization)
          </h2>
          <p className="text-slate-300 font-medium">다중 사업장의 언어, 통화(KRW/VND), 시간대 설정을 통합 관리합니다.</p>
        </div>
        <button className="bg-emerald-600 px-6 py-3 rounded-xl font-bold hover:bg-emerald-500 flex items-center transition-colors">
          <Save className="w-5 h-5 mr-2" /> 전체 설정 저장
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 왼쪽: 지역 및 통화 설정 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <h3 className="text-xl font-black text-gray-800 mb-6 flex items-center">
            <MapPin className="w-6 h-6 mr-2 text-indigo-600" /> 활성 사업장 및 지역 설정
          </h3>
          <div className="space-y-4 flex-1">
            {regions.map((region) => (
              <div key={region.code} className={`p-4 rounded-xl border ${region.active ? 'border-indigo-200 bg-indigo-50' : 'border-gray-200 bg-gray-50 opacity-60'}`}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-gray-800">{region.name}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={region.active} readOnly />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
                <div className="text-sm text-gray-600 flex items-center mb-1">
                  <DollarSign className="w-4 h-4 mr-1 text-gray-400" /> 기준 통화: {region.currency}
                </div>
                <div className="text-sm text-gray-600 flex items-center">
                  <Globe className="w-4 h-4 mr-1 text-gray-400" /> 시간대: {region.timezone}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 font-bold hover:border-indigo-500 hover:text-indigo-600 transition-colors flex justify-center items-center">
            <Plus className="w-5 h-5 mr-1" /> 신규 지역 추가
          </button>
        </div>

        {/* 오른쪽: 번역 키(Dictionary) 관리 */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-xl font-black text-gray-800 mb-4 flex items-center">
              <Languages className="w-6 h-6 mr-2 text-sky-600" /> 시스템 번역 관리 (Translation Dictionary)
            </h3>
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input type="text" placeholder="번역 키 또는 텍스트 검색..." className="w-full pl-10 pr-4 py-2 border rounded-xl border-gray-200 focus:outline-none focus:border-sky-500" />
              </div>
              <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold flex items-center transition-colors">
                <Plus className="w-5 h-5 mr-1" /> 키 추가
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-bold sticky top-0">
                <tr>
                  <th className="p-4">Key ID / 설명</th>
                  <th className="p-4 border-l border-gray-200 bg-sky-50">한국어 (KO)</th>
                  <th className="p-4 border-l border-gray-200 bg-amber-50">베트남어 (VN)</th>
                  <th className="p-4 border-l border-gray-200">영어 (EN)</th>
                  <th className="p-4 text-center">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {translations.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="p-4">
                      <div className="font-mono text-xs text-sky-600 font-bold mb-1">{item.id}</div>
                      <div className="text-sm text-gray-500">{item.keyName}</div>
                    </td>
                    <td className="p-4 border-l border-gray-100">
                      <input type="text" defaultValue={item.ko} className="w-full bg-transparent border-b border-transparent focus:border-sky-400 focus:outline-none py-1" />
                    </td>
                    <td className="p-4 border-l border-gray-100">
                      <input type="text" defaultValue={item.vn} className="w-full bg-transparent border-b border-transparent focus:border-amber-400 focus:outline-none py-1" />
                    </td>
                    <td className="p-4 border-l border-gray-100">
                      <input type="text" defaultValue={item.en} className="w-full bg-transparent border-b border-transparent focus:border-gray-400 focus:outline-none py-1 text-gray-600" />
                    </td>
                    <td className="p-4 text-center">
                      {item.status === '완료' ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500 mx-auto" />
                      ) : (
                        <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-xs font-bold">검토</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}