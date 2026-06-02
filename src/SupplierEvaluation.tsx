import { useState, useRef } from 'react';
import { 
  Star, Search, CheckCircle, AlertCircle, FileCheck, 
  BookOpen, Upload, Save, Send, Lock, Unlock, FileText, 
  X, Printer, ZoomIn, ZoomOut // 💡 줌 컨트롤 아이콘 추가
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '협력사 평가 및 작업지침서', desc: '협력사 분류, 현지 실사 평가(점수 입력), 기준표 및 지침서 관리',
    tabEval: '협력사 평가 (점수입력)', tabCriteria: '평가 기준표 관리', tabInstr: '작업 지침서 관리',
    adminMode: '관리자 모드', userMode: '일반 사용자', submitApproval: '평가 결과 기안 상신',
    viewPdf: '작업 지침서 PDF 보기', permissionDenied: '관리자 권한이 필요합니다.',
  },
  EN: { 
    title: 'Supplier Evaluation & Instructions', desc: 'Supplier categories, on-site evaluation, criteria and instruction management',
    tabEval: 'Evaluate Supplier', tabCriteria: 'Criteria Management', tabInstr: 'Work Instructions',
    adminMode: 'Admin Mode', userMode: 'Standard User', submitApproval: 'Submit for Approval',
    viewPdf: 'View Instruction PDF', permissionDenied: 'Administrator privileges required.',
  },
  VN: { 
    title: 'Đánh giá NCC & Hướng dẫn CV', desc: 'Phân loại NCC, đánh giá thực tế, quản lý tiêu chuẩn và hướng dẫn',
    tabEval: 'Đánh giá NCC', tabCriteria: 'Quản lý Tiêu chuẩn', tabInstr: 'Hướng dẫn CV',
    adminMode: 'Chế độ Admin', userMode: 'Người dùng chung', submitApproval: 'Gửi phê duyệt',
    viewPdf: 'Xem PDF Hướng dẫn', permissionDenied: 'Yêu cầu quyền quản trị.',
  },
};

interface CriteriaItem { id: string; domain: string; item: string; guide: string; maxScore: number; }
interface InstructionDoc { category: string; fileName: string; }
interface Supplier { id: string; name: string; category: string; status: '대기' | '기안중' | '승인됨'; scores: Record<string, number>; }

export default function SupplierEvaluation({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [activeTab, setActiveTab] = useState<'EVALUATION' | 'CRITERIA' | 'INSTRUCTION'>('EVALUATION');
  
  const [isAdmin, setIsAdmin] = useState(true); 

  const categories = ['알루미늄', 'PolyAmide', '도장', 'Glass', 'BIPV', 'Insulated Back Panel', 'Storage'];
  const [selectedCat, setSelectedCat] = useState('알루미늄');

  const criteriaData: Record<string, CriteriaItem[]> = {
    '알루미늄': [
      { id: 'AL1', domain: '기초 평가 (10점)', item: '3정5S', guide: '3정(정품/정량/정위치), 5S(정리/정돈/청소/청결/습관화)', maxScore: 5 },
      { id: 'AL2', domain: '기초 평가 (10점)', item: '4M', guide: 'Man(인력)/Machine(설비)/Material(소재)/Method(작업표준)', maxScore: 5 },
      { id: 'AL3', domain: '생산 설비 (15점)', item: '압출 라인 사양', guide: '600~2,500톤급 압출기 보유 대수 및 자동 장입 설비 유무', maxScore: 5 },
      { id: 'AL4', domain: '생산 설비 (15점)', item: '냉각/에이징 자동화', guide: '에이징 로 온도 편차 관리(±3℃) 및 PLC 기반 자동 기록', maxScore: 5 },
      { id: 'AL5', domain: '생산 설비 (15점)', item: '공정 모니터링', guide: '압출 속도, 압력, 온도 실시간 모니터링 시스템(MES)', maxScore: 5 },
      { id: 'AL6', domain: '금형 관리 (15점)', item: '금형 보관 및 정비', guide: '항온·항습 보관실 운영 및 전용 금형 정비실 설비 수준', maxScore: 5 },
      { id: 'AL7', domain: '금형 관리 (15점)', item: '표면 질화 처리', guide: '금형 수명 연장을 위한 질화 처리 설비 보유', maxScore: 5 },
      { id: 'AL8', domain: '금형 관리 (15점)', item: '금형 보정', guide: '압출 보정 및 다이 라인 방지 기술', maxScore: 5 },
      { id: 'AL9', domain: '품질 역량 (40점)', item: '성적서/검사', guide: 'MTC 검증 및 합금 성분(Si, Mg) 자체 분석 설비 보유', maxScore: 40 },
    ],
    'Glass': [
      { id: 'GL1', domain: '기초 평가 (10점)', item: '3정5S 및 4M', guide: '현장 기본 관리 및 4M 체계 구축', maxScore: 10 },
      { id: 'GL2', domain: '원자재 관리 (20점)', item: '원판 보관 상태', guide: '소프트 로이(Soft-Low E) 산화 방지용 항온항습 보관실', maxScore: 10 },
      { id: 'GL3', domain: '원자재 관리 (20점)', item: '에지 디리션', guide: '코팅막 완벽 제거 및 산화 방지 상태 확인', maxScore: 10 },
      { id: 'GL4', domain: '가공 및 조립 (40점)', item: '복층 가공 / 아르곤', guide: '가스 주입률 90% 이상 유지 및 측정 설비 보유', maxScore: 20 },
      { id: 'GL5', domain: '가공 및 조립 (40점)', item: '세척수 관리', guide: '수질 전도도 관리 및 이온교환수지 정수 시스템', maxScore: 20 },
      { id: 'GL6', domain: '품질 및 검사 (30점)', item: 'QCVN 인증', guide: '베트남 QCVN 16:2023 규격 충족 성적서', maxScore: 30 },
    ]
  };

  const getCriteria = (cat: string) => criteriaData[cat] || criteriaData['알루미늄'];

  const [instructions] = useState<InstructionDoc[]>([
    { category: '알루미늄', fileName: '알루미늄 프레임 압출 및 가공 작업 지침서 (KR_VN) V1.pdf' },
    { category: 'Glass', fileName: 'Glass_Work_Instruction_KR_VN.pdf' },
    { category: 'BIPV', fileName: 'BIPV_Work_Instruction_KR_VN.pdf' },
    { category: '도장', fileName: 'PVDF_Work_Instruction_KR_VN.pdf' },
    { category: 'Insulated Back Panel', fileName: '단열 백패널 제작 작업 지침서 (KR_VN) V1.pdf' },
    { category: 'PolyAmide', fileName: '폴리아미드 제작 작업 지침서 (KR_VN) V2.pdf' },
  ]);

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { id: 'SUP-001', name: '동국알미늄(베트남)', category: '알루미늄', status: '대기', scores: { AL1: 4, AL2: 4, AL3: 5, AL4: 4, AL5: 3, AL6: 5, AL7: 4, AL8: 4, AL9: 35 } },
    { id: 'SUP-002', name: 'KCC Glass Vina', category: 'Glass', status: '승인됨', scores: { GL1: 9, GL2: 10, GL3: 8, GL4: 18, GL5: 19, GL6: 28 } },
  ]);
  const [selectedSupId, setSelectedSupId] = useState<string>('SUP-001');

  // PDF 뷰어 및 줌(Zoom) 상태 관리
  const [pdfViewerOpen, setPdfViewerOpen] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  const currentCriteria = getCriteria(selectedCat);
  const currentSuppliers = suppliers.filter(s => s.category === selectedCat);
  const selectedSupplier = currentSuppliers.find(s => s.id === selectedSupId) || currentSuppliers[0];
  const currentInstruction = instructions.find(i => i.category === selectedCat);

  const handleScoreChange = (supId: string, criteriaId: string, val: string, max: number) => {
    let num = parseInt(val, 10);
    if (isNaN(num)) num = 0;
    if (num > max) num = max;
    if (num < 0) num = 0;
    setSuppliers(prev => prev.map(s => s.id === supId ? { ...s, scores: { ...s.scores, [criteriaId]: num } } : s));
  };

  const calculateTotal = (scores: Record<string, number>) => Object.values(scores).reduce((a, b) => a + b, 0);

  const getGrade = (total: number) => {
    if (total >= 90) return { grade: 'S 등급', desc: '전략적 파트너 (우선 협상 대상)', color: 'text-indigo-600 bg-indigo-50' };
    if (total >= 80) return { grade: 'A 등급', desc: '유효 파트너 (일반 프로젝트 수행)', color: 'text-emerald-600 bg-emerald-50' };
    if (total >= 70) return { grade: 'B 등급', desc: '조건부 파트너 (품질 개선 후 재평가)', color: 'text-amber-600 bg-amber-50' };
    return { grade: 'C 등급', desc: '부적합 (탈락)', color: 'text-rose-600 bg-rose-50' };
  };

  const handleSubmitApproval = () => {
    if (!selectedSupplier) return;
    if (selectedSupplier.status !== '대기') {
      alert('이미 기안 중이거나 승인된 평가입니다.');
      return;
    }
    if (window.confirm(`[${selectedSupplier.name}] 업체의 현지 실사 평가 결과를 전자결재로 기안하시겠습니까?`)) {
      setSuppliers(prev => prev.map(s => s.id === selectedSupplier.id ? { ...s, status: '기안중' } : s));
      alert('평가 결과 기안이 성공적으로 상신되었습니다.');
    }
  };

  // PDF 열기 핸들러 (줌 초기화 포함)
  const handleOpenPdf = (fileName: string) => {
    setPdfViewerOpen(fileName);
    setZoomLevel(100);
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* 표준 Header & Admin Toggle */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl"><Star size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsAdmin(!isAdmin)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${isAdmin ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-300 hover:bg-slate-50'}`}>
            {isAdmin ? <Lock size={14}/> : <Unlock size={14}/>} 
            {isAdmin ? t.adminMode : t.userMode}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="print:hidden flex bg-slate-100 p-1 rounded-xl gap-1 shrink-0 w-fit">
        <button onClick={() => setActiveTab('EVALUATION')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'EVALUATION' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Star size={16}/> {t.tabEval}</button>
        <button onClick={() => setActiveTab('CRITERIA')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'CRITERIA' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><FileCheck size={16}/> {t.tabCriteria}</button>
        <button onClick={() => setActiveTab('INSTRUCTION')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'INSTRUCTION' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><BookOpen size={16}/> {t.tabInstr}</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col md:flex-row overflow-hidden min-h-0 print:p-0 print:border-none print:shadow-none">
        
        {/* 공통 좌측 카테고리 메뉴 */}
        <div className="md:w-56 bg-slate-50 border-r border-slate-200 p-4 flex flex-col shrink-0">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 pl-2">협력사 분류</h3>
          <ul className="space-y-1 flex-1 overflow-y-auto custom-scrollbar pr-1">
            {categories.map(cat => (
              <li key={cat} onClick={() => {setSelectedCat(cat); setSelectedSupId('');}} className={`p-3 rounded-xl cursor-pointer text-sm font-bold transition-colors ${selectedCat === cat ? 'bg-rose-100 text-rose-800 border border-rose-200 shadow-sm' : 'hover:bg-white text-slate-600 border border-transparent'}`}>
                {cat}
              </li>
            ))}
          </ul>
        </div>

        {/* 탭 1: 협력사 평가 수행 및 점수 입력 */}
        {activeTab === 'EVALUATION' && (
          <div className="flex-1 flex flex-col min-h-0 relative">
            <div className="p-4 border-b border-slate-100 bg-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-sm font-black text-slate-800 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">평가 대상</span>
                <select value={selectedSupId} onChange={(e) => setSelectedSupId(e.target.value)} className="border border-slate-300 rounded-lg p-1.5 text-sm font-bold text-rose-700 outline-none w-64 shadow-sm">
                  <option value="" disabled>협력사를 선택하세요</option>
                  {currentSuppliers.map(s => <option key={s.id} value={s.id}>[{s.status}] {s.name}</option>)}
                </select>
              </div>
              {currentInstruction && (
                <button onClick={() => handleOpenPdf(currentInstruction.fileName)} className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-4 py-2 rounded-lg hover:bg-indigo-100 flex items-center gap-2 transition-colors">
                  <FileText size={14}/> {t.viewPdf}
                </button>
              )}
            </div>

            {selectedSupplier ? (
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-slate-50/50">
                <div className="flex justify-between items-end mb-4">
                  <h2 className="text-xl font-black text-slate-800">{selectedSupplier.name} <span className="text-sm text-slate-500 font-bold ml-2">현지 실사 평가표</span></h2>
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-500 mb-1">결재 상태</p>
                    <span className={`px-3 py-1 rounded-md text-xs font-black text-white ${selectedSupplier.status === '대기' ? 'bg-slate-400' : selectedSupplier.status === '기안중' ? 'bg-amber-500' : 'bg-emerald-500'}`}>
                      {selectedSupplier.status}
                    </span>
                  </div>
                </div>

                <table className="w-full text-left text-sm border-collapse border border-slate-300 bg-white mb-6">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="p-3 border border-slate-300 w-32">평가 영역</th>
                      <th className="p-3 border border-slate-300 w-48">세부 평가 항목</th>
                      <th className="p-3 border border-slate-300">평가 기준 및 가이드</th>
                      <th className="p-3 border border-slate-300 w-24 text-center text-blue-700">배점</th>
                      <th className="p-3 border border-slate-300 w-32 text-center text-rose-700">점수 입력</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentCriteria.map((c, i) => {
                      const isSameDomain = i > 0 && currentCriteria[i-1].domain === c.domain;
                      const domainCount = currentCriteria.filter(x => x.domain === c.domain).length;
                      return (
                        <tr key={c.id} className="hover:bg-slate-50">
                          {!isSameDomain && <td rowSpan={domainCount} className="p-3 border border-slate-300 font-black text-slate-700 text-center bg-slate-50">{c.domain}</td>}
                          <td className="p-3 border border-slate-300 font-bold text-slate-800">{c.item}</td>
                          <td className="p-3 border border-slate-300 text-slate-600 text-xs">{c.guide}</td>
                          <td className="p-3 border border-slate-300 text-center font-bold text-slate-500">{c.maxScore}</td>
                          <td className="p-3 border border-slate-300 text-center">
                            <input 
                              type="number" min="0" max={c.maxScore} disabled={selectedSupplier.status !== '대기'}
                              value={selectedSupplier.scores[c.id] || ''} onChange={(e) => handleScoreChange(selectedSupplier.id, c.id, e.target.value, c.maxScore)}
                              className="w-16 text-center border border-slate-300 rounded p-1.5 outline-none focus:border-rose-500 font-black text-rose-700 disabled:bg-slate-100 disabled:text-slate-400" 
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-slate-100">
                    <tr>
                      <td colSpan={3} className="p-4 border border-slate-300 text-center font-black text-slate-800 text-base">종 합 결 과</td>
                      <td className="p-4 border border-slate-300 text-center font-black text-slate-500">100</td>
                      <td className="p-4 border border-slate-300 text-center font-black text-rose-600 text-xl bg-rose-50">{calculateTotal(selectedSupplier.scores)}</td>
                    </tr>
                  </tfoot>
                </table>

                <div className="bg-white border border-slate-300 p-6 rounded-xl flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-xs font-bold text-slate-500 mb-1">파트너 등급 판정</p>
                      <span className={`px-4 py-2 rounded-lg font-black text-lg ${getGrade(calculateTotal(selectedSupplier.scores)).color}`}>{getGrade(calculateTotal(selectedSupplier.scores)).grade}</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 mb-1">조치 방향</p>
                      <p className="font-bold text-slate-700">{getGrade(calculateTotal(selectedSupplier.scores)).desc}</p>
                    </div>
                  </div>
                  {selectedSupplier.status === '대기' ? (
                    <button onClick={handleSubmitApproval} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-xl font-black transition-colors shadow-md">
                      <Send size={18}/> {t.submitApproval}
                    </button>
                  ) : (
                    <div className="text-sm font-bold text-slate-500 bg-slate-100 px-4 py-2 rounded-lg flex items-center gap-2"><Lock size={16}/> 기안이 상신되어 수정 불가</div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                <Search size={48} className="mb-4 opacity-20"/>
                <p className="font-bold">상단에서 평가할 협력사를 선택해주세요.</p>
              </div>
            )}
          </div>
        )}

        {/* 탭 2: 평가 기준 관리 (관리자 권한) */}
        {activeTab === 'CRITERIA' && (
          <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
            {!isAdmin ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Lock size={64} className="mb-4 text-slate-300"/>
                <p className="text-xl font-black text-slate-500 mb-2">{t.permissionDenied}</p>
                <p className="text-sm">평가 기준표 수정은 관리자만 접근할 수 있습니다.</p>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-2xl font-black text-slate-800">[{selectedCat}] 평가 기준표 설정</h2>
                    <p className="text-sm font-bold text-slate-500 mt-1">엑셀 원본 데이터를 기반으로 시스템 항목을 관리합니다.</p>
                  </div>
                  <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-emerald-700 shadow-sm">
                    <Save size={16}/> 변경사항 저장
                  </button>
                </div>
                
                <table className="w-full text-left text-sm border-collapse border border-slate-300">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="p-3 border border-slate-300 w-32">평가 영역</th>
                      <th className="p-3 border border-slate-300 w-48">세부 항목</th>
                      <th className="p-3 border border-slate-300">평가 가이드라인</th>
                      <th className="p-3 border border-slate-300 w-24 text-center">배점</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {currentCriteria.map((c, i) => (
                      <tr key={c.id}>
                        <td className="p-2 border border-slate-300"><input type="text" defaultValue={c.domain} className="w-full p-1 border border-slate-200 rounded text-xs" /></td>
                        <td className="p-2 border border-slate-300"><input type="text" defaultValue={c.item} className="w-full p-1 border border-slate-200 rounded text-xs font-bold" /></td>
                        <td className="p-2 border border-slate-300"><input type="text" defaultValue={c.guide} className="w-full p-1 border border-slate-200 rounded text-xs" /></td>
                        <td className="p-2 border border-slate-300 text-center"><input type="number" defaultValue={c.maxScore} className="w-16 p-1 border border-slate-200 rounded text-xs text-center font-bold" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button className="mt-4 text-sm font-bold text-slate-500 bg-slate-100 border border-slate-200 px-4 py-2 rounded-lg w-full hover:bg-slate-200 transition-colors">
                  + 신규 항목 행 추가
                </button>
              </div>
            )}
          </div>
        )}

        {/* 탭 3: 작업 지침서 관리 (관리자 업로드 / 사용자 조회) */}
        {activeTab === 'INSTRUCTION' && (
          <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-between items-center mb-6 border-b-2 border-slate-800 pb-4">
                <h2 className="text-2xl font-black text-slate-800">[{selectedCat}] 작업 지침서 관리</h2>
                {isAdmin && (
                  <button className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg font-bold hover:bg-slate-900 shadow-sm">
                    <Upload size={16}/> 신규 파일 업로드
                  </button>
                )}
              </div>

              {currentInstruction ? (
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-4 bg-red-50 text-red-600 rounded-xl"><FileText size={32}/></div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 mb-1">등록된 표준 지침서</p>
                      <p className="font-black text-slate-800 text-lg">{currentInstruction.fileName}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleOpenPdf(currentInstruction.fileName)} className="px-4 py-2 bg-indigo-50 text-indigo-700 font-bold border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors">
                      {t.viewPdf}
                    </button>
                    {isAdmin && (
                      <button className="px-4 py-2 bg-slate-100 text-slate-600 font-bold border border-slate-200 rounded-lg hover:bg-slate-200 transition-colors">
                        수정
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-10 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center text-slate-400 bg-slate-50">
                  <BookOpen size={48} className="mb-4 opacity-30"/>
                  <p className="font-bold text-lg text-slate-500 mb-2">등록된 작업 지침서가 없습니다.</p>
                  {isAdmin ? <p className="text-sm">우측 상단의 업로드 버튼을 통해 Word/PDF 파일을 등록해주세요.</p> : <p className="text-sm">관리자에게 지침서 업로드를 요청하세요.</p>}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 💡 향상된 PDF 뷰어 모달 (줌 조절 기능 추가) */}
      {pdfViewerOpen && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 sm:p-8 animate-in fade-in">
          <div className="bg-slate-300 w-full max-w-6xl h-full rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            
            {/* PDF 헤더 및 컨트롤 바 */}
            <div className="bg-slate-800 px-4 py-3 flex justify-between items-center text-white shrink-0">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <FileText size={20} className="shrink-0 text-indigo-400"/>
                <h3 className="font-bold truncate text-sm">{pdfViewerOpen}</h3>
              </div>
              
              {/* 확대/축소 줌 컨트롤 */}
              <div className="flex items-center gap-1 bg-slate-900/50 rounded-lg p-1 mx-4 shrink-0 border border-slate-700 shadow-inner">
                <button 
                  onClick={() => setZoomLevel(prev => Math.max(50, prev - 10))} 
                  className="p-1.5 hover:bg-slate-700 rounded transition-colors text-slate-300 hover:text-white"
                  title="축소"
                >
                  <ZoomOut size={16}/>
                </button>
                <div className="w-12 text-center text-xs font-mono font-bold tracking-tighter">
                  {zoomLevel}%
                </div>
                <button 
                  onClick={() => setZoomLevel(prev => Math.min(200, prev + 10))} 
                  className="p-1.5 hover:bg-slate-700 rounded transition-colors text-slate-300 hover:text-white"
                  title="확대"
                >
                  <ZoomIn size={16}/>
                </button>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button onClick={() => window.print()} className="hover:text-indigo-300 transition-colors p-1.5" title="인쇄">
                  <Printer size={20}/>
                </button>
                <div className="w-px h-5 bg-slate-600 mx-1"></div>
                <button onClick={() => setPdfViewerOpen(null)} className="hover:bg-rose-500/20 text-rose-400 transition-colors p-1.5 rounded-lg" title="닫기">
                  <X size={20}/>
                </button>
              </div>
            </div>
            
            {/* 가상 PDF 문서 렌더링 영역 */}
            <div className="flex-1 overflow-auto custom-scrollbar p-8 flex justify-center items-start">
              {/* 스케일링이 적용되는 문서 컨테이너 */}
              <div 
                className="bg-white shadow-lg flex flex-col origin-top transition-transform duration-200 ease-out"
                style={{ 
                  width: '21cm', 
                  minHeight: '29.7cm', 
                  transform: `scale(${zoomLevel / 100})`,
                  // 스케일 적용 시 스크롤 영역 확보를 위한 마진 처리
                  marginBottom: zoomLevel > 100 ? `${29.7 * (zoomLevel / 100 - 1)}cm` : '0',
                  marginRight: zoomLevel > 100 ? `${21 * (zoomLevel / 100 - 1)}cm` : '0',
                  transformOrigin: 'top center'
                }}
              >
                <div className="p-12 h-full flex flex-col">
                  <div className="border-b-4 border-slate-900 pb-4 mb-8 text-center">
                    <h1 className="text-3xl font-black tracking-widest">{selectedCat} 표준 작업 지침서</h1>
                    <p className="mt-2 text-slate-500 font-bold">Standard Work Instruction - {selectedCat}</p>
                  </div>
                  <div className="flex-1 space-y-6 text-sm text-slate-700 leading-relaxed">
                    <div className="p-5 bg-slate-50 border border-slate-200 rounded-lg">
                      <h3 className="font-black text-slate-900 text-lg mb-3">1. 목적 (Purpose)</h3>
                      <p>본 문서는 엑셀/워드로 첨부된 지침서({pdfViewerOpen})의 내용을 디지털화하여 보여주는 뷰어입니다. 상단의 돋보기 버튼(+/-)을 통해 실제 PDF 문서처럼 화면을 확대하거나 축소하여 가독성을 조절할 수 있습니다.</p>
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 text-lg mb-3 border-l-4 border-indigo-600 pl-3">2. 주요 규정 (Regulations)</h3>
                      <ul className="list-disc pl-6 space-y-2 font-medium">
                        <li>모든 작업자는 본 지침서의 표준 절차를 엄수해야 합니다.</li>
                        <li>위반 사항 발생 시 QA 품질 검사 센터(NCR)로 보고됩니다.</li>
                        <li>해당 공정의 관리 기준을 반드시 숙지한 후 생산 라인에 투입되어야 합니다.</li>
                        <li>이 문서는 관리자({isAdmin ? 'Admin' : '현재 읽기전용'}) 권한에 의해 시스템에 배포되었습니다.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-auto pt-8 border-t border-slate-300 text-center text-xs text-slate-400 font-bold">
                    IUES ERP - Controlled Document
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}