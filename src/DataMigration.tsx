import { useState } from 'react';
import { Trash2, AlertTriangle, Database, ShieldAlert, UploadCloud, FileText, CheckCircle } from 'lucide-react';

export default function DataMigration() {
  const [confirmText, setConfirmText] = useState('');
  const [modules, setModules] = useState({
    transactions: true, // 영업, 구매, 생산 실적 등
    logs: true,         // 접속, 에러, 테스트 로그
    master: false,      // 기준 정보 (거래처, 품목 등 - 기본값 false)
  });

  const toggleModule = (key: keyof typeof modules) => {
    setModules(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleReset = () => {
    if (confirmText !== '초기화 승인') {
      alert("정확한 승인 문구('초기화 승인')를 입력해 주세요.");
      return;
    }
    alert('✅ 선택된 영역의 데이터가 안전하게 영구 삭제되었습니다. 시스템을 재시작합니다.');
    setConfirmText('');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-slate-800 p-8 rounded-3xl text-white shadow-xl flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black mb-2 flex items-center">
            <Database className="w-8 h-8 mr-4 text-sky-400" /> 데이터 초기화 및 이관 (Migration)
          </h2>
          <p className="text-slate-300 font-medium">시스템 정식 가동(Go-Live)을 위한 테스트 데이터 정제 및 기준 정보 업로드 센터입니다.</p>
        </div>
        <ShieldAlert className="w-16 h-16 text-rose-500 opacity-80" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 왼쪽: 데이터 초기화 (Danger Zone) */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border-2 border-rose-100 flex flex-col">
          <h3 className="text-2xl font-black text-rose-600 mb-6 flex items-center">
            <AlertTriangle className="w-6 h-6 mr-2" /> 시스템 데이터 초기화 (Reset)
          </h3>
          
          <div className="space-y-4 mb-8 flex-1">
            <label className="flex items-start p-4 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
              <input type="checkbox" checked={modules.transactions} onChange={() => toggleModule('transactions')} className="mt-1 w-5 h-5 accent-rose-500" />
              <div className="ml-3">
                <span className="font-bold text-gray-800 block">트랜잭션 데이터 (권장)</span>
                <span className="text-sm text-gray-500">테스트용 수주, 발주, 생산 실적, 출하 이력을 일괄 삭제합니다.</span>
              </div>
            </label>
            
            <label className="flex items-start p-4 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
              <input type="checkbox" checked={modules.logs} onChange={() => toggleModule('logs')} className="mt-1 w-5 h-5 accent-rose-500" />
              <div className="ml-3">
                <span className="font-bold text-gray-800 block">시스템 로그 데이터 (권장)</span>
                <span className="text-sm text-gray-500">개발 및 안정화 기간 중 발생한 에러 및 접속 로그를 비웁니다.</span>
              </div>
            </label>

            <label className="flex items-start p-4 bg-rose-50 rounded-xl border border-rose-200 cursor-pointer hover:bg-rose-100 transition-colors">
              <input type="checkbox" checked={modules.master} onChange={() => toggleModule('master')} className="mt-1 w-5 h-5 accent-rose-600" />
              <div className="ml-3">
                <span className="font-bold text-rose-800 block">기준 정보 마스터 (주의!)</span>
                <span className="text-sm text-rose-600">등록된 품목, 거래처, 설비 정보를 모두 지웁니다. 초기 세팅 시에만 체크하세요.</span>
              </div>
            </label>
          </div>

          <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200">
            <p className="text-sm text-rose-800 font-bold mb-3">안전 장치: 아래 빈칸에 <span className="bg-white px-2 py-1 rounded text-rose-600 font-black tracking-widest">초기화 승인</span> 이라고 입력하세요.</p>
            <input 
              type="text" 
              placeholder="여기에 입력하세요..." 
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              className="w-full p-4 border-2 border-rose-200 rounded-xl mb-4 font-black text-center focus:outline-none focus:border-rose-500"
            />
            <button 
              onClick={handleReset}
              disabled={confirmText !== '초기화 승인'}
              className="w-full py-4 rounded-xl font-black flex items-center justify-center transition-all disabled:bg-gray-300 disabled:text-gray-500 bg-rose-600 text-white hover:bg-rose-700 shadow-lg disabled:shadow-none"
            >
              <Trash2 className="w-5 h-5 mr-2" /> 영구 삭제 실행
            </button>
          </div>
        </div>

        {/* 오른쪽: 초기 데이터 마이그레이션 업로드 */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
          <h3 className="text-2xl font-black text-sky-600 mb-6 flex items-center">
            <UploadCloud className="w-6 h-6 mr-2" /> 마스터 데이터 일괄 업로드
          </h3>
          <p className="text-gray-500 mb-6">기존에 사용하시던 엑셀(Excel) 또는 CSV 파일을 업로드하여 시스템 기초 데이터를 일괄 등록합니다.</p>

          <div className="space-y-4 flex-1">
            {['거래처 마스터 (Vendors)', '품목 및 자재 마스터 (Items)', 'BOM 및 공정 기준 (Routing)'].map((label, idx) => (
              <div key={idx} className="border border-gray-200 rounded-2xl p-4 flex justify-between items-center bg-gray-50 hover:bg-sky-50 transition-colors">
                <div className="flex items-center">
                  <div className="bg-white p-3 rounded-xl mr-4 shadow-sm text-sky-500"><FileText className="w-6 h-6" /></div>
                  <span className="font-bold text-gray-700">{label}</span>
                </div>
                <button className="text-sky-600 font-bold hover:underline text-sm flex items-center">
                  <UploadCloud className="w-4 h-4 mr-1" /> 업로드
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-sky-50 p-6 rounded-2xl flex items-start">
            <CheckCircle className="w-6 h-6 text-sky-500 mr-3 shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-sky-800 mb-1">업로드 가이드</h4>
              <p className="text-sm text-sky-700">각 항목별 표준 양식(Template.xlsx)을 다운로드하여 양식에 맞춰 작성 후 업로드해 주세요. 데이터 검증 후 DB에 반영됩니다.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}