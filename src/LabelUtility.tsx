import React, { useState, useMemo } from 'react';
import { 
  Printer, QrCode, Barcode, Search, Settings2, 
  Layers, FileText, CheckCircle, Monitor, 
  AlignLeft, Box, Hash, Calendar
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '라벨 발행 유틸리티', desc: '제품, 부품, 포장 박스용 바코드 및 QR코드 라벨을 디자인하고 출력합니다.',
    
    // Form Labels
    lblTemplate: '라벨 템플릿 선택', lblItemSelect: '품목 검색 및 선택',
    lblLotNo: 'LOT / 시리얼 번호', lblDate: '제조/생산 일자', lblWorker: '작업자',
    lblQty: '발행 수량 (장)', lblPrinter: '출력 프린터 선택',
    
    // Templates
    tplSmall: '소형 부품 라벨 (바코드)', tplBox: '포장 박스 라벨 (바코드)', tplQR: '상세 정보 라벨 (QR코드)',
    
    // Buttons & Texts
    btnPreview: '미리보기 갱신', btnPrint: '라벨 출력 (Print)',
    searchPlaceholder: '품목명 또는 코드 검색...',
    previewTitle: '라벨 실시간 미리보기', previewDesc: '실제 출력될 라벨의 가상 이미지입니다.',
    
    alertMissing: '품목과 LOT 번호를 입력해 주세요.',
    alertPrint: '출력을 시작합니다. 프린터 설정을 확인해 주세요.'
  },
  EN: { 
    title: 'Label Print Utility', desc: 'Design and print barcode/QR code labels for products, parts, and packaging boxes.',
    
    lblTemplate: 'Select Template', lblItemSelect: 'Search & Select Item',
    lblLotNo: 'LOT / Serial No.', lblDate: 'Mfg/Prod Date', lblWorker: 'Worker',
    lblQty: 'Print Qty (Copies)', lblPrinter: 'Select Printer',
    
    tplSmall: 'Small Part Label (Barcode)', tplBox: 'Packaging Box Label (Barcode)', tplQR: 'Detail Info Label (QR)',
    
    btnPreview: 'Refresh Preview', btnPrint: 'Print Labels',
    searchPlaceholder: 'Search item name or code...',
    previewTitle: 'Live Label Preview', previewDesc: 'Virtual image of the label to be printed.',
    
    alertMissing: 'Please select an item and enter the LOT number.',
    alertPrint: 'Starting print. Please check your printer settings.'
  },
  VN: { 
    title: 'Tiện ích In Nhãn', desc: 'Thiết kế và in nhãn mã vạch/mã QR cho sản phẩm, phụ tùng và hộp đóng gói.',
    
    lblTemplate: 'Chọn Mẫu', lblItemSelect: 'Tìm & Chọn Mặt hàng',
    lblLotNo: 'Số LOT / Serial', lblDate: 'Ngày SX', lblWorker: 'Người thực hiện',
    lblQty: 'SL In (Bản)', lblPrinter: 'Chọn Máy in',
    
    tplSmall: 'Nhãn Phụ tùng Nhỏ (Mã vạch)', tplBox: 'Nhãn Hộp Đóng gói (Mã vạch)', tplQR: 'Nhãn Thông tin Chi tiết (QR)',
    
    btnPreview: 'Làm mới Xem trước', btnPrint: 'In Nhãn',
    searchPlaceholder: 'Tìm tên hoặc mã mặt hàng...',
    previewTitle: 'Xem trước Nhãn Trực tiếp', previewDesc: 'Hình ảnh ảo của nhãn sẽ được in.',
    
    alertMissing: 'Vui lòng chọn mặt hàng và nhập số LOT.',
    alertPrint: 'Bắt đầu in. Vui lòng kiểm tra cài đặt máy in của bạn.'
  }
};

type TemplateType = 'SMALL' | 'BOX' | 'QR';

interface Item {
  code: string;
  name: string;
  spec: string;
}

const dummyItems: Item[] = [
  { code: 'RAW-AL-099', name: '특수합금 프레임 원자재', spec: '1200x800x5T' },
  { code: 'PCB-MAIN-A', name: '메인보드 PCB ASSY', spec: 'Rev 2.1' },
  { code: 'MTR-SRV-2K', name: '2Kw 서보 모터', spec: '2000W / 220V' },
  { code: 'PKG-BOX-L', name: '수출용 대형 포장 박스', spec: '1500x1000x800' }
];

export default function LabelPrintUtility({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [template, setTemplate] = useState<TemplateType>('BOX');
  const [selectedItemCode, setSelectedItemCode] = useState<string>(dummyItems[0].code);
  const [lotNo, setLotNo] = useState<string>(`LOT-${new Date().toISOString().split('T')[0].replace(/-/g, '')}`);
  const [mfgDate, setMfgDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [worker, setWorker] = useState<string>('홍길동');
  const [printQty, setPrintQty] = useState<number>(1);

  const selectedItem = useMemo(() => dummyItems.find(i => i.code === selectedItemCode) || dummyItems[0], [selectedItemCode]);

  const handlePrint = () => {
    if (!selectedItemCode || !lotNo) {
      alert(t.alertMissing);
      return;
    }
    // 브라우저의 기본 인쇄 다이얼로그 호출
    window.print();
  };

  // 라벨 템플릿별 렌더링 함수
  const renderLabelPreview = () => {
    switch (template) {
      case 'SMALL':
        return (
          <div className="w-[400px] h-[200px] bg-white border-2 border-slate-300 rounded-lg p-4 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-slate-500 mb-1">{selectedItem.code}</p>
                <p className="text-lg font-black text-slate-900 leading-tight">{selectedItem.name}</p>
              </div>
              <div className="bg-slate-100 px-2 py-1 rounded text-[10px] font-black text-slate-600 border border-slate-200">
                {selectedItem.spec}
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center mt-2">
              {/* 가상 바코드 이미지 렌더링 */}
              <div className="w-full h-12 flex justify-center items-center overflow-hidden opacity-80">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className={`h-full bg-black ${Math.random() > 0.5 ? 'w-1' : Math.random() > 0.5 ? 'w-0.5' : 'w-2'} mx-[1px]`}></div>
                ))}
              </div>
              <p className="text-sm font-mono font-black tracking-[0.2em] mt-1">{lotNo}</p>
            </div>
          </div>
        );

      case 'BOX':
        return (
          <div className="w-[500px] h-[350px] bg-white border-4 border-slate-800 p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="border-b-2 border-slate-800 pb-3 mb-3 flex justify-between items-center">
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter">IUES ERP</h2>
              <span className="text-sm font-bold bg-slate-800 text-white px-3 py-1 rounded-full uppercase">Quality Passed</span>
            </div>
            
            <div className="grid grid-cols-3 gap-4 flex-1">
              <div className="col-span-2 flex flex-col justify-center">
                <p className="text-sm font-bold text-slate-500 mb-1">PART NAME</p>
                <p className="text-2xl font-black text-slate-900 leading-tight mb-4">{selectedItem.name}</p>
                
                <p className="text-sm font-bold text-slate-500 mb-1">PART NO.</p>
                <p className="text-xl font-mono font-bold text-slate-800 mb-4">{selectedItem.code}</p>
                
                <p className="text-sm font-bold text-slate-500 mb-1">SPECIFICATION</p>
                <p className="text-base font-bold text-slate-700">{selectedItem.spec}</p>
              </div>
              
              <div className="col-span-1 flex flex-col justify-center items-center border-l-2 border-slate-200 pl-4">
                <p className="text-sm font-bold text-slate-500 mb-2">LOT NUMBER</p>
                <div className="w-full h-32 flex flex-col items-center justify-center">
                  {/* 세로형 바코드 (상징적) */}
                  <div className="w-full h-16 flex justify-center items-center overflow-hidden opacity-90 mb-2">
                    {Array.from({ length: 25 }).map((_, i) => (
                      <div key={i} className={`h-full bg-slate-900 ${Math.random() > 0.5 ? 'w-1.5' : Math.random() > 0.5 ? 'w-1' : 'w-2.5'} mx-[1px]`}></div>
                    ))}
                  </div>
                  <p className="text-sm font-mono font-black text-center break-all">{lotNo}</p>
                </div>
              </div>
            </div>

            <div className="border-t-2 border-slate-800 pt-3 mt-3 grid grid-cols-2 gap-4 text-sm font-bold text-slate-700">
              <div className="flex justify-between"><span className="text-slate-500">MFG DATE:</span> <span>{mfgDate}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">INSPECTOR:</span> <span>{worker}</span></div>
            </div>
          </div>
        );

      case 'QR':
        return (
          <div className="w-[300px] h-[300px] bg-white border-2 border-indigo-600 rounded-2xl p-5 flex flex-col shadow-sm relative overflow-hidden">
            <div className="bg-indigo-600 text-white text-center py-2 -mx-5 -mt-5 mb-4 font-black tracking-widest text-sm">
              SMART PART INFO
            </div>
            
            <div className="flex flex-col items-center justify-center flex-1">
              <div className="p-3 bg-white border-4 border-slate-800 rounded-xl mb-4 relative">
                {/* 가상 QR 코드 이미지 렌더링 */}
                <QrCode size={100} strokeWidth={1.5} className="text-slate-900" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white p-1 rounded-md">
                    <Monitor size={16} className="text-indigo-600"/>
                  </div>
                </div>
              </div>
              
              <p className="text-lg font-black text-slate-900 text-center leading-tight mb-1">{selectedItem.name}</p>
              <p className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">{lotNo}</p>
            </div>
            
            <div className="text-[10px] font-bold text-slate-400 text-center mt-4">
              Scan to view full lifecycle data.
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800 print:bg-white print:p-0 print:m-0">
      
      {/* 💡 헤더 영역 (인쇄 시 숨김) */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><Printer size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex flex-col gap-1 items-end mr-4 border-r border-slate-200 pr-4">
            <label className="text-[10px] font-black text-slate-400">{t.lblPrinter}</label>
            <select className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-lg px-2 py-1 focus:outline-none">
              <option>Zebra ZT411 (Thermal)</option>
              <option>HP LaserJet Pro</option>
              <option>PDF Save</option>
            </select>
          </div>
          <button 
            onClick={handlePrint}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
          >
            <Printer size={18}/> {t.btnPrint}
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 print:hidden">
        
        {/* 💡 왼쪽: 라벨 데이터 입력 폼 */}
        <div className="w-full lg:w-[450px] shrink-0 flex flex-col gap-6">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-5">
            <div className="flex items-center gap-2 mb-2 border-b border-slate-100 pb-3">
              <Layers size={18} className="text-indigo-500"/>
              <h2 className="text-base font-black text-slate-800">{t.lblTemplate}</h2>
            </div>
            
            <div className="grid grid-cols-1 gap-3">
              <button 
                onClick={() => setTemplate('SMALL')}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${template === 'SMALL' ? 'border-indigo-600 bg-indigo-50 shadow-sm' : 'border-slate-200 hover:border-indigo-300'}`}
              >
                <Barcode size={24} className={template === 'SMALL' ? 'text-indigo-600' : 'text-slate-400'}/>
                <span className={`text-sm font-black ${template === 'SMALL' ? 'text-indigo-900' : 'text-slate-600'}`}>{t.tplSmall}</span>
              </button>
              
              <button 
                onClick={() => setTemplate('BOX')}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${template === 'BOX' ? 'border-indigo-600 bg-indigo-50 shadow-sm' : 'border-slate-200 hover:border-indigo-300'}`}
              >
                <Box size={24} className={template === 'BOX' ? 'text-indigo-600' : 'text-slate-400'}/>
                <span className={`text-sm font-black ${template === 'BOX' ? 'text-indigo-900' : 'text-slate-600'}`}>{t.tplBox}</span>
              </button>
              
              <button 
                onClick={() => setTemplate('QR')}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${template === 'QR' ? 'border-indigo-600 bg-indigo-50 shadow-sm' : 'border-slate-200 hover:border-indigo-300'}`}
              >
                <QrCode size={24} className={template === 'QR' ? 'text-indigo-600' : 'text-slate-400'}/>
                <span className={`text-sm font-black ${template === 'QR' ? 'text-indigo-900' : 'text-slate-600'}`}>{t.tplQR}</span>
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-5">
            <div className="flex items-center gap-2 mb-2 border-b border-slate-100 pb-3">
              <FileText size={18} className="text-indigo-500"/>
              <h2 className="text-base font-black text-slate-800">라벨 데이터 입력</h2>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-black text-slate-600">{t.lblItemSelect}</label>
              <select 
                value={selectedItemCode} 
                onChange={e => setSelectedItemCode(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors cursor-pointer"
              >
                {dummyItems.map(item => (
                  <option key={item.code} value={item.code}>[{item.code}] {item.name}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-black text-slate-600">{t.lblLotNo}</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={lotNo} 
                  onChange={e => setLotNo(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-mono font-black text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors uppercase" 
                />
                <Hash size={16} className="absolute left-3.5 top-3.5 text-slate-400"/>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblDate}</label>
                <div className="relative">
                  <input 
                    type="date" 
                    value={mfgDate} 
                    onChange={e => setMfgDate(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:border-indigo-500 transition-colors" 
                  />
                  <Calendar size={16} className="absolute left-3.5 top-3.5 text-slate-400"/>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblWorker}</label>
                <input 
                  type="text" 
                  value={worker} 
                  onChange={e => setWorker(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:border-indigo-500 transition-colors" 
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-100">
              <label className="text-xs font-black text-slate-600">{t.lblQty}</label>
              <div className="flex items-center gap-3">
                <input 
                  type="number" 
                  min="1"
                  value={printQty} 
                  onChange={e => setPrintQty(Number(e.target.value))}
                  className="w-32 px-4 py-3 bg-white border-2 border-indigo-100 rounded-xl text-lg font-black text-center text-indigo-700 focus:outline-none focus:border-indigo-500 transition-colors" 
                />
                <span className="text-sm font-bold text-slate-500">장 출력</span>
              </div>
            </div>

          </div>
        </div>

        {/* 💡 오른쪽: 실시간 라벨 미리보기 영역 */}
        <div className="flex-1 bg-slate-200/50 rounded-2xl border-2 border-dashed border-slate-300 p-8 flex flex-col items-center justify-center relative shadow-inner overflow-hidden">
          
          <div className="absolute top-6 left-6 flex items-center gap-2 text-slate-500">
            <Monitor size={20} />
            <h3 className="text-lg font-black tracking-tight">{t.previewTitle}</h3>
          </div>
          <div className="absolute bottom-6 text-xs font-bold text-slate-400 bg-white/50 px-3 py-1 rounded-full backdrop-blur-sm">
            {t.previewDesc}
          </div>

          {/* 렌더링 된 라벨 디자인 (이 부분만 인쇄됨) */}
          <div className="print:fixed print:inset-0 print:flex print:items-center print:justify-center print:bg-white">
            <div className="print:scale-150 transform transition-transform duration-500 hover:scale-105">
              {renderLabelPreview()}
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}