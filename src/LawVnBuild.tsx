import { useState, useRef } from 'react';
import { 
  Building2, Database, Sparkles, Plus, FileText, UploadCloud, 
  Languages, Eye, BrainCircuit, X, CheckCircle2, Search
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

// 업로드된 규격 데이터 타입 정의
interface Regulation {
  id: string;
  title: string;
  code: string;
  origFileName: string | null;
  origFileUrl: string | null;
  transFileName: string | null;
  transFileUrl: string | null;
  date: string;
}

export default function LawVnBuild({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const [regulations, setRegulations] = useState<Regulation[]>([]);
  const [activeReg, setActiveReg] = useState<Regulation | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [pdfTab, setPdfTab] = useState<'ORIG' | 'TRANS'>('ORIG');
  const [isUploading, setIsUploading] = useState(false);

  // 폼 상태
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [origFile, setOrigFile] = useState<File | null>(null);
  const [transFile, setTransFile] = useState<File | null>(null);

  const origInputRef = useRef<HTMLInputElement>(null);
  const transInputRef = useRef<HTMLInputElement>(null);

  const dict = {
    KO: {
      menu_title: "베트남 건축법 (Building Act)",
      menu_desc: "베트남 건설부(BXD) 기본법령 원문/번역본을 업로드하면 자동으로 PDF 변환 및 전사 AI 통합 검색 엔진에 학습됩니다.",
    }
  };
  const t = dict[currentLang] || dict.KO;

  const handleSave = () => {
    if (!title || !code) return alert("제목과 법규명을 입력해 주세요.");
    
    setIsUploading(true);
    
    // 업로드 및 PDF 변환, AI 인덱싱 시뮬레이션
    setTimeout(() => {
      const newReg: Regulation = {
        id: `vn_build_${Date.now()}`,
        title,
        code,
        origFileName: origFile ? origFile.name : null,
        origFileUrl: origFile ? URL.createObjectURL(origFile) : null,
        transFileName: transFile ? transFile.name : null,
        transFileUrl: transFile ? URL.createObjectURL(transFile) : null,
        date: new Date().toISOString().split('T')[0]
      };

      setRegulations([newReg, ...regulations]);
      setActiveReg(newReg);
      setIsAdding(false);
      setIsUploading(false);
      
      // 폼 초기화
      setTitle(''); setCode(''); setOrigFile(null); setTransFile(null);
    }, 1500);
  };

  return (
    <div className="w-full h-full flex flex-col space-y-4 pb-6 animate-in fade-in duration-500">
      
      {/* 🌑 헤더 영역 (Blue 테마 적용) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-500/20">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight uppercase flex items-center gap-2">
              {t.menu_title} <Database size={20} className="text-blue-400" />
            </h1>
            <p className="text-slate-400 text-sm font-medium mt-1">
              {t.menu_desc}
            </p>
          </div>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setActiveReg(null); }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-black px-5 py-3 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20"
        >
          <Plus size={18} /> 신규 법규 등록
        </button>
      </div>

      {/* 📋 메인 레이아웃 */}
      <div className="flex gap-4 flex-1 overflow-hidden">
        
        {/* 좌측: 등록된 규격 리스트 */}
        <div className="w-1/3 bg-white rounded-[32px] shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h2 className="font-black text-slate-800 flex items-center gap-2"><FileText size={18} className="text-blue-500"/> 등록된 문서함</h2>
            <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-lg text-[10px] font-black">{regulations.length} 건</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-slate-50/30">
            {regulations.length === 0 && !isAdding && (
              <div className="text-center py-20 text-slate-400">
                <Database size={40} className="mx-auto mb-3 opacity-20" />
                <p className="text-sm font-bold">등록된 법규가 없습니다.</p>
                <p className="text-xs mt-1">우측 상단의 '신규 법규 등록'을 클릭하세요.</p>
              </div>
            )}
            {regulations.map(reg => (
              <div 
                key={reg.id} 
                onClick={() => { setActiveReg(reg); setIsAdding(false); }}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${activeReg?.id === reg.id ? 'bg-blue-50 border-blue-500 shadow-md shadow-blue-500/10' : 'bg-white border-slate-200 hover:border-blue-300'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-mono font-black text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{reg.code}</span>
                  <span className="flex items-center gap-1 text-[9px] font-black text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded uppercase"><BrainCircuit size={10}/> AI Synced</span>
                </div>
                <h3 className="font-black text-slate-800 text-sm line-clamp-2">{reg.title}</h3>
                <div className="mt-3 flex gap-2 text-[10px] font-bold text-slate-400">
                  {reg.origFileName && <span className="flex items-center gap-1"><FileText size={12}/> 원문 O</span>}
                  {reg.transFileName && <span className="flex items-center gap-1"><Languages size={12}/> 번역 O</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 우측: 업로드 폼 또는 PDF 뷰어 */}
        <div className="w-2/3 bg-white rounded-[32px] shadow-sm border border-slate-200 flex flex-col overflow-hidden relative">
          
          {isAdding ? (
            /* 📝 신규 등록 폼 */
            <div className="p-8 flex-1 overflow-y-auto">
              <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                <h2 className="text-xl font-black text-slate-800 flex items-center gap-2"><UploadCloud className="text-blue-600"/> 신규 법규 직접 업로드</h2>
                <button onClick={() => setIsAdding(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full"><X size={20}/></button>
              </div>
              
              <div className="space-y-6 max-w-2xl">
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase">법규명 / 코드 (Code)</label>
                  <input type="text" value={code} onChange={e => setCode(e.target.value)} placeholder="ex) 50/2014/QH13 (건설법)" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase">법규 제목 (Title)</label>
                  <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="ex) 베트남 건설법 (Law on Construction)" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  {/* 원문 업로드 */}
                  <div 
                    onClick={() => origInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all"
                  >
                    <FileText size={32} className={origFile ? "text-blue-500 mb-2" : "text-slate-300 mb-2"} />
                    <span className="text-sm font-black text-slate-700">{origFile ? origFile.name : '원문 파일 선택'}</span>
                    <span className="text-[10px] font-bold text-slate-400 mt-1">PDF, Word 자동 변환 지원</span>
                    <input type="file" ref={origInputRef} className="hidden" accept=".pdf,.doc,.docx" onChange={e => setOrigFile(e.target.files?.[0] || null)} />
                  </div>

                  {/* 번역본 업로드 */}
                  <div 
                    onClick={() => transInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-slate-50 hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all"
                  >
                    <Languages size={32} className={transFile ? "text-blue-500 mb-2" : "text-slate-300 mb-2"} />
                    <span className="text-sm font-black text-slate-700">{transFile ? transFile.name : '번역본 파일 선택 (선택)'}</span>
                    <span className="text-[10px] font-bold text-slate-400 mt-1">한국어/영어 번역본 PDF 매핑</span>
                    <input type="file" ref={transInputRef} className="hidden" accept=".pdf,.doc,.docx" onChange={e => setTransFile(e.target.files?.[0] || null)} />
                  </div>
                </div>

                {/* AI 인덱싱 고지 */}
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-start gap-3 mt-4">
                  <BrainCircuit className="text-indigo-500 mt-0.5 shrink-0" size={18} />
                  <div>
                    <h4 className="text-xs font-black text-indigo-900">AI 검색 엔진 자동 학습 및 PDF 규격화</h4>
                    <p className="text-[11px] font-medium text-indigo-700 mt-1 leading-relaxed">
                      저장 시 시스템이 파일을 PDF 포맷으로 표준화하며, 메인 화면의 Gemini / GPT 검색창에서 해당 법규에 대한 질의응답이 즉시 가능해집니다.
                    </p>
                  </div>
                </div>

                <div className="pt-6 flex justify-end">
                  <button onClick={handleSave} disabled={isUploading} className="bg-slate-900 hover:bg-slate-800 text-white font-black px-8 py-3.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg disabled:opacity-50">
                    {isUploading ? <RefreshCw size={18} className="animate-spin" /> : <CheckCircle2 size={18} />}
                    {isUploading ? 'PDF 변환 및 AI 학습 중...' : '문서 저장 및 AI 등록'}
                  </button>
                </div>
              </div>
            </div>
          ) : activeReg ? (
            /* 📄 문서 뷰어 화면 */
            <div className="flex flex-col h-full bg-slate-50">
              <div className="bg-white p-4 border-b border-slate-200 flex justify-between items-center shrink-0">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-mono font-black text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{activeReg.code}</span>
                    <span className="flex items-center gap-1 text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100"><Search size={10}/> 메인 AI 검색 연동됨</span>
                  </div>
                  <h2 className="text-lg font-black text-slate-800">{activeReg.title}</h2>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button onClick={() => setPdfTab('ORIG')} className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-2 ${pdfTab === 'ORIG' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
                    <FileText size={14}/> 원문 보기
                  </button>
                  <button onClick={() => setPdfTab('TRANS')} className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-2 ${pdfTab === 'TRANS' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
                    <Languages size={14}/> 번역본 보기
                  </button>
                </div>
              </div>
              <div className="flex-1 p-4">
                {/* PDF iframe 렌더링 영역 */}
                {(pdfTab === 'ORIG' ? activeReg.origFileUrl : activeReg.transFileUrl) ? (
                  <iframe 
                    src={(pdfTab === 'ORIG' ? activeReg.origFileUrl : activeReg.transFileUrl) || ''} 
                    className="w-full h-full rounded-2xl border border-slate-300 shadow-inner bg-white"
                    title="PDF Viewer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl bg-white">
                    <Eye size={48} className="text-slate-200 mb-3" />
                    <p className="text-sm font-bold text-slate-400">해당 탭의 등록된 파일이 없습니다.</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* 빈 대기 화면 */
            <div className="flex-1 flex flex-col items-center justify-center text-center bg-slate-50/50">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-sm">
                <Building2 className="w-8 h-8 text-blue-400" />
              </div>
              <h2 className="text-lg font-black text-slate-700">베트남 건축법 문서를 선택해 주세요</h2>
              <p className="text-sm text-slate-400 mt-2 font-medium max-w-sm">좌측 목록에서 열람할 법규를 선택하거나, 우측 상단의 등록 버튼을 눌러 새로운 문서를 AI에 학습시키세요.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}