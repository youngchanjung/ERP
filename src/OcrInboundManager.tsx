import React, { useState, useRef, useMemo } from 'react';
import { 
  ScanText, UploadCloud, Search, Calendar, 
  FileText, Eye, Download, CheckCircle, 
  RefreshCw, FileImage, ShieldCheck, ArrowRight, X
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '거래명세서 AI OCR 및 로그 관리', desc: '거래명세서를 업로드하여 AI로 품목을 추출하고, 품질검사(NCR) 대기열에 자동 등록합니다.',
    uploadHint: '거래명세서(PDF, 이미지)를 드래그하거나 클릭하여 업로드',
    btnExport: '로그 다운로드',
    
    // Filters
    searchPlaceholder: '추출된 품목명, 파일명 검색',
    lblStartDate: '시작일', lblEndDate: '종료일',
    
    // Table
    colDate: '업로드 일자', colOriginal: '원본 파일명', colGenerated: 'AI 생성 파일명 (품목 포함)',
    colItem: '추출된 품목명', colStatus: 'OCR / 품질 연동 상태', colAction: '조회',
    
    statusOcrDone: 'OCR 완료', statusQaLinked: '품질검사 등록됨',
    btnView: '명세서 보기',
    
    // AI Process
    analyzing: 'AI가 거래명세서를 분석 중입니다...',
    alertSuccess: 'AI 분석 완료! [ {item} ] 품목이 식별되어 품질검사(NCR) 대기 목록에 자동 생성되었습니다.',
    
    // Viewer
    modalTitle: '거래명세서 뷰어', btnClose: '닫기 (Close)',
    emptySearch: '해당 기간에 업로드된 거래명세서가 없습니다.'
  },
  EN: { 
    title: 'AI OCR & Transaction Statement Logs', desc: 'Upload statements to extract items via AI and auto-register them to the Quality Inspection (NCR) queue.',
    uploadHint: 'Drag & drop or click to upload statement (PDF, Image)',
    btnExport: 'Export Logs',
    
    searchPlaceholder: 'Search item name, filename',
    lblStartDate: 'Start Date', lblEndDate: 'End Date',
    
    colDate: 'Upload Date', colOriginal: 'Original File', colGenerated: 'AI Generated Name',
    colItem: 'Extracted Item', colStatus: 'OCR / QA Status', colAction: 'View',
    
    statusOcrDone: 'OCR Done', statusQaLinked: 'QA Registered',
    btnView: 'View Doc',
    
    analyzing: 'AI is analyzing the statement...',
    alertSuccess: 'AI Analysis Complete! Item [ {item} ] identified and auto-registered to Quality Inspection queue.',
    
    modalTitle: 'Document Viewer', btnClose: 'Close',
    emptySearch: 'No statements found for the selected period.'
  },
  VN: { 
    title: 'OCR AI & Nhật ký Giao dịch', desc: 'Tải lên bảng sao kê để AI trích xuất mặt hàng và tự động đăng ký vào hàng đợi Kiểm tra Chất lượng (NCR).',
    uploadHint: 'Kéo thả hoặc nhấp để tải lên sao kê (PDF, Ảnh)',
    btnExport: 'Xuất Nhật ký',
    
    searchPlaceholder: 'Tìm tên mặt hàng, tên tệp',
    lblStartDate: 'Từ ngày', lblEndDate: 'Đến ngày',
    
    colDate: 'Ngày Tải lên', colOriginal: 'Tệp Gốc', colGenerated: 'Tên Tệp AI Tạo',
    colItem: 'Mặt hàng Trích xuất', colStatus: 'Trạng thái OCR / QA', colAction: 'Xem',
    
    statusOcrDone: 'Đã xong OCR', statusQaLinked: 'Đã Đăng ký QA',
    btnView: 'Xem Tài liệu',
    
    analyzing: 'AI đang phân tích sao kê...',
    alertSuccess: 'Phân tích AI Hoàn tất! Mặt hàng [ {item} ] đã được xác định và tự động đăng ký kiểm tra chất lượng.',
    
    modalTitle: 'Trình xem Tài liệu', btnClose: 'Đóng',
    emptySearch: 'Không tìm thấy sao kê nào trong khoảng thời gian đã chọn.'
  }
};

interface OcrLog {
  id: string;
  uploadDate: string;
  originalName: string;
  generatedName: string;
  itemName: string;
  fileType: string;
  qaLinked: boolean;
}

// 초기 목업 데이터
const initialLogs: OcrLog[] = [
  { id: 'LOG-001', uploadDate: '2026-05-28', originalName: 'scan_20260528_001.pdf', generatedName: '[거래명세서]_메인보드_PCB_ASSY_20260528.pdf', itemName: '메인보드 PCB ASSY', fileType: 'PDF', qaLinked: true },
  { id: 'LOG-002', uploadDate: '2026-05-30', originalName: 'IMG_9942.jpg', generatedName: '[거래명세서]_서보_모터_드라이버_20260530.jpg', itemName: '서보 모터 드라이버', fileType: 'IMG', qaLinked: true },
  { id: 'LOG-003', uploadDate: '2026-06-01', originalName: 'statement_vendor_A.png', generatedName: '[거래명세서]_특수합금_프레임_20260601.png', itemName: '특수합금 프레임', fileType: 'IMG', qaLinked: true },
];

// 랜덤 추출 품목명 (AI 시뮬레이션용)
const randomItems = ["고강도 알루미늄 패널", "산업용 파워서플라이", "센서 모듈 V2", "베어링 세트", "컨트롤 박스 외함"];

export default function OcrLogManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [logs, setLogs] = useState<OcrLog[]>(initialLogs);
  const [searchTerm, setSearchTerm] = useState('');
  
  // 기간 조회 State (기본값: 한 달 전 ~ 오늘)
  const today = new Date();
  const lastMonth = new Date(today);
  lastMonth.setMonth(today.getMonth() - 1);
  
  const [startDate, setStartDate] = useState(lastMonth.toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(today.toISOString().split('T')[0]);
  
  // 업로드 및 AI 처리 State
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // 뷰어 모달 State
  const [viewingLog, setViewingLog] = useState<OcrLog | null>(null);

  // 1. 기간 및 텍스트 필터링
  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      // 기간 체크
      const logDate = new Date(log.uploadDate);
      const start = new Date(startDate);
      const end = new Date(endDate);
      // 종료일의 경우 23:59:59까지 포함하도록 처리
      end.setHours(23, 59, 59, 999);
      
      const isWithinDate = logDate >= start && logDate <= end;
      
      // 검색어 체크
      const matchSearch = log.itemName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.generatedName.toLowerCase().includes(searchTerm.toLowerCase());
      
      return isWithinDate && matchSearch;
    });
  }, [logs, startDate, endDate, searchTerm]);

  // 2. 파일 업로드 및 AI 시뮬레이션
  const processFile = (file: File) => {
    setIsProcessing(true);
    
    // AI 분석 시뮬레이션 (2초 소요)
    setTimeout(() => {
      const todayStr = new Date().toISOString().split('T')[0];
      const ext = file.name.split('.').pop()?.toUpperCase() || 'PDF';
      const fileType = ['JPG', 'JPEG', 'PNG'].includes(ext) ? 'IMG' : 'PDF';
      
      // AI가 품목명을 추출했다고 가정
      const extractedItem = randomItems[Math.floor(Math.random() * randomItems.length)];
      
      // 파일명 생성 규약: [거래명세서]_[품목명]_[YYYYMMDD]
      const safeItemName = extractedItem.replace(/ /g, '_');
      const generatedName = `[거래명세서]_${safeItemName}_${todayStr.replace(/-/g, '')}.${ext.toLowerCase()}`;
      
      const newLog: OcrLog = {
        id: `LOG-${Math.floor(Math.random() * 10000)}`,
        uploadDate: todayStr,
        originalName: file.name,
        generatedName: generatedName,
        itemName: extractedItem,
        fileType: fileType,
        qaLinked: true // 품질검사 자동 생성 완료 상태
      };
      
      setLogs([newLog, ...logs]);
      setIsProcessing(false);
      
      // 알림창 (품질검사 연동 메시지 포함)
      alert(t.alertSuccess.replace('{item}', extractedItem));
      
    }, 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) processFile(e.target.files[0]);
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) processFile(e.dataTransfer.files[0]);
  };

  // 3. 엑셀 다운로드 (기존 구현 방식 활용)
  const handleExport = () => {
    let csvContent = '\uFEFF업로드일자,원본파일명,AI생성파일명,추출품목명,품질연동여부\n';
    filteredLogs.forEach(log => {
      csvContent += `"${log.uploadDate}","${log.originalName}","${log.generatedName}","${log.itemName}","${log.qaLinked ? 'Y' : 'N'}"\n`;
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `OCR_Log_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><ScanText size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex w-full sm:w-auto">
          <button onClick={handleExport} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={16}/> {t.btnExport}
          </button>
        </div>
      </div>

      {/* 💡 AI Upload Area (Drag & Drop) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        {!isProcessing ? (
          <div 
            className="border-2 border-dashed border-indigo-200 bg-indigo-50/50 rounded-xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-indigo-50 hover:border-indigo-400 transition-colors group"
            onDragOver={e => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,image/*" onChange={handleFileChange} />
            <div className="p-4 bg-white rounded-full shadow-sm mb-4 group-hover:scale-110 transition-transform">
              <UploadCloud size={32} className="text-indigo-500" />
            </div>
            <p className="text-sm font-black text-slate-700">{t.uploadHint}</p>
            <p className="text-xs font-bold text-slate-400 mt-2">지원 포맷: PDF, JPG, PNG</p>
          </div>
        ) : (
          <div className="bg-slate-900 rounded-xl p-10 shadow-inner relative overflow-hidden flex flex-col items-center justify-center text-center h-[200px]">
            <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 shadow-[0_0_15px_#6366f1] animate-[scan_1.5s_ease-in-out_infinite] z-20"></div>
            <RefreshCw size={40} className="text-indigo-400 animate-spin mb-4 relative z-10"/>
            <p className="text-sm font-black text-white tracking-wider relative z-10">{t.analyzing}</p>
          </div>
        )}
      </div>

      {/* Main Table Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Toolbar (기간 설정 및 검색) */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 sticky top-0 z-10">
          
          {/* 기간 설정 (Date Range) */}
          <div className="flex items-center gap-2 w-full lg:w-auto">
            <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm">
              <Calendar size={14} className="text-slate-400 mr-2"/>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <span>{t.lblStartDate}</span>
                <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} className="outline-none bg-transparent font-black text-slate-800"/>
              </div>
            </div>
            <span className="text-slate-400 font-bold">~</span>
            <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm">
              <Calendar size={14} className="text-slate-400 mr-2"/>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <span>{t.lblEndDate}</span>
                <input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} className="outline-none bg-transparent font-black text-slate-800"/>
              </div>
            </div>
          </div>

          <div className="relative w-full lg:w-96">
            <input 
              type="text" 
              value={searchTerm} 
              onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-32 text-center">{t.colDate}</th>
                <th className="p-4 w-56">{t.colOriginal}</th>
                <th className="p-4">{t.colGenerated}</th>
                <th className="p-4 w-48">{t.colItem}</th>
                <th className="p-4 text-center w-56">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-32">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="transition-colors hover:bg-slate-50 group">
                  <td className="p-4 pl-6 text-center">
                    <span className="text-xs font-bold text-slate-600">{log.uploadDate}</span>
                  </td>
                  
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {log.fileType === 'PDF' ? <FileText size={14} className="text-rose-500"/> : <FileImage size={14} className="text-blue-500"/>}
                      <span className="text-[11px] font-bold text-slate-500 truncate max-w-[180px]" title={log.originalName}>
                        {log.originalName}
                      </span>
                    </div>
                  </td>
                  
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <ArrowRight size={14} className="text-slate-300 shrink-0"/>
                      <span className="font-black text-indigo-700 text-xs tracking-wide">{log.generatedName}</span>
                    </div>
                  </td>
                  
                  <td className="p-4">
                    <span className="inline-block px-2.5 py-1 bg-slate-800 text-white rounded text-[11px] font-black">
                      {log.itemName}
                    </span>
                  </td>

                  <td className="p-4 text-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-black text-emerald-600">
                        <CheckCircle size={12}/> {t.statusOcrDone}
                      </span>
                      {log.qaLinked && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                          <ShieldCheck size={12}/> {t.statusQaLinked}
                        </span>
                      )}
                    </div>
                  </td>
                  
                  <td className="p-4 text-center pr-6">
                    <button 
                      onClick={() => setViewingLog(log)}
                      className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-[11px] font-black shadow-sm transition-colors w-full"
                    >
                      <Eye size={12}/> {t.btnView}
                    </button>
                  </td>
                </tr>
              ))}
              
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <ScanText size={48} className="mb-4 opacity-20"/>
                      <p className="font-black text-lg text-slate-600">{t.emptySearch}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 거래명세서 뷰어 (Modal) */}
      {viewingLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            
            <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-indigo-400"/>
                <div>
                  <h2 className="text-lg font-black">{t.modalTitle}</h2>
                  <p className="text-xs font-bold text-slate-400">{viewingLog.generatedName}</p>
                </div>
              </div>
              <button onClick={() => setViewingLog(null)} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <X size={24} className="text-slate-400 hover:text-white"/>
              </button>
            </div>

            {/* 뷰어 콘텐츠 (가상 렌더링 영역) */}
            <div className="flex-1 bg-slate-100 p-8 flex justify-center overflow-auto relative">
              <div className="bg-white shadow-lg w-full max-w-2xl min-h-full p-10 flex flex-col relative border border-slate-300">
                <div className="text-center border-b-2 border-slate-800 pb-4 mb-8">
                  <h1 className="text-3xl font-black text-slate-900 tracking-widest">거 래 명 세 서</h1>
                </div>
                
                <div className="grid grid-cols-2 gap-8 text-sm font-bold text-slate-700">
                  <div>
                    <p className="mb-2">일자: {viewingLog.uploadDate}</p>
                    <p>공급자: (주)테스트벤더</p>
                  </div>
                  <div className="text-right">
                    <p className="mb-2">공급받는자: 아이유에스(IUES) 공장</p>
                  </div>
                </div>

                <div className="mt-10 border-t-2 border-slate-800 pt-4">
                  <h3 className="font-black text-slate-800 mb-2">AI 추출 품목 (자동 연동됨)</h3>
                  <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-lg flex justify-between items-center">
                    <span className="text-lg font-black text-indigo-700">{viewingLog.itemName}</span>
                    <span className="text-xs font-black text-indigo-500 bg-white px-2 py-1 rounded border border-indigo-100">수량: 100 EA</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end shrink-0">
              <button 
                onClick={() => setViewingLog(null)} 
                className="px-6 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-black shadow-md transition-colors"
              >
                {t.btnClose}
              </button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}} />
    </div>
  );
}