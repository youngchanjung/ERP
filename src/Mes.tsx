import { useState } from 'react';
import { Factory, QrCode, CheckCircle, AlertTriangle, Scissors, ArrowRight, Package, ServerCrash } from 'lucide-react';

export default function Mes() {
  // 📱 QR 스캔 상태 관리
  const [qrCode, setQrCode] = useState('');
  const [scanResult, setScanResult] = useState<{success: boolean, message: string} | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  // 📐 1D 네스팅(Nesting) 상태 관리
  const [lengthsInput, setLengthsInput] = useState('2500, 1500, 1800, 3000, 1200, 800');
  const [nestingResult, setNestingResult] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // 🚀 QR 코드 스캔 및 공정 처리 함수
  const handleScan = async (action: 'NEXT' | 'DEFECT') => {
    if (!qrCode.trim()) {
      alert('바코드/QR 코드를 먼저 입력해주세요.');
      return;
    }
    
    setIsScanning(true);
    setScanResult(null);

    try {
      const response = await fetch('http://localhost:3000/api/mes/scan-qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qrCode, action })
      });
      const data = await response.json();
      
      setScanResult({ success: data.success, message: data.message || data.error });
      if (data.success) setQrCode(''); // 성공 시 입력창 초기화
    } catch (error: any) {
      setScanResult({ success: false, message: '서버 연결 실패: 백엔드(3000번)를 확인해주세요.' });
    } finally {
      setIsScanning(false);
    }
  };

  // 🚀 1D 네스팅 최적화 계산 함수
  const handleNesting = async () => {
    // 입력된 문자열을 숫자 배열로 변환 (예: "100, 200" -> [100, 200])
    const lengths = lengthsInput.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    
    if (lengths.length === 0) {
      alert('쉼표(,)로 구분된 절단 길이를 정확히 입력해주세요.');
      return;
    }

    setIsCalculating(true);

    try {
      const response = await fetch('http://localhost:3000/api/mes/nesting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requiredLengths: lengths })
      });
      const data = await response.json();

      if (data.success) {
        setNestingResult(data.data);
      } else {
        alert(`계산 오류: ${data.error}`);
      }
    } catch (error) {
      alert('서버 연결 실패: 백엔드(3000번)를 확인해주세요.');
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* 헤더 */}
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg flex items-center justify-between text-white">
        <div className="flex items-center">
          <Factory className="w-8 h-8 mr-4 text-blue-400" />
          <div>
            <h2 className="text-2xl font-black tracking-wide">현장 MES 터미널</h2>
            <p className="text-slate-400 text-sm mt-1">공정 추적, 바코드 스캔 및 원자재 절단 지시 (Nesting)</p>
          </div>
        </div>
        <div className="bg-slate-700 px-4 py-2 rounded-lg text-sm font-bold flex items-center">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></span> 현장 태블릿 모드
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 📱 1. 공정 추적 및 바코드 스캐너 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="bg-blue-50 p-5 border-b border-blue-100 flex items-center">
            <QrCode className="w-6 h-6 text-blue-600 mr-2" />
            <h3 className="text-lg font-bold text-blue-900">QR / 바코드 스캐너</h3>
          </div>
          
          <div className="p-6 flex-1 flex flex-col">
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">제품 바코드 입력 (스캐너 연동)</label>
              <input 
                type="text" 
                value={qrCode}
                onChange={(e) => setQrCode(e.target.value)}
                placeholder="QR 코드를 스캔하거나 직접 입력하세요... (예: PRD-001)"
                className="w-full text-center text-2xl font-bold p-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 outline-none transition-all"
                autoFocus
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <button 
                onClick={() => handleScan('NEXT')}
                disabled={isScanning}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-md transition-colors flex flex-col items-center justify-center"
              >
                <CheckCircle className="w-8 h-8 mb-2" />
                정상 처리 (다음 공정)
              </button>
              <button 
                onClick={() => handleScan('DEFECT')}
                disabled={isScanning}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-md transition-colors flex flex-col items-center justify-center"
              >
                <AlertTriangle className="w-8 h-8 mb-2" />
                불량 신고 (격리)
              </button>
            </div>

            {/* 스캔 결과 전광판 */}
            {scanResult && (
              <div className={`mt-auto p-4 rounded-xl border-2 flex items-start ${scanResult.success ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                {scanResult.success ? <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0" /> : <ServerCrash className="w-6 h-6 mr-3 flex-shrink-0" />}
                <div>
                  <p className="font-bold">{scanResult.success ? '스캔 성공' : '처리 실패'}</p>
                  <p className="text-sm mt-1">{scanResult.message}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 📐 2. 1D 네스팅 (절단 최적화) 엔진 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="bg-emerald-50 p-5 border-b border-emerald-100 flex items-center">
            <Scissors className="w-6 h-6 text-emerald-600 mr-2" />
            <h3 className="text-lg font-bold text-emerald-900">최적 절단 지시서 (Nesting Engine)</h3>
          </div>

          <div className="p-6 flex-1 flex flex-col">
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-2">필요한 절단 길이 목록 (mm 단위, 쉼표 구분)</label>
              <textarea 
                value={lengthsInput}
                onChange={(e) => setLengthsInput(e.target.value)}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-emerald-500 outline-none transition-all h-24 resize-none font-mono"
              />
            </div>

            <button 
              onClick={handleNesting}
              disabled={isCalculating}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-xl shadow-md transition-colors flex items-center justify-center mb-6"
            >
              <Scissors className="w-5 h-5 mr-2" />
              {isCalculating ? '최적화 알고리즘 구동 중...' : '원자재 6m 기준 절단 최적화 실행'}
            </button>

            {/* 네스팅 결과 도면 (가상) */}
            {nestingResult && (
              <div className="mt-auto bg-slate-50 p-5 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-200">
                  <div>
                    <p className="text-sm text-gray-500">필요 원자재 (6m)</p>
                    <p className="text-2xl font-black text-emerald-600">{nestingResult.totalRawMaterialsNeeded} <span className="text-lg">본</span></p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">자투리(Scrap) 로스율</p>
                    <p className="text-2xl font-black text-red-500">{nestingResult.lossRate}</p>
                  </div>
                </div>
                
                <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                  {nestingResult.cuttingInstructions.map((bin: any) => (
                    <div key={bin.id} className="bg-white p-3 border border-gray-200 rounded-lg">
                      <p className="text-xs font-bold text-gray-500 mb-2">원자재 #{bin.id} (남은 길이: {bin.remain}mm)</p>
                      <div className="flex w-full h-8 bg-gray-200 rounded overflow-hidden relative">
                        {bin.items.map((len: number, idx: number) => {
                          const widthPercent = (len / 6000) * 100;
                          return (
                            <div 
                              key={idx} 
                              className="h-full bg-blue-500 border-r border-blue-600 flex items-center justify-center text-[10px] text-white font-bold transition-all hover:bg-blue-400"
                              style={{ width: `${widthPercent}%` }}
                            >
                              {len}
                            </div>
                          )
                        })}
                        {/* 자투리 부분 */}
                        <div 
                          className="h-full bg-gray-300 pattern-diagonal-lines pattern-gray-400 pattern-bg-gray-300 pattern-size-2 pattern-opacity-40"
                          style={{ width: `${(bin.remain / 6000) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}