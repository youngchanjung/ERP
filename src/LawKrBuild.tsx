import { useState, useEffect } from 'react';
import { 
  Building, ExternalLink, RefreshCw, Scale, Search, 
  AlertCircle, ShieldCheck, Languages, Globe
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function LawKrBuild({ currentLang = 'KO' }: { currentLang?: LangType }) {
  // 문서 뷰어의 언어 상태 (기본적으로 시스템 언어를 따라가되, 사용자가 개별 변경 가능)
  const [docLang, setDocLang] = useState<LangType>(currentLang);
  const [iframeKey, setIframeKey] = useState(0);

  // 시스템 언어가 변경되면 문서 언어도 동기화
  useEffect(() => {
    setDocLang(currentLang);
  }, [currentLang]);

  const dict = {
    KO: {
      menu_title: "한국 건축법",
      menu_desc: "국가법령정보센터 연동 - 대한민국 건축법 전문을 다국어(한/영/베)로 조회합니다.",
      lbl_sync: "국가법령 다국어 API 연동 중",
      btn_new_window: "새 창에서 열기",
      btn_refresh: "새로고침",
      warn_msg: "※ 영문은 법제연구원(KLRI), 베트남어는 AI 자동번역을 통해 제공됩니다. 로딩이 길어지면 '새 창에서 열기'를 사용하세요."
    },
    VN: {
      menu_title: "Luật Xây Dựng Hàn Quốc",
      menu_desc: "Liên kết Pháp luật Quốc gia - Tra cứu toàn văn Luật Xây dựng Hàn Quốc (Hàn/Anh/Việt).",
      lbl_sync: "Đang kết nối API Đa ngôn ngữ",
      btn_new_window: "Mở cửa sổ mới",
      btn_refresh: "Làm mới",
      warn_msg: "※ Tiếng Việt được dịch tự động bằng AI từ bản gốc. Vui lòng nhấp 'Mở cửa sổ mới' nếu tải chậm."
    },
    EN: {
      menu_title: "Korea Building Act",
      menu_desc: "National Law Center - Search the full text of the Building Act in multiple languages.",
      lbl_sync: "Live Sync with Multi-lang API",
      btn_new_window: "New Window",
      btn_refresh: "Refresh",
      warn_msg: "※ English is provided by KLRI, VN by Auto-translation. Click 'New Window' if loading takes too long."
    }
  };

  const t = dict[currentLang] || dict.KO;

  // 선택된 언어에 따른 타겟 URL 생성기
  const getTargetUrl = (lang: LangType) => {
    const koUrl = "https://www.law.go.kr/법령/건축법";
    if (lang === 'KO') {
      return koUrl;
    } else if (lang === 'EN') {
      // 한국법제연구원(KLRI) 영문법령센터 건축법 검색 결과로 연결
      return "https://elaw.klri.re.kr/eng_service/lawSearch.do?target=engLsNm&kwd=Building+Act";
    } else if (lang === 'VN') {
      // 베트남어는 구글 웹페이지 번역기를 통해 법제처 원문을 실시간 번역
      return `https://translate.google.com/translate?hl=vi&sl=ko&tl=vi&u=${encodeURIComponent(koUrl)}`;
    }
    return koUrl;
  };

  const currentUrl = getTargetUrl(docLang);

  const handleOpenNewWindow = () => {
    window.open(currentUrl, '_blank');
  };

  const handleRefresh = () => {
    setIframeKey(prev => prev + 1); 
  };

  return (
    <div className="w-full h-full flex flex-col space-y-6 pb-6 animate-in fade-in duration-500">
      
      {/* 🌑 헤더 영역 */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-teal-500 rounded-2xl text-slate-950 shadow-lg shadow-teal-500/20">
            <Building className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight uppercase flex items-center gap-2">
              {t.menu_title} <Scale size={20} className="text-teal-400" />
            </h1>
            <p className="text-slate-400 text-sm font-medium mt-1">{t.menu_desc}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex bg-emerald-500/10 text-emerald-400 text-[10px] font-black px-4 py-2 rounded-xl border border-emerald-500/20 uppercase tracking-widest items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            {t.lbl_sync}
          </div>
          <button onClick={handleRefresh} className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-black px-4 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2">
            <RefreshCw size={16} /> <span className="hidden sm:inline">{t.btn_refresh}</span>
          </button>
          <button onClick={handleOpenNewWindow} className="bg-teal-500 hover:bg-teal-600 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-teal-500/20">
            <ExternalLink size={18} /> {t.btn_new_window}
          </button>
        </div>
      </div>

      {/* ⚠️ 안내 메시지 바 */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-center gap-3 shrink-0 shadow-sm">
        <AlertCircle size={18} className="text-amber-500 shrink-0" />
        <p className="text-xs font-bold text-amber-700">{t.warn_msg}</p>
      </div>

      {/* 📄 법령 뷰어 영역 */}
      <div className="bg-white rounded-[32px] shadow-sm border border-slate-200 flex-1 flex flex-col overflow-hidden relative min-h-[600px]">
        
        {/* 뷰어 상단 다국어 컨트롤 바 */}
        <div className="h-14 bg-slate-50 border-b border-slate-100 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-3">
            <Globe className="text-teal-500" size={18} />
            <span className="text-sm font-black text-slate-700">문서 열람 언어 선택</span>
          </div>
          
          <div className="flex bg-slate-200/60 p-1 rounded-xl">
            <button 
              onClick={() => setDocLang('KO')} 
              className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-2 ${docLang === 'KO' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              🇰🇷 한국어 원문
            </button>
            <button 
              onClick={() => setDocLang('EN')} 
              className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-2 ${docLang === 'EN' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              🇺🇸 영문 (KLRI)
            </button>
            <button 
              onClick={() => setDocLang('VN')} 
              className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-2 ${docLang === 'VN' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              🇻🇳 베트남어 (Auto)
            </button>
          </div>
        </div>
        
        {/* URL 표시줄 */}
        <div className="h-8 bg-slate-100/50 border-b border-slate-100 flex items-center px-6">
          <div className="w-full bg-white border border-slate-200 rounded flex items-center px-3 h-5 text-[10px] font-mono text-slate-400 truncate">
            <ShieldCheck size={12} className="mr-1 text-teal-500 shrink-0" /> {currentUrl}
          </div>
        </div>

        {/* 실제 웹사이트 렌더링 Iframe */}
        <iframe 
          key={`${iframeKey}-${docLang}`} // 언어가 바뀌면 iframe을 새로 렌더링
          src={currentUrl} 
          className="w-full h-full border-0 bg-slate-50"
          title="한국 건축법 다국어 뷰어"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />
      </div>

    </div>
  );
}