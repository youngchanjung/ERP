import { useState } from 'react';
import { 
  Star, Plus, Search, FileText, Printer, CheckCircle, AlertCircle, FileCheck, BookOpen
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { title: '협력사 평가 및 작업지침서', desc: '협력사 분류, 품질/단가/납기 평가 관리 및 카테고리별 작업 지침서 배포' },
  EN: { title: 'Vendor Evaluation & Work Instructions', desc: 'Manage vendor categories, evaluations, and standard work instructions' },
  VN: { title: 'Đánh giá nhà cung cấp & Hướng dẫn CV', desc: 'Quản lý danh mục nhà cung cấp, đánh giá và hướng dẫn công việc' },
};

export default function VendorEvaluation({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [activeTab, setActiveTab] = useState<'EVALUATION' | 'CRITERIA' | 'INSTRUCTION'>('EVALUATION');

  // 1. 협력사 분류 카테고리
  const [categories, setCategories] = useState(['알루미늄', '도장', 'BIPV', 'Glass', 'Insulated Back Panel', 'Polyamide', 'Etc.']);
  const [newCat, setNewCat] = useState('');
  const [selectedCat, setSelectedCat] = useState('알루미늄');

  // 2. 협력사 데이터 (시뮬레이션)
  const [vendors] = useState([
    { id: 'V-001', name: '동국알미늄', category: '알루미늄', quality: 92, delivery: 88, price: 85, management: 90 },
    { id: 'V-002', name: 'KCC글라스', category: 'Glass', quality: 98, delivery: 95, price: 80, management: 95 },
    { id: 'V-003', name: '제비스코', category: '도장', quality: 85, delivery: 80, price: 90, management: 85 },
  ]);

  // 3. 평가 기준표 결재 상태
  const [criteriaStatus, setCriteriaStatus] = useState<'DRAFT' | 'PENDING' | 'APPROVED'>('APPROVED');

  const handleAddCategory = () => {
    if (newCat.trim() && !categories.includes(newCat)) {
      setCategories([...categories, newCat]);
      setNewCat('');
    }
  };

  const handlePrintInstruction = () => {
    window.print();
  };

  const currentVendors = vendors.filter(v => v.category === selectedCat);

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* 💡 표준 Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl"><Star size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="print:hidden flex bg-slate-100 p-1 rounded-xl gap-1 shrink-0 w-fit">
        <button onClick={() => setActiveTab('EVALUATION')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'EVALUATION' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Star size={16}/> 협력사 평가 점수</button>
        <button onClick={() => setActiveTab('CRITERIA')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'CRITERIA' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><FileCheck size={16}/> 평가 기준 관리 (전자결재)</button>
        <button onClick={() => setActiveTab('INSTRUCTION')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'INSTRUCTION' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><BookOpen size={16}/> 작업 지침서 (Work Instruction)</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-y-auto custom-scrollbar print:p-0 print:border-none print:shadow-none">
        
        {/* 💡 탭 1: 협력사 평가 점수 관리 */}
        {activeTab === 'EVALUATION' && (
          <div className="p-6 flex flex-col md:flex-row gap-6 h-full print:hidden">
            {/* 카테고리 관리 (좌측) */}
            <div className="md:w-1/4 border-r border-slate-100 pr-6 flex flex-col gap-4">
              <h3 className="font-black text-slate-800 border-b-2 border-slate-800 pb-2">거래 항목 (카테고리)</h3>
              <div className="flex gap-2 mb-2">
                <input type="text" value={newCat} onChange={e=>setNewCat(e.target.value)} placeholder="신규 분류 입력" className="flex-1 border border-slate-300 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-rose-500" />
                <button onClick={handleAddCategory} className="bg-slate-800 text-white p-1.5 rounded-lg hover:bg-slate-700"><Plus size={16}/></button>
              </div>
              <ul className="space-y-1">
                {categories.map(cat => (
                  <li key={cat} onClick={() => setSelectedCat(cat)} className={`p-3 rounded-xl cursor-pointer text-sm font-bold transition-colors ${selectedCat === cat ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'hover:bg-slate-50 text-slate-600 border border-transparent'}`}>
                    {cat}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* 해당 카테고리 협력사 평가 (우측) */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
                <h3 className="font-black text-lg text-slate-800">[{selectedCat}] 분류 협력사 목록</h3>
                <div className="relative">
                  <input type="text" placeholder="협력사 검색..." className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none" />
                  <Search size={14} className="absolute left-3 top-2.5 text-slate-400"/>
                </div>
              </div>

              <table className="w-full text-center text-sm border-collapse">
                <thead className="bg-slate-100 border-b border-slate-300">
                  <tr>
                    <th className="p-3">협력사명</th><th className="p-3 text-emerald-700">품질 (40)</th><th className="p-3 text-blue-700">납기 (30)</th><th className="p-3 text-amber-700">단가 (20)</th><th className="p-3 text-purple-700">경영 (10)</th><th className="p-3 bg-slate-200">총점 (100)</th><th className="p-3">등급</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentVendors.map(v => {
                    const total = (v.quality*0.4) + (v.delivery*0.3) + (v.price*0.2) + (v.management*0.1);
                    const grade = total >= 90 ? 'A (우수)' : total >= 80 ? 'B (양호)' : 'C (주의)';
                    return (
                      <tr key={v.id} className="hover:bg-slate-50">
                        <td className="p-3 font-black text-left">{v.name}</td>
                        <td className="p-3"><input type="number" defaultValue={v.quality} className="w-16 text-center border border-slate-200 rounded p-1 outline-none focus:border-rose-500" /></td>
                        <td className="p-3"><input type="number" defaultValue={v.delivery} className="w-16 text-center border border-slate-200 rounded p-1 outline-none focus:border-rose-500" /></td>
                        <td className="p-3"><input type="number" defaultValue={v.price} className="w-16 text-center border border-slate-200 rounded p-1 outline-none focus:border-rose-500" /></td>
                        <td className="p-3"><input type="number" defaultValue={v.management} className="w-16 text-center border border-slate-200 rounded p-1 outline-none focus:border-rose-500" /></td>
                        <td className="p-3 font-black text-rose-600 bg-slate-50">{total.toFixed(1)}</td>
                        <td className={`p-3 font-bold ${grade.includes('A') ? 'text-blue-600' : grade.includes('C') ? 'text-red-600' : 'text-slate-600'}`}>{grade}</td>
                      </tr>
                    )
                  })}
                  {currentVendors.length === 0 && <tr><td colSpan={7} className="p-10 text-slate-400 font-bold">등록된 협력사가 없습니다.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 💡 탭 2: 평가 기준표 결재 관리 */}
        {activeTab === 'CRITERIA' && (
          <div className="p-8 max-w-4xl mx-auto print:hidden">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-slate-800">IUES 협력사 정기 평가 기준표 (ISO 9001)</h2>
              <div className="flex items-center gap-3">
                {criteriaStatus === 'APPROVED' && <span className="px-3 py-1.5 bg-emerald-100 text-emerald-700 font-black rounded-lg flex items-center gap-1"><CheckCircle size={16}/> 최종 결재 승인됨</span>}
                {criteriaStatus === 'PENDING' && <span className="px-3 py-1.5 bg-amber-100 text-amber-700 font-black rounded-lg flex items-center gap-1"><AlertCircle size={16}/> 결재 진행중</span>}
                {criteriaStatus === 'DRAFT' && <button onClick={() => setCriteriaStatus('PENDING')} className="px-4 py-2 bg-slate-800 text-white font-bold rounded-lg hover:bg-slate-700 transition-colors">결재 상신</button>}
                {criteriaStatus === 'APPROVED' && <button onClick={() => setCriteriaStatus('DRAFT')} className="px-4 py-2 bg-rose-50 text-rose-600 font-bold rounded-lg border border-rose-200">기준 수정 (재기안)</button>}
              </div>
            </div>

            <div className={`border-2 p-1 ${criteriaStatus === 'APPROVED' ? 'border-slate-800' : 'border-rose-400'}`}>
              <table className="w-full text-center text-sm border-collapse border border-slate-400">
                <thead className="bg-slate-100">
                  <tr><th className="border border-slate-400 p-3">평가 항목</th><th className="border border-slate-400 p-3">가중치</th><th className="border border-slate-400 p-3">세부 평가 기준 (배점)</th></tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td rowSpan={3} className="border border-slate-400 font-black text-emerald-800">품질 (Quality)</td>
                    <td rowSpan={3} className="border border-slate-400 font-black text-lg">40%</td>
                    <td className="border border-slate-400 p-2 text-left px-4">1. 수입검사 불량률 (0.1% 미만: 20점 / 0.5% 미만: 15점)</td>
                  </tr>
                  <tr><td className="border border-slate-400 p-2 text-left px-4">2. ISO 등 품질인증 보유 여부 (보유: 10점)</td></tr>
                  <tr><td className="border border-slate-400 p-2 text-left px-4">3. 시정조치(CAR) 회신 준수율 (10점)</td></tr>
                  
                  <tr>
                    <td rowSpan={2} className="border border-slate-400 font-black text-blue-800">납기 (Delivery)</td>
                    <td rowSpan={2} className="border border-slate-400 font-black text-lg">30%</td>
                    <td className="border border-slate-400 p-2 text-left px-4">1. 지정 납기일 준수율 (100%: 20점 / 95% 이상: 15점)</td>
                  </tr>
                  <tr><td className="border border-slate-400 p-2 text-left px-4">2. 긴급 발주 대응 능력 및 리드타임 (10점)</td></tr>

                  <tr>
                    <td className="border border-slate-400 font-black text-amber-800">단가 (Price)</td>
                    <td className="border border-slate-400 font-black text-lg">20%</td>
                    <td className="border border-slate-400 p-2 text-left px-4">1. 동종 업계 대비 가격 경쟁력 및 단가 인하 협조 (20점)</td>
                  </tr>

                  <tr>
                    <td className="border border-slate-400 font-black text-purple-800">경영 (Management)</td>
                    <td className="border border-slate-400 font-black text-lg">10%</td>
                    <td className="border border-slate-400 p-2 text-left px-4">1. 재무 건전성 및 친환경/안전(ESG) 경영 지표 (10점)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {criteriaStatus !== 'APPROVED' && <p className="text-rose-500 font-bold text-sm mt-3 text-center">※ 현재 평가 기준은 초안 또는 결재 대기 중이므로 실제 점수 계산에 반영되지 않습니다.</p>}
          </div>
        )}

        {/* 💡 탭 3: 작업 지침서 (인쇄 최적화) */}
        {activeTab === 'INSTRUCTION' && (
          <div className="h-full flex flex-col print:block">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center print:hidden">
              <div className="flex items-center gap-4">
                <span className="font-black text-slate-700">지침서 대상:</span>
                <select value={selectedCat} onChange={e=>setSelectedCat(e.target.value)} className="border border-slate-300 rounded-lg p-1.5 font-bold outline-none">
                  {categories.map(c => <option key={c} value={c}>{c} 공정 작업지침서</option>)}
                </select>
              </div>
              <button onClick={handlePrintInstruction} className="flex items-center gap-2 bg-[#1d4f82] text-white px-4 py-2 rounded-lg font-bold hover:bg-[#153a61] transition-colors">
                <Printer size={16}/> 작업지침서 PDF 출력
              </button>
            </div>

            {/* 인쇄되는 실제 문서 영역 */}
            <div className="flex-1 overflow-y-auto p-8 bg-slate-200 print:bg-white print:p-0">
              <div className="max-w-[21cm] mx-auto bg-white border border-slate-300 p-10 min-h-[29.7cm] shadow-md print:shadow-none print:border-none print:m-0 print:p-0">
                <div className="border-4 border-slate-900 p-2 h-full">
                  
                  {/* 문서 헤더 */}
                  <table className="w-full border-collapse border-2 border-slate-900 mb-6 text-center text-sm">
                    <tbody>
                      <tr>
                        <td rowSpan={2} className="border border-slate-900 w-1/2 font-black text-2xl tracking-widest bg-slate-100">표 준 작 업 지 침 서<br/><span className="text-base font-bold text-slate-600">(Work Instruction)</span></td>
                        <td className="border border-slate-900 font-bold bg-slate-100 w-16">작성</td>
                        <td className="border border-slate-900 font-bold bg-slate-100 w-16">검토</td>
                        <td className="border border-slate-900 font-bold bg-slate-100 w-16">승인</td>
                      </tr>
                      <tr className="h-16">
                        <td className="border border-slate-900"></td><td className="border border-slate-900"></td><td className="border border-slate-900"></td>
                      </tr>
                    </tbody>
                  </table>

                  <table className="w-full border-collapse border border-slate-900 mb-8 text-sm">
                    <tbody>
                      <tr>
                        <th className="border border-slate-900 bg-slate-100 p-2 w-32">공 정 명</th>
                        <td className="border border-slate-900 p-2 font-black text-blue-800">{selectedCat} 가공/조립 공정</td>
                        <th className="border border-slate-900 bg-slate-100 p-2 w-32">문서번호</th>
                        <td className="border border-slate-900 p-2 font-mono">WI-2026-{selectedCat === '알루미늄' ? 'AL-01' : 'XX-01'}</td>
                      </tr>
                      <tr>
                        <th className="border border-slate-900 bg-slate-100 p-2">개정번호</th>
                        <td className="border border-slate-900 p-2">Rev. 12</td>
                        <th className="border border-slate-900 bg-slate-100 p-2">제정일자</th>
                        <td className="border border-slate-900 p-2">2026. 05. 21.</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* 문서 본문 */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-black text-lg text-slate-800 border-l-4 border-slate-800 pl-2 mb-2">1. 목적 및 적용 범위</h3>
                      <p className="text-sm text-slate-700 leading-relaxed border border-slate-300 p-3 rounded">
                        본 지침서는 (주)IUES 글로벌의 <strong>{selectedCat}</strong> 공정에 대한 표준 작업 절차를 규정하여, 작업자의 안전을 도모하고 균일한 품질의 제품을 생산하는 데 그 목적이 있다. 해당 공정의 모든 협력사 및 내부 작업자는 본 지침서를 엄격히 준수하여야 한다.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-black text-lg text-slate-800 border-l-4 border-slate-800 pl-2 mb-2">2. 안전 및 주의사항 (필독)</h3>
                      <div className="text-sm text-rose-700 font-bold leading-relaxed border border-rose-300 bg-rose-50 p-3 rounded space-y-1">
                        <p>1. 모든 작업자는 작업 전 반드시 안전 보호구(안전모, 보안경, 절연장갑 등)를 착용할 것.</p>
                        <p>2. 설비 가동 전 비상 정지(EMS) 스위치 위치를 확인하고 동작 여부를 점검할 것.</p>
                        <p>3. 이상 발생 시 즉시 작업을 중지하고 안돈(Andon) 알람을 발생시킨 후 관리자에게 보고할 것.</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-black text-lg text-slate-800 border-l-4 border-slate-800 pl-2 mb-2">3. 세부 작업 순서</h3>
                      <table className="w-full text-center text-sm border-collapse border border-slate-400">
                        <thead className="bg-slate-100">
                          <tr><th className="border border-slate-400 p-2 w-16">순서</th><th className="border border-slate-400 p-2">작업 내용 (Process)</th><th className="border border-slate-400 p-2 w-48">관리 포인트 (CTQ)</th></tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-slate-400 p-3 font-bold">1</td>
                            <td className="border border-slate-400 p-3 text-left">원자재 수령 및 외관 검사 (스크래치, 변형 확인)</td>
                            <td className="border border-slate-400 p-3 text-sm text-blue-700 font-bold">육안 검사 (전수)</td>
                          </tr>
                          <tr>
                            <td className="border border-slate-400 p-3 font-bold">2</td>
                            <td className="border border-slate-400 p-3 text-left">도면 치수에 맞게 설비 지그(Jig) 세팅 및 가공 진행</td>
                            <td className="border border-slate-400 p-3 text-sm text-blue-700 font-bold">공차 ±0.5mm 이내</td>
                          </tr>
                          <tr>
                            <td className="border border-slate-400 p-3 font-bold">3</td>
                            <td className="border border-slate-400 p-3 text-left">1차 가공 완료 후 중간 검사 (LQC) 측정</td>
                            <td className="border border-slate-400 p-3 text-sm text-blue-700 font-bold">버니어 캘리퍼스 측정</td>
                          </tr>
                          <tr>
                            <td className="border border-slate-400 p-3 font-bold">4</td>
                            <td className="border border-slate-400 p-3 text-left">이물질 제거 및 지정된 파렛트에 적재 후 후공정 인계</td>
                            <td className="border border-slate-400 p-3 text-sm text-blue-700 font-bold">제품 간 충돌 방지 패드</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="mt-12 text-center text-xs font-bold text-slate-400">
                    IUES ERP System - Quality Management Module (Controlled Document)
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}