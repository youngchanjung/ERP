import { useState, useMemo, useEffect } from 'react';
import { 
  BookMarked, Download, Upload, FileText, Search, 
  Printer, ZoomIn, ZoomOut, FileBadge, Info,
  ChevronLeft, ChevronRight // 💡 페이지 이동 아이콘 추가
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '품질 규정 (문서 관리)', desc: '최신 품질 표준서 및 조달 규정 통합 관리 및 열람',
    search: '문서 명칭 검색...', upload: '새 문서 업로드',
  },
  EN: { 
    title: 'Quality Regulations', desc: 'Manage and view the latest quality standards and procurement regulations',
    search: 'Search document name...', upload: 'Upload Document',
  },
  VN: { 
    title: 'Quy định Chất lượng', desc: 'Quản lý và xem các tiêu chuẩn chất lượng và quy định mua sắm mới nhất',
    search: 'Tìm kiếm tên tài liệu...', upload: 'Tải lên tài liệu',
  }
};

interface RegulationDoc {
  id: string;
  title: string;
  date: string;
  size: string;
  rev: string;
  author: string;
  totalPages: number; // 💡 총 페이지 수 속성 추가
}

export default function QualityRegulations({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDocId, setSelectedDocId] = useState<string | null>('DOC-001');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [currentPage, setCurrentPage] = useState<number>(1); // 💡 현재 페이지 상태 관리

  // 💡 [Data] 품질 규정 문서 목록 모의 데이터 (totalPages 추가)
  const [docs] = useState<RegulationDoc[]>([
    { id: 'DOC-001', title: '20260521_moduwalls_조달품질규정_12차개정본.pdf', date: '2026-05-21', size: '2.4MB', rev: 'Rev. 12', author: '전상현', totalPages: 15 },
    { id: 'DOC-002', title: '생산_품질_관리_표준서_통합_moduwalls_Rev12_V2.pdf', date: '2026-05-21', size: '4.8MB', rev: 'Rev. 12', author: '품질팀', totalPages: 42 },
    { id: 'DOC-003', title: 'IUES_BIPV_성능시험_세부절차서.pdf', date: '2026-04-15', size: '1.2MB', rev: 'Rev. 03', author: '기술연구소', totalPages: 8 },
    { id: 'DOC-004', title: '베트남_QCVN_06_화재안전기준_요약본.pdf', date: '2026-03-10', size: '3.1MB', rev: 'Rev. 01', author: '해외사업부', totalPages: 12 },
  ]);

  const filteredDocs = useMemo(() => {
    return docs.filter(d => d.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [docs, searchTerm]);

  const selectedDoc = docs.find(d => d.id === selectedDocId);

  // 문서가 변경될 때마다 줌 레벨과 페이지를 1페이지로 초기화
  useEffect(() => {
    setZoomLevel(100);
    setCurrentPage(1);
  }, [selectedDocId]);

  const handlePrintPdf = () => window.print();

  const handleDownload = () => {
    if (selectedDoc) alert(`${selectedDoc.title} 파일 다운로드를 시작합니다.`);
  };

  // 💡 페이지 이동 핸들러
  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    if (selectedDoc) {
      setCurrentPage(prev => Math.min(selectedDoc.totalPages, prev + 1));
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* 💡 헤더 영역 */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-teal-50 text-teal-600 rounded-xl"><BookMarked size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-xl font-black text-sm hover:bg-slate-900 transition-all shadow-sm">
          <Upload size={16}/> {t.upload}
        </button>
      </div>

      {/* 💡 메인 2단 분할 뷰 */}
      <div className="flex flex-col md:flex-row gap-6 flex-1 min-h-0 print:block">
        
        {/* Left: 문서 리스트 */}
        <div className="md:w-1/3 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden min-h-0 print:hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.search} className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-500 font-bold shadow-sm" />
              <Search size={16} className="absolute left-3 top-3 text-slate-400"/>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2 bg-slate-50/30">
            {filteredDocs.map(doc => (
              <div 
                key={doc.id} 
                onClick={() => setSelectedDocId(doc.id)}
                className={`w-full text-left p-4 rounded-xl cursor-pointer transition-all border ${selectedDocId === doc.id ? 'bg-teal-50 border-teal-200 shadow-sm' : 'bg-white hover:bg-slate-50 border-slate-200'}`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black px-2 py-0.5 rounded bg-slate-800 text-white tracking-widest">{doc.rev}</span>
                  <span className="text-xs font-bold text-slate-500">{doc.date}</span>
                </div>
                <p className={`text-sm font-black mb-2 leading-tight ${selectedDocId === doc.id ? 'text-teal-900' : 'text-slate-800'}`}>
                  {doc.title}
                </p>
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100/80">
                  <span className="text-xs text-slate-500 font-bold flex items-center gap-1"><FileText size={12}/> {doc.totalPages} Pages ({doc.size})</span>
                  <span className="text-xs text-slate-500 font-bold text-right">{doc.author} 작성</span>
                </div>
              </div>
            ))}
            {filteredDocs.length === 0 && (
              <div className="text-center p-8 text-slate-400 font-bold">검색 결과가 없습니다.</div>
            )}
          </div>
        </div>

        {/* Right: 우측 문서 뷰어 (PDF Reader 역할) */}
        <div className="md:w-2/3 bg-slate-300 rounded-2xl shadow-inner border border-slate-400 flex flex-col min-h-0 overflow-hidden print:bg-white print:border-none print:shadow-none print:w-full print:overflow-visible">
          {selectedDoc ? (
            <div className="flex flex-col h-full">
              
              {/* 뷰어 헤더 및 툴바 */}
              <div className="bg-slate-800 px-5 py-3 flex justify-between items-center text-white shrink-0 print:hidden shadow-md z-10">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <FileBadge size={20} className="shrink-0 text-teal-400"/>
                  <h3 className="font-bold truncate text-sm">{selectedDoc.title}</h3>
                </div>

                <div className="flex items-center gap-4">
                  {/* 💡 페이지 전환 컨트롤 */}
                  <div className="flex items-center gap-1 bg-slate-900/60 rounded-lg p-1 shrink-0 border border-slate-700">
                    <button 
                      onClick={handlePrevPage} 
                      disabled={currentPage === 1}
                      className="p-1.5 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed rounded transition-colors text-slate-300 hover:text-white" 
                      title="이전 페이지"
                    >
                      <ChevronLeft size={16}/>
                    </button>
                    <div className="w-16 text-center text-xs font-mono font-black text-white tracking-widest">
                      {currentPage} / {selectedDoc.totalPages}
                    </div>
                    <button 
                      onClick={handleNextPage} 
                      disabled={currentPage === selectedDoc.totalPages}
                      className="p-1.5 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed rounded transition-colors text-slate-300 hover:text-white" 
                      title="다음 페이지"
                    >
                      <ChevronRight size={16}/>
                    </button>
                  </div>
                  
                  {/* 줌(Zoom) 컨트롤 */}
                  <div className="flex items-center gap-1 bg-slate-900/60 rounded-lg p-1 shrink-0 border border-slate-700 hidden sm:flex">
                    <button onClick={() => setZoomLevel(prev => Math.max(50, prev - 10))} className="p-1.5 hover:bg-slate-700 rounded transition-colors text-slate-300 hover:text-white" title="축소">
                      <ZoomOut size={16}/>
                    </button>
                    <div className="w-12 text-center text-xs font-mono font-black tracking-tighter">
                      {zoomLevel}%
                    </div>
                    <button onClick={() => setZoomLevel(prev => Math.min(200, prev + 10))} className="p-1.5 hover:bg-slate-700 rounded transition-colors text-slate-300 hover:text-white" title="확대">
                      <ZoomIn size={16}/>
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 ml-4">
                  <button onClick={handleDownload} className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 hover:bg-teal-500 rounded-lg text-xs font-bold transition-colors">
                    <Download size={14}/> <span className="hidden sm:inline">다운로드</span>
                  </button>
                  <button onClick={handlePrintPdf} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-600 hover:bg-slate-500 rounded-lg text-xs font-bold transition-colors">
                    <Printer size={14}/> <span className="hidden sm:inline">인쇄</span>
                  </button>
                </div>
              </div>
              
              {/* 가상 PDF 문서 렌더링 영역 */}
              <div className="flex-1 overflow-auto custom-scrollbar p-8 flex justify-center items-start bg-slate-200/80">
                
                {/* 스케일링이 적용되는 문서 컨테이너 (A4 비율: 21cm x 29.7cm) */}
                <div 
                  className="bg-white shadow-xl flex flex-col origin-top transition-transform duration-200 ease-out print:shadow-none print:m-0"
                  style={{ 
                    width: '21cm', 
                    minHeight: '29.7cm', 
                    transform: `scale(${zoomLevel / 100})`,
                    marginBottom: zoomLevel > 100 ? `${29.7 * (zoomLevel / 100 - 1)}cm` : '0',
                    marginRight: zoomLevel > 100 ? `${21 * (zoomLevel / 100 - 1)}cm` : '0',
                    transformOrigin: 'top center'
                  }}
                >
                  <div className="p-12 h-full flex flex-col">
                    
                    {/* 모의 문서 헤더 */}
                    <div className="border-b-[3px] border-slate-900 pb-4 mb-8 text-center flex justify-between items-end">
                      <div className="text-left">
                        <p className="text-xs font-bold text-slate-500 tracking-widest">{selectedDoc.id}</p>
                        <p className="text-sm font-black text-slate-800 mt-1">INTEGRA D&C</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-slate-800">{selectedDoc.rev}</p>
                        <p className="text-xs font-bold text-slate-500">{selectedDoc.date}</p>
                      </div>
                    </div>

                    {/* 💡 페이지 번호에 따른 콘텐츠 시뮬레이션 */}
                    {currentPage === 1 ? (
                      // 1페이지 (표지 및 개요)
                      <>
                        <div className="text-center mb-12">
                          <h1 className="text-3xl font-black tracking-widest text-slate-900 mb-2">
                            {selectedDoc.id === 'DOC-001' ? '조달 품질규정' : '생산·품질 관리 표준서'}
                          </h1>
                          <p className="text-base text-slate-500 font-bold uppercase tracking-widest">
                            {selectedDoc.id === 'DOC-001' ? 'Procurement Quality Specification' : 'Manufacturing & Quality Standard'}
                          </p>
                        </div>

                        <div className="flex-1 space-y-8 text-[13px] text-slate-800 leading-loose">
                          <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg flex gap-3 text-teal-900">
                            <Info size={18} className="shrink-0 mt-0.5 text-teal-600"/>
                            <p className="font-bold">이 화면은 문서 통합 뷰어입니다. 실제 운영 환경에서는 PDF 렌더링 라이브러리를 통해 <span className="bg-teal-100 px-1 rounded">{selectedDoc.title}</span> 파일의 원본 내용이 출력됩니다. (현재 페이지: {currentPage})</p>
                          </div>

                          <div>
                            <h3 className="font-black text-slate-900 text-lg mb-3 border-l-4 border-slate-900 pl-3">1. 목적 및 적용 범위</h3>
                            <p className="pl-4">
                              본 규정은 Integra D&C(이하 '당사')가 moduwalls 브랜드로 생산하는 유닛 커튼월 제품(IUES·modusolid)의 원부자재 및 복합 프로파일을 조달함에 있어, 조달 단계별 품질 검사의 기준·주체·시점·증빙을 명확히 규정하여 완제품의 품질과 법적 적합성을 확보하는 것을 목적으로 한다.
                            </p>
                          </div>
                          
                          <div>
                            <h3 className="font-black text-slate-900 text-lg mb-3 border-l-4 border-slate-900 pl-3">2. 적용 원칙</h3>
                            <p className="pl-4">
                              본 규정의 모든 기술 기준은 한국(KS/관계 법령)과 베트남(TCVN/QCVN) 중 더 엄격한 기준을 상위 기준으로 채택한다. 생산국과 사용국이 다른 경우 사용국 규제를 최종 합격 기준으로 적용한다.
                            </p>
                          </div>

                          <div>
                            <h3 className="font-black text-slate-900 text-lg mb-3 border-l-4 border-slate-900 pl-3">3. 문서 관리 이력</h3>
                            <table className="w-full text-center border-collapse border border-slate-400 mt-2 text-xs">
                              <thead className="bg-slate-100">
                                <tr>
                                  <th className="border border-slate-400 py-2">개정 차수</th>
                                  <th className="border border-slate-400 py-2">일자</th>
                                  <th className="border border-slate-400 py-2">작성자</th>
                                  <th className="border border-slate-400 py-2">주요 내용</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td className="border border-slate-400 py-2 font-bold">{selectedDoc.rev}</td>
                                  <td className="border border-slate-400 py-2">{selectedDoc.date}</td>
                                  <td className="border border-slate-400 py-2">{selectedDoc.author}</td>
                                  <td className="border border-slate-400 py-2 text-left px-2">전면 재구조화 및 최신 법규 반영</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </>
                    ) : (
                      // 2페이지 이상 (상세 본문)
                      <div className="flex-1 space-y-8 text-[13px] text-slate-800 leading-loose">
                        <div>
                          <h3 className="font-black text-slate-900 text-lg mb-3 border-l-4 border-slate-900 pl-3">제 {currentPage + 2} 장. 세부 검사 및 승인 지침</h3>
                          <p className="pl-4 mb-4">
                            본 페이지는 {selectedDoc.title} 문서의 <span className="font-black text-rose-600">{currentPage} 페이지</span>입니다. 상단의 이전/다음 버튼을 눌러 페이지를 전환할 수 있습니다.
                          </p>
                          <table className="w-full text-left border-collapse border border-slate-400 mt-2 text-xs">
                            <thead className="bg-slate-100">
                              <tr>
                                <th className="border border-slate-400 p-2 w-1/4">구분</th>
                                <th className="border border-slate-400 p-2">상세 요건 및 기준</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="border border-slate-400 p-2 font-bold bg-slate-50">수입 검사 (IQC)</td>
                                <td className="border border-slate-400 p-2">자재 입고 시 MTC(Mill Test Certificate) 원본을 대조하여 성분 및 물성이 계약 사양과 일치하는지 전수 확인한다.</td>
                              </tr>
                              <tr>
                                <td className="border border-slate-400 p-2 font-bold bg-slate-50">부적합 처리 (NCR)</td>
                                <td className="border border-slate-400 p-2">결함 발견 시 즉시 해당 Lot를 '부적합 대기구역'으로 격리하고, 24시간 이내에 공급사에 NCR을 발행하여 8D Report를 징구한다.</td>
                              </tr>
                              <tr>
                                <td className="border border-slate-400 p-2 font-bold bg-slate-50">현장 실사</td>
                                <td className="border border-slate-400 p-2">연 1회 이상 공급사 공장을 방문하여 제조 설비 상태, 3정5S, 계측기 교정 상태를 점검해야 한다.</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* 문서 푸터 */}
                    <div className="mt-auto pt-8 border-t-[3px] border-slate-900 text-center text-xs text-slate-500 font-black tracking-widest flex justify-between">
                      <span>CONFIDENTIAL</span>
                      <span>IUES GLOBAL ERP - QUALITY MANAGEMENT</span>
                      {/* 💡 현재 페이지 및 총 페이지 반영 */}
                      <span>PAGE {currentPage} OF {selectedDoc.totalPages}</span>
                    </div>

                  </div>
                </div>
              </div>
              
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50">
              <BookMarked size={64} className="mb-4 opacity-20 text-slate-500"/>
              <p className="font-bold text-lg text-slate-500">좌측 목록에서 열람할 문서를 선택해주세요.</p>
              <p className="text-sm mt-1">PDF 전용 뷰어를 통해 내용을 확대하여 확인할 수 있습니다.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}