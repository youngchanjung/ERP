import { useState, useEffect } from 'react';
import { Ruler, Layers, AlertOctagon, Lock, Unlock, FileSignature, Calculator, ShieldAlert, Wrench } from 'lucide-react';

export default function Engineering() {
  // 📐 파라메트릭 치수 입력 상태 (단위: mm)
  const [width, setWidth] = useState<number>(2000);
  const [height, setHeight] = useState<number>(2500);
  const [unitCount, setUnitCount] = useState<number>(50);

  // ⚠️ 검증 로직 상태
  const [isOversized, setIsOversized] = useState<boolean>(false);

  // 🔒 리비전(설계 변경) 제어 상태
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [sunkCost, setSunkCost] = useState<number>(0);

  // 🧠 실시간 BOM 계산 로직
  useEffect(() => {
    // 1. 제작 한계 치수 검증 (예: 높이 4000mm 초과 시 위험)
    setIsOversized(height > 4000 || width > 3000);
  }, [width, height]);

  // 가상의 파라메트릭 산식 결과 (치수에 따라 자동 변동)
  const bomItems = [
    { 
      part: "수평 프레임 (Top/Bottom)", 
      material: "ALU-6061", 
      length: width, // 가로 폭과 동일
      qtyPerUnit: 2, 
      totalLength: (width * 2 * unitCount) / 1000, // 미터(m) 단위 변환
      estimatedCost: ((width * 2 * unitCount) / 1000) * 15000 // m당 15,000원 가정
    },
    { 
      part: "수직 프레임 (Left/Right)", 
      material: "ALU-6061", 
      length: height, // 세로 높이와 동일
      qtyPerUnit: 2, 
      totalLength: (height * 2 * unitCount) / 1000, 
      estimatedCost: ((height * 2 * unitCount) / 1000) * 15000 
    },
    { 
      part: "중앙 보강재 (Mullion)", 
      material: "ALU-6063", 
      length: height, 
      qtyPerUnit: 1, 
      totalLength: (height * 1 * unitCount) / 1000, 
      estimatedCost: ((height * 1 * unitCount) / 1000) * 18000 
    },
    { 
      part: "로이 복층유리 (Glass)", 
      material: "GLS-LOWE-24T", 
      length: 0, // 유리는 면적(㎡)으로 계산
      qtyPerUnit: 2, 
      totalLength: ((width - 100) * (height - 100) * 2 * unitCount) / 1000000, // ㎡ 단위 변환
      estimatedCost: (((width - 100) * (height - 100) * 2 * unitCount) / 1000000) * 45000 // ㎡당 45,000원
    }
  ];

  const totalBomCost = bomItems.reduce((sum, item) => sum + item.estimatedCost, 0);

  // 🚀 리비전 락 작동 함수
  const toggleRevisionLock = () => {
    if (!isLocked) {
      const confirmLock = window.confirm("🚨 경고: 설계 리비전(변경)을 위해 현장의 모든 해당 프로젝트 작업을 중단(Lock)하시겠습니까?");
      if (confirmLock) {
        setIsLocked(true);
        // 가상의 매몰 원가(진행 중이던 재공품 폐기 비용) 산출
        setSunkCost(totalBomCost * 0.15); // 총 자재비의 15%가 이미 재단되었다고 가정
      }
    } else {
      setIsLocked(false);
      setSunkCost(0);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* 헤더 */}
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg flex items-center justify-between text-white transition-colors duration-500" style={{ backgroundColor: isLocked ? '#7f1d1d' : '' }}>
        <div className="flex items-center">
          <Layers className="w-8 h-8 mr-4 text-purple-400" />
          <div>
            <h2 className="text-2xl font-black tracking-wide">파라메트릭 BOM & 리비전 제어</h2>
            <p className="text-slate-300 text-sm mt-1">도면 치수 연동 자동 물량 산출 및 현장 작업 통제</p>
          </div>
        </div>
        {isLocked && (
          <div className="bg-red-500 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center animate-pulse shadow-lg">
            <Lock className="w-4 h-4 mr-2" /> 현장 작업 중단됨 (Revision Lock)
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* 📐 1. 치수 입력 및 검증 패널 (좌측) */}
        <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="bg-purple-50 p-5 border-b border-purple-100 flex items-center">
            <Ruler className="w-6 h-6 text-purple-600 mr-2" />
            <h3 className="text-lg font-bold text-purple-900">유닛 치수 입력 (Parametric)</h3>
          </div>
          
          <div className="p-6 flex-1">
            <div className="space-y-5 mb-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">가로 폭 (Width / mm)</label>
                <input 
                  type="number" 
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  disabled={isLocked}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-purple-500 outline-none font-bold text-lg disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">세로 높이 (Height / mm)</label>
                <input 
                  type="number" 
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  disabled={isLocked}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-purple-500 outline-none font-bold text-lg disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">생산 수량 (Unit Qty / 세트)</label>
                <input 
                  type="number" 
                  value={unitCount}
                  onChange={(e) => setUnitCount(Number(e.target.value))}
                  disabled={isLocked}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-purple-500 outline-none font-bold text-lg disabled:opacity-50"
                />
              </div>
            </div>

            {/* Rule-base 제작 한계 검증 결과 */}
            {isOversized ? (
              <div className="bg-red-50 border-2 border-red-200 p-4 rounded-xl flex items-start text-red-800 shadow-inner">
                <AlertOctagon className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5 text-red-600" />
                <div>
                  <p className="font-bold text-red-700">제작 한계 규격 초과!</p>
                  <p className="text-xs mt-1 font-medium">입력하신 높이({height}mm) 또는 폭({width}mm)이 설비 가공 한계를 초과합니다. 구조 검토가 필요하며 발주가 차단됩니다.</p>
                </div>
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center text-emerald-700">
                <ShieldAlert className="w-5 h-5 mr-2 text-emerald-600" />
                <span className="font-bold text-sm">제작 가능 규격입니다. (검증 완료)</span>
              </div>
            )}
          </div>
        </div>

        {/* ⚙️ 2. 실시간 자동 산출 BOM 패널 (우측 상단) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col flex-1">
            <div className="bg-slate-50 p-5 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center">
                <Calculator className="w-6 h-6 text-slate-700 mr-2" />
                <h3 className="text-lg font-bold text-slate-800">실시간 파라메트릭 소요 자재 (BOM)</h3>
              </div>
              <button disabled={isOversized || isLocked} className="bg-slate-800 hover:bg-slate-900 disabled:bg-gray-300 text-white text-sm font-bold py-2 px-4 rounded-lg shadow-sm transition-colors flex items-center">
                <FileSignature className="w-4 h-4 mr-2" />
                현장 작업 지시서 발행
              </button>
            </div>
            
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                    <th className="p-4 font-bold">부재명 / 용도</th>
                    <th className="p-4 font-bold">자재 코드</th>
                    <th className="p-4 font-bold text-right">절단 길이(mm)</th>
                    <th className="p-4 font-bold text-right">세트당 수량</th>
                    <th className="p-4 font-bold text-right">총 소요량(m, ㎡)</th>
                    <th className="p-4 font-bold text-right">예상 자재비</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bomItems.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-gray-800">{item.part}</td>
                      <td className="p-4 text-sm text-gray-500 font-mono">{item.material}</td>
                      <td className="p-4 text-right font-medium text-blue-600">{item.length > 0 ? item.length : '-'}</td>
                      <td className="p-4 text-right text-gray-600">{item.qtyPerUnit} EA</td>
                      <td className="p-4 text-right font-bold text-gray-700">{item.totalLength.toLocaleString(undefined, {maximumFractionDigits: 2})}</td>
                      <td className="p-4 text-right font-bold text-slate-800">{Math.round(item.estimatedCost).toLocaleString()} 원</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-slate-50 p-4 border-t border-gray-200 flex justify-end items-center">
              <span className="text-gray-500 font-medium mr-4">BOM 합산 원자재비:</span>
              <span className="text-2xl font-black text-blue-600">{Math.round(totalBomCost).toLocaleString()} <span className="text-lg text-gray-500">원</span></span>
            </div>
          </div>

          {/* 🚨 3. 리비전 락 (설계 변경 통제) 패널 (우측 하단) */}
          <div className={`rounded-2xl p-6 border-2 transition-all duration-300 ${isLocked ? 'bg-red-50 border-red-300' : 'bg-white border-gray-200'}`}>
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-start mb-4 md:mb-0">
                <div className={`p-3 rounded-full mr-4 ${isLocked ? 'bg-red-200 text-red-700' : 'bg-gray-100 text-gray-500'}`}>
                  <Wrench className="w-8 h-8" />
                </div>
                <div>
                  <h3 className={`text-lg font-bold mb-1 ${isLocked ? 'text-red-800' : 'text-gray-800'}`}>설계 리비전 (Revision) 현장 통제</h3>
                  <p className={`text-sm ${isLocked ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                    설계 도면이 변경될 경우, 버튼을 눌러 현장의 모든 관련 공정을 즉각 중단시켜 오작을 방지합니다.
                  </p>
                  
                  {isLocked && (
                    <div className="mt-3 bg-white p-3 rounded-lg border border-red-200 inline-block shadow-sm">
                      <span className="text-xs text-red-500 font-bold block mb-1">현재까지 투입된 재공품 매몰 원가 (추정액)</span>
                      <span className="text-xl font-black text-red-700">{Math.round(sunkCost).toLocaleString()} 원</span>
                    </div>
                  )}
                </div>
              </div>
              
              <button 
                onClick={toggleRevisionLock}
                className={`flex items-center px-6 py-4 rounded-xl font-bold text-lg shadow-md transition-all
                  ${isLocked ? 'bg-gray-800 hover:bg-gray-900 text-white' : 'bg-red-600 hover:bg-red-700 text-white'}
                `}
              >
                {isLocked ? <><Unlock className="w-5 h-5 mr-2" /> 락 해제 (새 지시서 배포)</> : <><Lock className="w-5 h-5 mr-2" /> 작업 중단 (Revision Lock)</>}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}