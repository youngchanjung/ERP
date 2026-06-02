import { useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calculator, ChevronRight, ChevronLeft, Save, Plus, Trash2, 
  FileText, CheckCircle, Building, Calendar, DollarSign, 
  Layers, Percent, FileCheck, TrendingUp, RefreshCw, 
  UploadCloud, BrainCircuit, UserCheck, ArrowRightCircle, FileSpreadsheet,
  Loader2, MapPin
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '신규 견적서 발행 마법사 (AI BOQ)', desc: '물량 산출 시트(BOQ)를 업로드하면 AI가 분석하여 국가별 견적서를 자동 구성합니다.',
    step1: '기본 정보 및 BOQ', step2: '견적 내역 구성', step3: '결재 상신 및 발행',
    lblCountry: '견적 대상 국가 *', lblCustomer: '고객사 (수신처) *', lblProject: '프로젝트명 *', lblDate: '견적 일자', lblExpiry: '유효 기간', lblCurrency: '견적 통화',
    marketTitle: 'LME 시세 및 환율 설정', btnFetchRates: '실시간 시세 연동',
    boqTitle: '물량 산출 시트 (BOQ) 업로드', boqDesc: '엑셀/CSV 형식의 내역서를 업로드하면 AI가 도면과 Unit을 분석하여 상세 자재를 추출합니다.',
    btnAiAnalyze: 'AI 지식엔진 물량 추출', btnUpload: '파일 선택',
    btnAddItem: '품목 추가', colProduct: 'Unit 및 상세 품목명 (규격)', colWeight: '중량(kg)', colPrice: '단가', colDiscount: '할인(%)', colTotal: '공급가액',
    btnLmeCalc: 'LME 계산', calcMargin: '가공 마진(%)',
    summaryTitle: '견적서 요약', subtotal: '공급가액 합계', vat: '부가세 (VAT 10%)', grandTotal: '최종 견적 총액',
    btnNext: '다음 단계', btnPrev: '이전 단계',
    lblApprover: '결재자 지정', btnRequestAppr: '결재 상신하기', btnApproveMock: '결재 승인 시뮬레이션 (TEST)', btnGoToQuote: '공식 견적서 원장으로 이동',
    appliedRates: '적용 시세', alertReq: '필수 항목(*)을 입력해주세요.', alertItems: '최소 1개 이상의 품목을 추가해주세요.', alertFile: '물량 산출 시트(파일)를 먼저 업로드해주세요.'
  },
  EN: { 
    title: 'New Quotation Wizard (AI BOQ)', desc: 'Upload a BOQ sheet and AI will automatically configure the quote per country.',
    step1: 'Basic Info & BOQ', step2: 'Item Details', step3: 'Approval & Issue',
    lblCountry: 'Target Country *', lblCustomer: 'Customer (To) *', lblProject: 'Project Name *', lblDate: 'Quote Date', lblExpiry: 'Validity', lblCurrency: 'Currency',
    marketTitle: 'LME & FX Rates', btnFetchRates: 'Fetch Live Rates',
    boqTitle: 'Upload BOQ Sheet', boqDesc: 'Upload Excel/CSV and AI will extract items and quantities by Unit.',
    btnAiAnalyze: 'AI BOQ Extract', btnUpload: 'Select File',
    btnAddItem: 'Add Item', colProduct: 'Unit & Product Spec', colWeight: 'Weight(kg)', colPrice: 'Unit Price', colDiscount: 'Discount(%)', colTotal: 'Amount',
    btnLmeCalc: 'LME Calc', calcMargin: 'Margin(%)',
    summaryTitle: 'Quotation Summary', subtotal: 'Subtotal', vat: 'VAT (10%)', grandTotal: 'Grand Total',
    btnNext: 'Next Step', btnPrev: 'Previous',
    lblApprover: 'Select Approver', btnRequestAppr: 'Request Approval', btnApproveMock: 'Approve (TEST)', btnGoToQuote: 'Go to Official Quotations',
    appliedRates: 'Applied Rates', alertReq: 'Please fill in required fields (*).', alertItems: 'Please add at least one item.', alertFile: 'Please upload a BOQ file first.'
  },
  VN: { 
    title: 'Trình hướng dẫn Báo giá (AI BOQ)', desc: 'Tải lên bảng khối lượng (BOQ), AI sẽ tự động lập báo giá theo quốc gia.',
    step1: 'Thông tin & BOQ', step2: 'Chi tiết hạng mục', step3: 'Phê duyệt & Phát hành',
    lblCountry: 'Quốc gia *', lblCustomer: 'Khách hàng (Kính gửi) *', lblProject: 'Tên dự án *', lblDate: 'Ngày báo giá', lblExpiry: 'Hiệu lực đến', lblCurrency: 'Tiền tệ',
    marketTitle: 'Tỷ giá LME & FX', btnFetchRates: 'Cập nhật Tỷ giá',
    boqTitle: 'Tải lên Bảng khối lượng (BOQ)', boqDesc: 'Tải lên Excel/CSV, AI sẽ tự động trích xuất sản phẩm và số lượng theo từng Unit.',
    btnAiAnalyze: 'AI Trích xuất BOQ', btnUpload: 'Chọn File',
    btnAddItem: 'Thêm hạng mục', colProduct: 'Unit & SP (Quy cách)', colWeight: 'T.Lượng(kg)', colPrice: 'Đơn giá', colDiscount: 'CK(%)', colTotal: 'Thành tiền',
    btnLmeCalc: 'Tính LME', calcMargin: 'Biên lợi nhuận(%)',
    summaryTitle: 'Tóm tắt báo giá', subtotal: 'Cộng tiền hàng', vat: 'Thuế GTGT (10%)', grandTotal: 'Tổng cộng',
    btnNext: 'Bước tiếp theo', btnPrev: 'Quay lại',
    lblApprover: 'Chọn người phê duyệt', btnRequestAppr: 'Trình phê duyệt', btnApproveMock: 'Giả lập Phê duyệt (TEST)', btnGoToQuote: 'Đi đến Quản lý Báo giá',
    appliedRates: 'Tỷ giá áp dụng', alertReq: 'Vui lòng nhập các trường bắt buộc (*).', alertItems: 'Vui lòng thêm ít nhất 1 hạng mục.', alertFile: 'Vui lòng tải lên file BOQ trước.'
  }
};

interface QuoteItem { id: string; name: string; qty: number; weight: number; margin: number; unitPrice: number; discount: number; }
type ApprovalStatus = 'DRAFT' | 'REQUESTED' | 'APPROVED';

export default function NewQuotationWizard({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  const [formData, setFormData] = useState({
    targetCountry: '베트남',
    customer: '', project: '', 
    date: new Date().toISOString().split('T')[0], 
    expiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    currency: 'VND'
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [marketRates, setMarketRates] = useState({ lmePrice: 2580.50, usdKrw: 1375.20, usdVnd: 25430.00 });
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [approver, setApprover] = useState('영업본부장 (박상무)');
  const [approvalStatus, setApprovalStatus] = useState<ApprovalStatus>('DRAFT');

  const handleCountryChange = (country: string) => {
    setFormData(prev => ({ 
      ...prev, 
      targetCountry: country, 
      currency: country === '대한민국' ? 'KRW' : 'VND' 
    }));
  };

  const handleAiAnalyze = () => {
    if (!uploadedFile) return alert(t.alertFile);
    setIsAiAnalyzing(true);
    setTimeout(() => {
      let aiItems: QuoteItem[] = [];
      if (formData.targetCountry === '베트남') {
        aiItems = [
          { id: 'v1', name: '[Unit CW-01] 알루미늄 수직재 (Mullion 6063-T5)', qty: 120, weight: 18.5, margin: 25, unitPrice: 0, discount: 0 },
          { id: 'v2', name: '[Unit CW-01] 알루미늄 수평재 (Transom 6063-T5)', qty: 240, weight: 12.0, margin: 25, unitPrice: 0, discount: 0 },
          { id: 'v3', name: '[Unit CW-01] 24mm Low-E 복층 유리 (Vision Area)', qty: 120, weight: 35.0, margin: 20, unitPrice: 1250000, discount: 5 },
          { id: 'v4', name: '[Unit CW-02] 알루미늄 스팬드럴 프레임 (6063-T5)', qty: 80, weight: 15.0, margin: 25, unitPrice: 0, discount: 0 },
          { id: 'v5', name: '[Unit CW-02] 50mm 미네랄울 단열 백패널 (Spandrel)', qty: 80, weight: 8.5, margin: 15, unitPrice: 450000, discount: 0 },
          { id: 'v6', name: '[부자재 공통] 구조용 실리콘 실란트 및 EPDM 가스켓', qty: 300, weight: 0.5, margin: 10, unitPrice: 150000, discount: 0 },
        ];
      } else {
        aiItems = [
          { id: 'k1', name: '[Unit BIPV-A] BIPV 전용 단열 히든 프레임', qty: 50, weight: 18.5, margin: 35, unitPrice: 0, discount: 0 },
          { id: 'k2', name: '[Unit BIPV-A] 전면 발전형 BIPV 모듈 (150W급)', qty: 50, weight: 22.0, margin: 40, unitPrice: 2400000, discount: 10 },
          { id: 'k3', name: '[Unit BIPV-A] 마이크로 인버터 및 정션박스 세트', qty: 50, weight: 2.0, margin: 15, unitPrice: 350000, discount: 0 },
          { id: 'k4', name: '[Unit WIN-01] AL 단열 틸트앤턴(T/T) 창호 프레임', qty: 100, weight: 45.0, margin: 30, unitPrice: 0, discount: 0 },
          { id: 'k5', name: '[Unit WIN-01] 43mm 삼중 Low-E 유리 (Ar 가스 충진)', qty: 100, weight: 55.0, margin: 25, unitPrice: 980000, discount: 0 },
        ];
      }
      setItems(aiItems);
      setIsAiAnalyzing(false);
      alert(`[AI 분석 완료]\n\n업로드된 '${uploadedFile.name}' 파일에서 ${formData.targetCountry} 설계 기준에 맞춘 Unit별 상세 내역 총 ${aiItems.length}건이 성공적으로 추출되었습니다.`);
      setCurrentStep(2);
    }, 2000);
  };

  const getActiveFxRate = () => {
    if (formData.currency === 'KRW') return marketRates.usdKrw;
    if (formData.currency === 'VND') return marketRates.usdVnd;
    return 1;
  };

  const calculateLmePrice = (weight: number, margin: number) => {
    const basePriceUsdPerKg = marketRates.lmePrice / 1000;
    const totalCostUsd = (basePriceUsdPerKg * weight) * (1 + (margin / 100));
    return totalCostUsd * getActiveFxRate();
  };

  const handleLmeAutoCalc = (id: string, weight: number, margin: number) => {
    const calculatedPrice = calculateLmePrice(weight, margin);
    updateItem(id, 'unitPrice', calculatedPrice);
  };

  const formatMoney = (val: number) => {
    if (formData.currency === 'USD') return `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (formData.currency === 'VND') return `${Math.round(val).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  const calcSubtotal = useMemo(() => items.reduce((sum, item) => sum + (item.qty * item.unitPrice * (1 - item.discount / 100)), 0), [items]);
  const calcVat = calcSubtotal * 0.1;
  const calcGrandTotal = calcSubtotal + calcVat;

  const updateItem = (id: string, field: keyof QuoteItem, value: any) => setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  const removeItem = (id: string) => setItems(items.filter(item => item.id !== id));
  const addItem = () => setItems([...items, { id: Math.random().toString(), name: '', qty: 1, weight: 0, margin: 0, unitPrice: 0, discount: 0 }]);

  const handleNext = () => {
    if (currentStep === 1) {
      if (!formData.customer || !formData.project) return alert(t.alertReq);
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (items.length === 0) return alert(t.alertItems);
      setCurrentStep(3);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep((prev) => (prev - 1) as 1 | 2 | 3);
  };

  const handleRequestApproval = () => {
    if (confirm(`'${approver}' 님에게 견적서 결재를 상신하시겠습니까?`)) {
      setApprovalStatus('REQUESTED');
    }
  };

  const handleGoToQuotations = () => {
    navigate('/quote'); 
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center w-full mb-8 px-4">
      <div className="flex items-center w-full max-w-3xl relative">
        <div className="absolute left-0 right-0 top-1/2 h-1 bg-slate-200 -z-10 -translate-y-1/2"></div>
        <div className="absolute left-0 top-1/2 h-1 bg-indigo-600 -z-10 -translate-y-1/2 transition-all duration-500" style={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%' }}></div>
        {[1, 2, 3].map((step) => (
          <div key={step} className={`flex-1 flex flex-col items-center relative ${step === 2 ? '' : step === 1 ? 'items-start' : 'items-end'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm border-4 transition-all duration-300 ${currentStep >= step ? 'bg-indigo-600 border-indigo-200 text-white shadow-md' : 'bg-white border-slate-200 text-slate-400'}`}>
              {currentStep > step ? <CheckCircle size={16}/> : step}
            </div>
            <span className={`absolute top-12 text-[11px] sm:text-xs font-black whitespace-nowrap transition-colors duration-300 ${currentStep >= step ? 'text-indigo-700' : 'text-slate-400'}`}>
              {step === 1 ? t.step1 : step === 2 ? t.step2 : t.step3}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    // 💡 화면 내 갇힌 스크롤 제거: min-h-full 사용 및 overflow-hidden 제거
    <div className="w-full min-h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px]">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Calculator size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      {/* Main Form Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
        
        {/* 콘텐츠가 스크롤에 따라 자연스럽게 늘어남 */}
        <div className="p-6 lg:p-10 flex flex-col bg-slate-50/50 rounded-t-2xl">
          <StepIndicator />

          <div className="max-w-5xl w-full mx-auto mt-4">
            
            {/* ==================== STEP 1: 기본 정보 및 BOQ 업로드 ==================== */}
            {currentStep === 1 && (
              <div className="animate-in slide-in-from-right-4 duration-500 space-y-6">
                
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                  <h2 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-100 pb-4"><Building size={20} className="text-indigo-500"/> 기본 정보</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-4">
                      <label className="text-sm font-black text-slate-700 flex items-center gap-1"><MapPin size={16} className="text-indigo-600"/> {t.lblCountry}</label>
                      <div className="flex gap-2 flex-1">
                        <button onClick={() => handleCountryChange('대한민국')} className={`flex-1 py-2.5 rounded-lg font-black text-sm transition-all border-2 ${formData.targetCountry === '대한민국' ? 'bg-white border-indigo-500 text-indigo-700 shadow-sm' : 'border-transparent text-slate-500 hover:bg-slate-200'}`}>대한민국 (KR)</button>
                        <button onClick={() => handleCountryChange('베트남')} className={`flex-1 py-2.5 rounded-lg font-black text-sm transition-all border-2 ${formData.targetCountry === '베트남' ? 'bg-white border-indigo-500 text-indigo-700 shadow-sm' : 'border-transparent text-slate-500 hover:bg-slate-200'}`}>베트남 (VN)</button>
                      </div>
                    </div>
                    
                    <div className="md:col-span-2"><label className="block text-xs font-black text-rose-500 mb-2">{t.lblCustomer}</label><input type="text" value={formData.customer} onChange={e=>setFormData({...formData, customer: e.target.value})} placeholder={t.phCustomer} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold focus:border-indigo-500" autoFocus /></div>
                    <div className="md:col-span-2"><label className="block text-xs font-black text-rose-500 mb-2">{t.lblProject}</label><input type="text" value={formData.project} onChange={e=>setFormData({...formData, project: e.target.value})} placeholder={t.phProject} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold focus:border-indigo-500" /></div>
                    <div><label className="block text-xs font-black text-slate-500 mb-2 flex items-center gap-1"><Calendar size={14}/> {t.lblDate}</label><input type="date" value={formData.date} onChange={e=>setFormData({...formData, date: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold focus:border-indigo-500" /></div>
                    <div><label className="block text-xs font-black text-slate-500 mb-2 flex items-center gap-1"><Calendar size={14}/> {t.lblExpiry}</label><input type="date" value={formData.expiry} onChange={e=>setFormData({...formData, expiry: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold focus:border-indigo-500" /></div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-indigo-200 shadow-sm relative overflow-hidden">
                  <div className="absolute -right-10 -top-10 text-indigo-50 opacity-50"><BrainCircuit size={150}/></div>
                  <h2 className="text-lg font-black text-indigo-900 flex items-center gap-2 mb-2 relative z-10"><FileSpreadsheet size={20} className="text-indigo-500"/> {t.boqTitle}</h2>
                  <p className="text-sm font-bold text-slate-500 mb-6 relative z-10">{t.boqDesc}</p>
                  
                  <div className="flex flex-col md:flex-row gap-4 items-center relative z-10">
                    <div className="flex-1 w-full relative">
                      <input type="file" ref={fileInputRef} onChange={(e) => setUploadedFile(e.target.files?.[0] || null)} className="hidden" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"/>
                      <div className="w-full px-4 py-3 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => fileInputRef.current?.click()}>
                        <span className={`text-sm font-bold truncate ${uploadedFile ? 'text-indigo-700' : 'text-slate-400'}`}>
                          {uploadedFile ? uploadedFile.name : '이곳을 클릭하여 엑셀/CSV 파일을 업로드하세요.'}
                        </span>
                        <button className="px-3 py-1.5 bg-white border border-slate-200 rounded shadow-sm text-xs font-black text-slate-600 pointer-events-none flex items-center gap-1"><UploadCloud size={14}/> {t.btnUpload}</button>
                      </div>
                    </div>
                    
                    <button onClick={handleAiAnalyze} disabled={isAiAnalyzing} className="w-full md:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3.5 rounded-xl font-black shadow-md hover:bg-indigo-700 disabled:bg-indigo-300 transition-all">
                      {isAiAnalyzing ? <Loader2 size={18} className="animate-spin"/> : <BrainCircuit size={18}/>}
                      {t.btnAiAnalyze}
                    </button>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-6">
                    <h2 className="text-lg font-black text-slate-800 flex items-center gap-2"><TrendingUp size={20} className="text-slate-500"/> {t.marketTitle}</h2>
                    <button onClick={() => alert('최신 LME 알루미늄 시세 및 환율이 동기화되었습니다.')} className="flex items-center gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"><RefreshCw size={14}/> {t.btnFetchRates}</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-black text-slate-500 mb-2 flex items-center gap-1"><DollarSign size={14}/> {t.lblCurrency}</label>
                      <select value={formData.currency} onChange={e=>setFormData({...formData, currency: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-black text-indigo-800 focus:outline-none">
                        <option value="KRW">KRW (대한민국 원)</option><option value="VND">VND (베트남 동)</option><option value="USD">USD (미국 달러)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-500 mb-2">LME AL (USD/MT)</label>
                      <input type="number" value={marketRates.lmePrice} onChange={e=>setMarketRates({...marketRates, lmePrice: Number(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-right" />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-slate-500 mb-2">{formData.currency === 'VND' ? '환율 (USD/VND)' : '환율 (USD/KRW)'}</label>
                      <input type="number" value={formData.currency === 'VND' ? marketRates.usdVnd : marketRates.usdKrw} onChange={e=>{ formData.currency === 'VND' ? setMarketRates({...marketRates, usdVnd: Number(e.target.value)}) : setMarketRates({...marketRates, usdKrw: Number(e.target.value)}) }} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-right" disabled={formData.currency === 'USD'} />
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* ==================== STEP 2: 품목 및 내역 구성 ==================== */}
            {currentStep === 2 && (
              <div className="animate-in slide-in-from-right-4 duration-500 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                <div className="bg-slate-800 p-4 flex justify-between items-center text-white shrink-0 rounded-t-2xl">
                  <h2 className="text-sm font-black tracking-widest flex items-center gap-2"><Layers size={16} className="text-indigo-400"/> {t.step2}</h2>
                  <button onClick={addItem} className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-lg text-xs font-bold"><Plus size={14}/> {t.btnAddItem}</button>
                </div>
                
                <div className="bg-indigo-50 px-4 py-2 border-b border-indigo-100 flex items-center gap-6 text-xs font-bold text-indigo-800">
                  <span className="flex items-center gap-1"><TrendingUp size={14}/> {t.appliedRates}:</span>
                  <span>LME: ${marketRates.lmePrice.toLocaleString()}/MT</span>
                  <span>1 USD = {getActiveFxRate().toLocaleString()} {formData.currency}</span>
                </div>

                <div className="overflow-x-auto w-full p-0">
                  <table className="w-full text-left border-collapse min-w-[1000px]">
                    <thead className="bg-slate-50 border-b-2 border-slate-200 text-xs font-black text-slate-500 uppercase">
                      <tr>
                        <th className="p-4 w-12 text-center">No</th>
                        <th className="p-4">{t.colProduct}</th>
                        <th className="p-4 w-28 text-center">{t.colQty}</th>
                        <th className="p-4 w-52 bg-indigo-50/50 border-l border-indigo-100 text-indigo-800 text-center">💡 LME 알루미늄 단가 산출</th>
                        <th className="p-4 w-40 text-right">{t.colPrice} ({formData.currency})</th>
                        <th className="p-4 w-24 text-center">{t.colDiscount}</th>
                        <th className="p-4 w-40 text-right">{t.colTotal}</th>
                        <th className="p-4 w-12 text-center"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {items.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 group">
                          <td className="p-4 text-center font-bold text-slate-400">{idx + 1}</td>
                          <td className="p-2">
                            <input type="text" value={item.name} onChange={e=>updateItem(item.id, 'name', e.target.value)} className="w-full p-2 bg-transparent hover:border-slate-200 focus:border-indigo-500 border border-transparent rounded font-bold text-[13px] text-slate-800 outline-none" placeholder="Unit명 및 자재명" />
                          </td>
                          <td className="p-2">
                            <input type="number" min="1" value={item.qty || ''} onChange={e=>updateItem(item.id, 'qty', Number(e.target.value))} className="w-full p-2 bg-transparent text-center hover:border-slate-200 focus:border-indigo-500 border border-transparent rounded font-bold text-sm outline-none" />
                          </td>
                          <td className="p-2 bg-indigo-50/30 border-l border-indigo-50">
                            <div className="flex flex-col gap-1 px-2">
                              <div className="flex items-center justify-between gap-1"><span className="text-[10px] text-slate-400 font-bold">{t.colWeight}</span><input type="number" step="0.1" value={item.weight || ''} onChange={e=>updateItem(item.id, 'weight', Number(e.target.value))} className="w-16 p-1 text-right text-xs font-bold border border-slate-200 rounded" /></div>
                              <div className="flex items-center justify-between gap-1"><span className="text-[10px] text-slate-400 font-bold">{t.calcMargin}</span><input type="number" step="0.1" value={item.margin || ''} onChange={e=>updateItem(item.id, 'margin', Number(e.target.value))} className="w-16 p-1 text-right text-xs font-bold border border-slate-200 rounded" /></div>
                              <button onClick={() => handleLmeAutoCalc(item.id, item.weight, item.margin)} className="w-full mt-1 py-1 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 text-[10px] font-black rounded flex justify-center items-center gap-1"><Calculator size={10}/> {t.btnLmeCalc}</button>
                            </div>
                          </td>
                          <td className="p-2">
                            <input type="number" value={item.unitPrice || ''} onChange={e=>updateItem(item.id, 'unitPrice', Number(e.target.value))} className="w-full p-2 bg-transparent text-right hover:border-slate-200 focus:border-indigo-500 border border-transparent rounded font-bold text-sm outline-none" />
                          </td>
                          <td className="p-2">
                            <input type="number" value={item.discount || ''} onChange={e=>updateItem(item.id, 'discount', Number(e.target.value))} className="w-full p-2 text-center bg-transparent hover:border-slate-200 focus:border-indigo-500 border border-transparent rounded font-bold text-sm outline-none" />
                          </td>
                          <td className="p-4 text-right font-black text-slate-800">{formatMoney(item.qty * item.unitPrice * (1 - item.discount / 100))}</td>
                          <td className="p-2 text-center"><button onClick={()=>removeItem(item.id)} className="p-1.5 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100"><Trash2 size={16}/></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="bg-slate-50 border-t border-slate-200 p-4 flex justify-end shrink-0 rounded-b-2xl">
                  <div className="flex items-center gap-6 text-sm"><span className="font-bold text-slate-500">{t.subtotal}: {formatMoney(calcSubtotal)}</span><span className="font-black text-indigo-700 bg-indigo-100 px-4 py-2 rounded-xl">{t.grandTotal}: {formatMoney(calcGrandTotal)}</span></div>
                </div>
              </div>
            )}

            {/* ==================== STEP 3: 최종 검토 및 결재 상신 ==================== */}
            {currentStep === 3 && (
              <div className="animate-in slide-in-from-right-4 duration-500 flex flex-col lg:flex-row gap-6 items-start">
                
                {/* 왼쪽: 견적서 프리뷰 */}
                <div className="flex-1 w-full bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                  <div className="border-b-2 border-slate-900 pb-4 mb-6 flex justify-between items-end">
                    <div><h1 className="text-2xl font-black text-slate-900 tracking-widest">{t.summaryTitle}</h1></div>
                    <div className="text-right text-xs font-bold text-slate-600 space-y-1"><p>Date: {formData.date}</p></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div className="bg-slate-50 p-3 rounded-xl"><p className="text-[10px] font-black text-slate-400 uppercase">To.</p><p className="font-black text-lg text-indigo-900">{formData.customer}</p></div>
                    <div className="bg-slate-50 p-3 rounded-xl text-right"><p className="text-[10px] font-black text-slate-400 uppercase">From.</p><p className="font-black text-lg text-slate-800">IUES Global Co., Ltd.</p></div>
                  </div>
                  <table className="w-full text-left text-[11px] sm:text-xs border-collapse mb-6"><thead className="bg-slate-800 text-white"><tr><th className="p-2">상세 품목 (Unit)</th><th className="p-2 text-right">금액</th></tr></thead>
                    <tbody className="divide-y divide-slate-200">{items.map((item, idx) => (<tr key={idx}><td className="p-2 font-bold">{item.name}</td><td className="p-2 text-right font-bold">{formatMoney(item.qty * item.unitPrice * (1 - item.discount/100))}</td></tr>))}</tbody>
                  </table>
                  <div className="text-right font-black text-indigo-700 text-xl pt-2 border-t border-slate-300">Total: {formatMoney(calcGrandTotal)}</div>
                </div>

                {/* 오른쪽: 결재 상신 워크플로우 패널 */}
                <div className="w-full lg:w-96 shrink-0 sticky top-4">
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-slate-800 p-4 text-white"><h2 className="text-sm font-black flex items-center gap-2"><UserCheck size={16}/> 전자결재 상신</h2></div>
                    
                    <div className="p-6">
                      {approvalStatus === 'DRAFT' && (
                        <div className="space-y-6">
                          <div>
                            <label className="block text-xs font-black text-slate-500 mb-2">{t.lblApprover}</label>
                            <select value={approver} onChange={(e) => setApprover(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:border-indigo-500 outline-none cursor-pointer">
                              <option value="영업팀장 (김팀장)">영업팀장 (김팀장)</option>
                              <option value="영업본부장 (박상무)">영업본부장 (박상무)</option>
                              <option value="대표이사 (이대표)">대표이사 (이대표)</option>
                            </select>
                          </div>
                          <button onClick={handleRequestApproval} className="w-full py-3.5 bg-indigo-600 text-white font-black rounded-xl hover:bg-indigo-700 shadow-md transition-all">{t.btnRequestAppr}</button>
                        </div>
                      )}

                      {approvalStatus === 'REQUESTED' && (
                        <div className="text-center py-6 space-y-4 animate-in fade-in">
                          <Loader2 size={48} className="mx-auto text-indigo-400 animate-spin"/>
                          <div>
                            <p className="font-black text-lg text-slate-800">결재 대기 중</p>
                            <p className="text-sm font-bold text-slate-500 mt-1">{approver}님의 승인을 기다리고 있습니다.</p>
                          </div>
                          <div className="pt-4 border-t border-slate-100">
                            <button onClick={() => setApprovalStatus('APPROVED')} className="w-full py-2 bg-slate-100 text-emerald-600 font-black text-xs border border-emerald-200 rounded-lg hover:bg-emerald-50">{t.btnApproveMock}</button>
                          </div>
                        </div>
                      )}

                      {approvalStatus === 'APPROVED' && (
                        <div className="text-center py-6 space-y-6 animate-in zoom-in-95">
                          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto"><CheckCircle size={40} className="text-emerald-600"/></div>
                          <div>
                            <p className="font-black text-xl text-slate-800">결재 승인 완료</p>
                            <p className="text-sm font-bold text-slate-500 mt-1">공식 견적서 원장에 등록되었습니다.</p>
                          </div>
                          <button onClick={handleGoToQuotations} className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-600 text-white font-black rounded-xl hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1">
                            {t.btnGoToQuote} <ArrowRightCircle size={18}/>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        </div>

        {/* Action Footer */}
        <div className="bg-white border-t border-slate-200 p-4 lg:px-8 flex justify-between items-center shadow-[0_-4px_10px_rgba(0,0,0,0.02)] rounded-b-2xl">
          <button onClick={handlePrev} disabled={currentStep === 1 || approvalStatus === 'APPROVED'} className="flex items-center gap-2 px-5 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 disabled:opacity-30 transition-colors"><ChevronLeft size={16}/> {t.btnPrev}</button>
          {currentStep < 3 && <button onClick={handleNext} className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white font-black rounded-xl hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all">{t.btnNext} <ChevronRight size={16}/></button>}
        </div>

      </div>
    </div>
  );
}