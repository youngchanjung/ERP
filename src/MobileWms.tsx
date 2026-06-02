import { useState, useRef } from 'react';
import { 
  ScanLine, PackageOpen, ArrowDownToLine, PackageSearch, 
  Truck, CheckCircle, X, Box, Camera, AlertCircle
} from 'lucide-react';

type WmsMode = 'INBOUND' | 'STOCKING' | 'PICKING' | 'OUTBOUND';

interface ScannedItem {
  barcode: string;
  name: string;
  qty: number;
  location: string;
  timestamp: string;
}

export default function MobileWms() {
  const [activeMode, setActiveMode] = useState<WmsMode>('INBOUND');
  const [scanInput, setScanInput] = useState('');
  const [scannedList, setScannedList] = useState<ScannedItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // 💡 모의 재고 DB (스캔 시 증감 연동용)
  const [inventory, setInventory] = useState([
    { id: 'RM-AL-6063', name: '알루미늄 비레트 (6063)', qty: 50, location: 'A-01-01' },
    { id: 'RM-GL-LOWE', name: 'Low-E 코팅 원판 유리', qty: 20, location: 'B-02-03' },
    { id: 'FG-UNIT-101', name: 'IUES 완제품 유닛 (1층용)', qty: 5, location: 'F-10-01' },
  ]);

  // 바코드 스캔 처리 로직 (가상)
  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanInput.trim()) return;

    const barcode = scanInput.trim().toUpperCase();
    let itemName = '미확인 자재';
    let defaultQty = 1;
    let loc = '대기 구역';

    // 모의 바코드 인식 로직
    if (barcode.includes('AL')) itemName = '알루미늄 비레트 (6063)';
    else if (barcode.includes('GL')) itemName = 'Low-E 코팅 원판 유리';
    else if (barcode.includes('UNIT') || barcode.includes('FG')) itemName = 'IUES 완제품 유닛';

    const newItem: ScannedItem = {
      barcode,
      name: itemName,
      qty: defaultQty,
      location: loc,
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour12: false })
    };

    setScannedList([newItem, ...scannedList]);
    setScanInput('');
    inputRef.current?.focus();
  };

  // 서버(ERP DB) 전송 및 재고 증감 반영
  const handleSyncToERP = () => {
    if (scannedList.length === 0) {
      alert('스캔된 항목이 없습니다.');
      return;
    }

    // 모드에 따른 재고 시뮬레이션
    let updatedInventory = [...inventory];
    
    scannedList.forEach(item => {
      const existing = updatedInventory.find(inv => inv.name === item.name);
      if (activeMode === 'INBOUND' || activeMode === 'STOCKING') {
        if (existing) existing.qty += item.qty;
        else updatedInventory.push({ id: item.barcode, name: item.name, qty: item.qty, location: '신규구역' });
      } else if (activeMode === 'PICKING' || activeMode === 'OUTBOUND') {
        if (existing && existing.qty >= item.qty) existing.qty -= item.qty;
      }
    });

    setInventory(updatedInventory);
    alert(`[${getModeTitle(activeMode)}] ${scannedList.length}건의 데이터가 ERP에 성공적으로 연동되었습니다.`);
    setScannedList([]);
  };

  const removeItem = (index: number) => {
    setScannedList(scannedList.filter((_, i) => i !== index));
  };

  const getModeTitle = (mode: WmsMode) => {
    switch (mode) {
      case 'INBOUND': return '입고 (Receiving)';
      case 'STOCKING': return '적재 (Put-away)';
      case 'PICKING': return '피킹 (Picking)';
      case 'OUTBOUND': return '출하 (Shipping)';
    }
  };

  // 모드 변경 시 리스트 초기화
  const changeMode = (mode: WmsMode) => {
    setActiveMode(mode);
    setScannedList([]);
    setScanInput('');
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <div className="w-full h-full flex justify-center items-center bg-slate-200/50">
      
      {/* 💡 PDA / Mobile 디바이스 프레임 시뮬레이션 */}
      <div className="w-full max-w-[480px] h-[850px] max-h-full bg-slate-50 flex flex-col shadow-2xl rounded-[40px] border-[8px] border-slate-800 overflow-hidden relative">
        
        {/* 상단 상태바 (가상) */}
        <div className="h-6 bg-slate-800 w-full flex justify-between items-center px-6 text-[10px] text-white font-bold shrink-0">
          <span>{new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}</span>
          <div className="flex gap-2">
            <span>WIFI</span>
            <span>100%</span>
          </div>
        </div>

        {/* 헤더 */}
        <div className="bg-indigo-600 text-white p-4 shrink-0 flex justify-between items-center shadow-md z-10">
          <div className="flex items-center gap-2">
            <ScanLine size={24} />
            <h1 className="text-xl font-black tracking-widest">IUES WMS</h1>
          </div>
          <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">PDA-001</span>
        </div>

        {/* 현재 모드 표시 */}
        <div className="bg-slate-800 text-center py-2 shrink-0">
          <span className="text-amber-400 font-black text-lg tracking-widest">{getModeTitle(activeMode)}</span>
        </div>

        {/* 💡 스캐너 입력 영역 (바코드 리더기 역할) */}
        <div className="p-4 bg-white border-b border-slate-200 shrink-0">
          <form onSubmit={handleScanSubmit} className="relative">
            <div className="flex items-center gap-2 mb-2">
              <Camera size={16} className="text-slate-400" />
              <label className="text-xs font-bold text-slate-500">바코드 / QR 스캔 대기중...</label>
            </div>
            <input 
              ref={inputRef}
              type="text" 
              value={scanInput} 
              onChange={e => setScanInput(e.target.value)} 
              placeholder="바코드를 스캔하거나 입력하세요" 
              className="w-full bg-slate-100 border-2 border-indigo-200 rounded-xl p-4 text-center text-lg font-black focus:outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner"
              autoFocus
            />
            <button type="submit" className="hidden">스캔</button>
          </form>
        </div>

        {/* 💡 스캔된 항목 리스트 */}
        <div className="flex-1 overflow-y-auto bg-slate-100 p-3 space-y-2">
          {scannedList.length > 0 ? (
            scannedList.map((item, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center animate-in slide-in-from-right-4 duration-200">
                <div>
                  <p className="text-xs font-bold text-indigo-600 mb-1">{item.barcode}</p>
                  <p className="text-base font-black text-slate-800">{item.name}</p>
                  <p className="text-xs text-slate-500 font-bold mt-1">수량: <span className="text-slate-800 text-sm">{item.qty}</span> EA | {item.timestamp}</p>
                </div>
                <button onClick={() => removeItem(idx)} className="p-3 text-slate-400 hover:text-rose-500 bg-slate-50 rounded-xl transition-colors">
                  <X size={20} />
                </button>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50">
              <ScanLine size={64} className="mb-4" />
              <p className="font-bold text-lg">스캔 대기중</p>
              <p className="text-sm">하단 장비의 스캐너 버튼을 누르세요</p>
            </div>
          )}
        </div>

        {/* ERP 연동 버튼 */}
        <div className="p-3 bg-white border-t border-slate-200 shrink-0">
          <button 
            onClick={handleSyncToERP}
            disabled={scannedList.length === 0}
            className="w-full py-4 bg-emerald-600 disabled:bg-slate-300 text-white font-black text-lg rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle size={24} />
            {scannedList.length}건 ERP 실시간 전송
          </button>
        </div>

        {/* 💡 하단 고정 모드 전환 네비게이션 (대형 터치 버튼) */}
        <div className="grid grid-cols-4 gap-1 p-2 bg-slate-800 shrink-0 h-24">
          <button onClick={() => changeMode('INBOUND')} className={`flex flex-col items-center justify-center rounded-xl transition-colors ${activeMode === 'INBOUND' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}>
            <ArrowDownToLine size={24} className="mb-1" />
            <span className="text-[11px] font-black">입고</span>
          </button>
          <button onClick={() => changeMode('STOCKING')} className={`flex flex-col items-center justify-center rounded-xl transition-colors ${activeMode === 'STOCKING' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}>
            <PackageOpen size={24} className="mb-1" />
            <span className="text-[11px] font-black">적재</span>
          </button>
          <button onClick={() => changeMode('PICKING')} className={`flex flex-col items-center justify-center rounded-xl transition-colors ${activeMode === 'PICKING' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}>
            <PackageSearch size={24} className="mb-1" />
            <span className="text-[11px] font-black">피킹</span>
          </button>
          <button onClick={() => changeMode('OUTBOUND')} className={`flex flex-col items-center justify-center rounded-xl transition-colors ${activeMode === 'OUTBOUND' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}>
            <Truck size={24} className="mb-1" />
            <span className="text-[11px] font-black">출하</span>
          </button>
        </div>

        {/* 💡 실시간 재고 모니터 (테스트 확인용 미니 뷰) */}
        <div className="absolute top-20 right-[-260px] w-60 bg-white border border-slate-300 rounded-xl shadow-xl p-4 hidden xl:block">
          <h3 className="font-black text-slate-800 border-b border-slate-200 pb-2 mb-2 flex items-center gap-2"><Box size={16}/> 실시간 재고(DB)</h3>
          <ul className="space-y-2">
            {inventory.map((inv, i) => (
              <li key={i} className="text-xs flex justify-between items-center border-b border-slate-50 pb-1">
                <span className="font-bold text-slate-600 truncate w-32">{inv.name}</span>
                <span className="font-black text-indigo-600">{inv.qty} EA</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}