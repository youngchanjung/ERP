import { useState } from 'react';
import { 
  ClipboardCheck, Search, Plus, List as ListIcon, Save, 
  Ruler, ShieldAlert, Activity, CheckCircle, RotateCcw, 
  Settings2, Target, Sliders
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '검증 규격 설정 (Validation Specs)', desc: '원자재 및 공정별 품질 검사(QC) 기준과 허용 오차를 설정합니다.',
    tabList: '검증 규격 목록', tabCreate: '신규 규격 등록',
    searchPlaceholder: '품목명 또는 측정 항목 검색...',
    secBasic: '규격 기본 정보', secDetails: '검증 기준 및 허용 오차',
    lblCategory: '공정/분류 *', lblItemName: '적용 품목명 *', lblParameter: '측정 항목 (Parameter) *',
    lblTarget: '목표값 (Target)', lblTolMinus: '하한 오차 (Min)', lblTolPlus: '상한 오차 (Max)', lblUnit: '단위 (Unit)',
    lblMethod: '측정/검사 방법 *', lblStatus: '상태',
    catRaw: '원자재 (IQC)', catProcess: '가공/조립 (IPQC)', catFinal: '완제품 (OQC)',
    colId: '규격 ID', colCategory: '분류', colItem: '품목 및 측정 항목', colStandard: '검증 기준 (허용범위)', colMethod: '측정 방법', colStatus: '상태',
    btnReset: '입력 초기화', btnSubmit: '규격 저장',
    statusActive: '사용중', statusInactive: '미사용',
    alertReq: '필수 항목(*)을 모두 입력해주세요.', alertSuccess: '새로운 품질 검증 규격이 성공적으로 등록되었습니다.'
  },
  EN: { 
    title: 'Validation Specs', desc: 'Set quality control (QC) standards and tolerances for materials and processes.',
    tabList: 'Spec List', tabCreate: 'Register New Spec',
    searchPlaceholder: 'Search item or parameter...',
    secBasic: 'Basic Information', secDetails: 'Standards & Tolerances',
    lblCategory: 'Category *', lblItemName: 'Item Name *', lblParameter: 'Parameter *',
    lblTarget: 'Target Value', lblTolMinus: 'Lower Limit (Min)', lblTolPlus: 'Upper Limit (Max)', lblUnit: 'Unit',
    lblMethod: 'Inspection Method *', lblStatus: 'Status',
    catRaw: 'Raw Material (IQC)', catProcess: 'Processing (IPQC)', catFinal: 'Finished Goods (OQC)',
    colId: 'Spec ID', colCategory: 'Category', colItem: 'Item & Parameter', colStandard: 'Standard (Tolerance)', colMethod: 'Method', colStatus: 'Status',
    btnReset: 'Reset', btnSubmit: 'Save Spec',
    statusActive: 'Active', statusInactive: 'Inactive',
    alertReq: 'Please fill in all required fields (*).', alertSuccess: 'New validation spec has been successfully registered.'
  },
  VN: { 
    title: 'Cài đặt Tiêu chuẩn Kiểm tra (Validation Specs)', desc: 'Thiết lập tiêu chuẩn QC và dung sai cho nguyên vật liệu và quy trình.',
    tabList: 'Danh sách Tiêu chuẩn', tabCreate: 'Đăng ký Tiêu chuẩn Mới',
    searchPlaceholder: 'Tìm kiếm sản phẩm hoặc thông số...',
    secBasic: 'Thông tin Cơ bản', secDetails: 'Tiêu chuẩn & Dung sai',
    lblCategory: 'Danh mục *', lblItemName: 'Tên Sản phẩm *', lblParameter: 'Thông số đo (Parameter) *',
    lblTarget: 'Giá trị Mục tiêu', lblTolMinus: 'Dung sai dưới (Min)', lblTolPlus: 'Dung sai trên (Max)', lblUnit: 'Đơn vị',
    lblMethod: 'Phương pháp Kiểm tra *', lblStatus: 'Trạng thái',
    catRaw: 'Nguyên liệu (IQC)', catProcess: 'Gia công/Lắp ráp (IPQC)', catFinal: 'Thành phẩm (OQC)',
    colId: 'Mã TC', colCategory: 'Danh mục', colItem: 'Sản phẩm & Thông số', colStandard: 'Tiêu chuẩn (Dung sai)', colMethod: 'Phương pháp', colStatus: 'Trạng thái',
    btnReset: 'Làm mới', btnSubmit: 'Lưu Tiêu chuẩn',
    statusActive: 'Đang sử dụng', statusInactive: 'Ngừng sử dụng',
    alertReq: 'Vui lòng nhập tất cả các trường bắt buộc (*).', alertSuccess: 'Tiêu chuẩn kiểm tra mới đã được đăng ký thành công.'
  }
};

interface SpecData {
  id: string;
  category: 'IQC' | 'IPQC' | 'OQC';
  itemName: string;
  parameter: string;
  target: number;
  tolMinus: number;
  tolPlus: number;
  unit: string;
  method: string;
  isActive: boolean;
}

export default function ValidationSpecs({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [activeTab, setActiveTab] = useState<'LIST' | 'CREATE'>('LIST');
  const [searchTerm, setSearchTerm] = useState('');

  // 💡 모의 규격 데이터 (실제 스마트 팩토리 규격 예시)
  const [specs, setSpecs] = useState<SpecData[]>([
    { id: 'SPEC-AL-001', category: 'IQC', itemName: '알루미늄 6063-T5 압출재', parameter: '도막 두께 (Coating Thickness)', target: 25, tolMinus: 0, tolPlus: 5, unit: 'μm', method: '도막두께 측정기 (Coating Thickness Gauge)', isActive: true },
    { id: 'SPEC-AL-002', category: 'IQC', itemName: '알루미늄 6063-T5 압출재', parameter: '광택도 (Gloss Level)', target: 30, tolMinus: 5, tolPlus: 5, unit: 'GU', method: '광택계 (Gloss Meter)', isActive: true },
    { id: 'SPEC-RW-001', category: 'IQC', itemName: '미네랄울 (Mineral Wool) 단열재', parameter: '밀도 (Density)', target: 100, tolMinus: 0, tolPlus: 10, unit: 'kg/m³', method: '밀도 측정 및 성적서 확인', isActive: true },
    { id: 'SPEC-PR-001', category: 'IPQC', itemName: '커튼월 프레임 (Mullion/Transom)', parameter: '절단 길이 (Cutting Length)', target: 0, tolMinus: 1.0, tolPlus: 1.0, unit: 'mm', method: '정밀 줄자 / 버니어 캘리퍼스', isActive: true },
    { id: 'SPEC-FG-001', category: 'OQC', itemName: 'IUES 스마트 외벽 유닛', parameter: '수밀/기밀성 (Water/Air Tightness)', target: 0, tolMinus: 0, tolPlus: 0, unit: 'Pass/Fail', method: '자체 챔버 수밀 테스트 (Chamber Test)', isActive: true },
  ]);

  const [formData, setFormData] = useState({
    category: 'IQC' as 'IQC'|'IPQC'|'OQC', itemName: '', parameter: '', target: '', tolMinus: '', tolPlus: '', unit: '', method: '', isActive: true
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setFormData({ category: 'IQC', itemName: '', parameter: '', target: '', tolMinus: '', tolPlus: '', unit: '', method: '', isActive: true });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.itemName || !formData.parameter || !formData.method) {
      alert(t.alertReq);
      return;
    }

    const newSpec: SpecData = {
      id: `SPEC-NEW-${String(specs.length + 1).padStart(3, '0')}`,
      category: formData.category,
      itemName: formData.itemName,
      parameter: formData.parameter,
      target: Number(formData.target) || 0,
      tolMinus: Number(formData.tolMinus) || 0,
      tolPlus: Number(formData.tolPlus) || 0,
      unit: formData.unit,
      method: formData.method,
      isActive: formData.isActive
    };

    setSpecs([newSpec, ...specs]);
    alert(t.alertSuccess);
    handleReset();
    setActiveTab('LIST');
  };

  const filteredSpecs = specs.filter(s => 
    s.itemName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.parameter.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryLabel = (cat: string) => {
    if (cat === 'IQC') return t.catRaw;
    if (cat === 'IPQC') return t.catProcess;
    return t.catFinal;
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* 💡 Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><ClipboardCheck size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      {/* 💡 Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-xl gap-1 shrink-0 w-fit">
        <button onClick={() => setActiveTab('LIST')} className={`px-5 py-2.5 rounded-lg text-sm font-black transition-all flex items-center gap-2 ${activeTab === 'LIST' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
          <ListIcon size={16}/> {t.tabList}
        </button>
        <button onClick={() => setActiveTab('CREATE')} className={`px-5 py-2.5 rounded-lg text-sm font-black transition-all flex items-center gap-2 ${activeTab === 'CREATE' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
          <Plus size={16}/> {t.tabCreate}
        </button>
      </div>

      {/* 💡 Main Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col min-h-0 overflow-hidden">
        
        {/* ==============================================
            TAB 1: 검증 규격 목록 (LIST)
        ============================================== */}
        {activeTab === 'LIST' && (
          <div className="flex flex-col h-full animate-in fade-in">
            <div className="p-4 sm:p-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center shrink-0">
              <div className="relative w-full max-w-md">
                <input 
                  type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-emerald-500 shadow-sm" 
                />
                <Search size={18} className="absolute left-4 top-3 text-slate-400"/>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6">
              <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm bg-white">
                <table className="w-full text-left text-sm border-collapse">
                  <thead className="bg-slate-800 text-white sticky top-0 z-10">
                    <tr>
                      <th className="p-4 font-black whitespace-nowrap">{t.colId}</th>
                      <th className="p-4 font-black whitespace-nowrap">{t.colCategory}</th>
                      <th className="p-4 font-black whitespace-nowrap">{t.colItem}</th>
                      <th className="p-4 font-black whitespace-nowrap">{t.colStandard}</th>
                      <th className="p-4 font-black whitespace-nowrap">{t.colMethod}</th>
                      <th className="p-4 font-black whitespace-nowrap text-center">{t.colStatus}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSpecs.map(s => (
                      <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-bold text-slate-500 font-mono text-xs">{s.id}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-md text-[11px] font-black tracking-wider ${
                            s.category === 'IQC' ? 'bg-indigo-100 text-indigo-700' : 
                            s.category === 'IPQC' ? 'bg-amber-100 text-amber-700' : 
                            'bg-emerald-100 text-emerald-700'
                          }`}>
                            {getCategoryLabel(s.category)}
                          </span>
                        </td>
                        <td className="p-4">
                          <p className="font-black text-slate-900">{s.itemName}</p>
                          <p className="text-xs font-bold text-emerald-600 mt-1 flex items-center gap-1"><Activity size={12}/> {s.parameter}</p>
                        </td>
                        <td className="p-4">
                          <div className="bg-slate-100 px-3 py-2 rounded-lg inline-block border border-slate-200">
                            {s.unit === 'Pass/Fail' ? (
                              <span className="font-black text-slate-800">Pass / Fail</span>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span className="font-black text-slate-800 text-base">{s.target}</span>
                                <div className="flex flex-col text-[10px] font-black text-slate-500 leading-none justify-center">
                                  <span>+{s.tolPlus}</span>
                                  <span>-{s.tolMinus}</span>
                                </div>
                                <span className="font-bold text-slate-500 ml-1">{s.unit}</span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="p-4 font-bold text-slate-700">{s.method}</td>
                        <td className="p-4 text-center">
                          {s.isActive ? 
                            <span className="text-emerald-500 flex justify-center"><CheckCircle size={18}/></span> : 
                            <span className="text-slate-300 flex justify-center"><ShieldAlert size={18}/></span>
                          }
                        </td>
                      </tr>
                    ))}
                    {filteredSpecs.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-12 text-center">
                          <ClipboardCheck size={48} className="mx-auto text-slate-300 mb-4"/>
                          <p className="text-slate-500 font-bold">등록된 규격 데이터가 없습니다.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==============================================
            TAB 2: 신규 규격 등록 (CREATE)
        ============================================== */}
        {activeTab === 'CREATE' && (
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10 bg-slate-50/50">
            <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              
              {/* SECTION 1: 기본 정보 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white">
                  <Settings2 size={18} className="text-emerald-400"/>
                  <h2 className="text-sm font-black tracking-widest">{t.secBasic}</h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblCategory}</label>
                    <div className="flex gap-3">
                      {['IQC', 'IPQC', 'OQC'].map((cat) => (
                        <label key={cat} className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all font-bold text-sm ${formData.category === cat ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'}`}>
                          <input type="radio" name="category" value={cat} checked={formData.category === cat} onChange={(e) => handleInputChange('category', e.target.value)} className="hidden" />
                          {getCategoryLabel(cat)}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase">{t.lblItemName}</label>
                    <input type="text" required value={formData.itemName} onChange={(e) => handleInputChange('itemName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all" placeholder="예: 알루미늄 6063-T5 프레임" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase">{t.lblParameter}</label>
                    <input type="text" required value={formData.parameter} onChange={(e) => handleInputChange('parameter', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all" placeholder="예: 도막 두께, 절단 길이 등" />
                  </div>
                </div>
              </div>

              {/* SECTION 2: 검증 기준 및 허용 오차 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white">
                  <Target size={18} className="text-emerald-400"/>
                  <h2 className="text-sm font-black tracking-widest">{t.secDetails}</h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                  
                  {/* 기준값 및 오차 입력부 */}
                  <div className="md:col-span-4 bg-emerald-50/50 border border-emerald-100 rounded-xl p-5 grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-black text-slate-500 mb-2 uppercase"><Target size={12} className="inline mr-1"/> {t.lblTarget}</label>
                      <input type="number" step="0.1" value={formData.target} onChange={(e) => handleInputChange('target', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-black text-slate-800 focus:outline-none focus:border-emerald-500 transition-all text-center" placeholder="0.0" />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-500 mb-2 uppercase"><Sliders size={12} className="inline mr-1"/> {t.lblTolPlus}</label>
                      <div className="relative">
                        <span className="absolute left-4 top-3.5 font-black text-slate-400">+</span>
                        <input type="number" step="0.1" value={formData.tolPlus} onChange={(e) => handleInputChange('tolPlus', e.target.value)} className="w-full pl-8 pr-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-emerald-500 transition-all text-center" placeholder="0.0" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-500 mb-2 uppercase"><Sliders size={12} className="inline mr-1"/> {t.lblTolMinus}</label>
                      <div className="relative">
                        <span className="absolute left-4 top-3.5 font-black text-slate-400">-</span>
                        <input type="number" step="0.1" value={formData.tolMinus} onChange={(e) => handleInputChange('tolMinus', e.target.value)} className="w-full pl-8 pr-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-emerald-500 transition-all text-center" placeholder="0.0" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblUnit}</label>
                      <input type="text" value={formData.unit} onChange={(e) => handleInputChange('unit', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-emerald-500 transition-all text-center" placeholder="mm, μm, kg 등" />
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase flex items-center gap-1"><Ruler size={14}/> {t.lblMethod}</label>
                    <input type="text" required value={formData.method} onChange={(e) => handleInputChange('method', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all" placeholder="예: 버니어 캘리퍼스 측정, MTC 서류 확인 등" />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblStatus}</label>
                    <div className="flex items-center h-[50px] gap-3">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={formData.isActive} onChange={(e) => handleInputChange('isActive', e.target.checked)} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                        <span className="ml-3 text-sm font-black text-slate-700">{formData.isActive ? t.statusActive : t.statusInactive}</span>
                      </label>
                    </div>
                  </div>

                </div>
              </div>

              {/* 하단 액션 버튼 */}
              <div className="flex justify-end gap-3 pt-4 pb-8">
                <button type="button" onClick={handleReset} className="flex items-center gap-2 px-6 py-3.5 bg-white border border-slate-300 text-slate-600 font-black rounded-xl hover:bg-slate-50 transition-colors">
                  <RotateCcw size={16}/> {t.btnReset}
                </button>
                <button type="submit" className="flex items-center gap-2 px-8 py-3.5 bg-emerald-600 text-white font-black rounded-xl hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
                  <Save size={18}/> {t.btnSubmit}
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}