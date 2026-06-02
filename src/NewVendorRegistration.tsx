import React, { useState } from 'react';
import { 
  Building2, Hash, User, Phone, Mail, MapPin, 
  CreditCard, FileText, UploadCloud, Save, RotateCcw, 
  Briefcase, CheckCircle, AlertCircle, Paperclip, Lock
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '신규 거래처 등록 (구매)', desc: '새로운 구매 협력사(Partner)의 기본 정보와 금융 정보를 시스템에 등록합니다.',
    secBasic: '거래처 기본 정보', secContact: '연락처 및 주소 정보', secBank: '대금 결제 및 금융 정보', secAttach: '증빙 서류 첨부',
    lblVendorType: '거래처 구분 (고정)', lblCompanyName: '상호 (Company Name) *', lblRegNo: '사업자등록번호 *', lblCeo: '대표자명 *',
    lblIndustry: '업태 / 종목', lblPhone: '대표 전화번호 *', lblEmail: '대표 이메일', lblAddress: '사업장 주소',
    lblBankName: '거래 은행', lblAccountNo: '계좌 번호', lblAccountHolder: '예금주', lblCurrency: '기본 거래 통화',
    lblUploadBizLicense: '사업자등록증 사본 업로드', lblUploadBankBook: '통장 사본 업로드', lblNote: '특이사항 / 비고',
    phCompanyName: '예: (주)에코머티리얼즈', phRegNo: '예: 123-45-67890', phCeo: '예: 홍길동',
    typePartnerLocked: '협력사 (Partner) - 구매 전용',
    btnReset: '입력 초기화', btnSubmit: '협력사 등록',
    alertReq: '필수 항목(*)을 모두 입력해주세요.', alertSuccess: '신규 협력사가 성공적으로 등록되었습니다!'
  },
  EN: { 
    title: 'New Vendor Registration (Purchasing)', desc: 'Register basic and financial information for new purchasing partners.',
    secBasic: 'Basic Information', secContact: 'Contact & Address', secBank: 'Payment & Bank Info', secAttach: 'Attachments',
    lblVendorType: 'Vendor Type (Fixed)', lblCompanyName: 'Company Name *', lblRegNo: 'Business Reg. No *', lblCeo: 'CEO Name *',
    lblIndustry: 'Industry / Sector', lblPhone: 'Phone Number *', lblEmail: 'Email', lblAddress: 'Address',
    lblBankName: 'Bank Name', lblAccountNo: 'Account Number', lblAccountHolder: 'Account Holder', lblCurrency: 'Default Currency',
    lblUploadBizLicense: 'Upload Business License', lblUploadBankBook: 'Upload Bank Copy', lblNote: 'Remarks',
    phCompanyName: 'e.g. Eco Materials Inc.', phRegNo: 'e.g. 123-45-67890', phCeo: 'e.g. John Doe',
    typePartnerLocked: 'Partner - Purchasing Only',
    btnReset: 'Reset Form', btnSubmit: 'Register Partner',
    alertReq: 'Please fill in all required fields (*).', alertSuccess: 'New partner has been successfully registered!'
  },
  VN: { 
    title: 'Đăng ký Nhà cung cấp Mới (Mua hàng)', desc: 'Đăng ký thông tin cơ bản và tài chính cho đối tác mua hàng mới.',
    secBasic: 'Thông tin Cơ bản', secContact: 'Liên hệ & Địa chỉ', secBank: 'Thông tin Ngân hàng', secAttach: 'Tài liệu Đính kèm',
    lblVendorType: 'Loại NCC (Cố định)', lblCompanyName: 'Tên Công ty *', lblRegNo: 'Mã số Thuế *', lblCeo: 'Tên Giám đốc *',
    lblIndustry: 'Ngành nghề', lblPhone: 'Số Điện thoại *', lblEmail: 'Email', lblAddress: 'Địa chỉ',
    lblBankName: 'Tên Ngân hàng', lblAccountNo: 'Số Tài khoản', lblAccountHolder: 'Chủ Tài khoản', lblCurrency: 'Tiền tệ Mặc định',
    lblUploadBizLicense: 'Tải lên Giấy phép KD', lblUploadBankBook: 'Tải lên Bản sao Ngân hàng', lblNote: 'Ghi chú',
    phCompanyName: 'VD: Công ty TNHH Eco', phRegNo: 'VD: 0101234567', phCeo: 'VD: Nguyen Van A',
    typePartnerLocked: 'Đối tác - Chỉ dành cho mua hàng',
    btnReset: 'Làm mới', btnSubmit: 'Đăng ký Đối tác',
    alertReq: 'Vui lòng điền vào tất cả các trường bắt buộc (*).', alertSuccess: 'Đối tác mới đã được đăng ký thành công!'
  }
};

export default function VendorRegistration({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  // 💡 vendorType은 'Partner'로 고정
  const [formData, setFormData] = useState({
    vendorType: 'Partner', companyName: '', regNo: '', ceoName: '', industry: '',
    phone: '', email: '', address: '',
    bankName: '', accountNo: '', accountHolder: '', currency: 'KRW', note: ''
  });

  const [files, setFiles] = useState<{ bizLicense: File | null, bankBook: File | null }>({
    bizLicense: null, bankBook: null
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    if (confirm(currentLang === 'KO' ? '입력한 모든 내용을 초기화하시겠습니까?' : 'Are you sure you want to reset?')) {
      setFormData({
        vendorType: 'Partner', companyName: '', regNo: '', ceoName: '', industry: '',
        phone: '', email: '', address: '',
        bankName: '', accountNo: '', accountHolder: '', currency: 'KRW', note: ''
      });
      setFiles({ bizLicense: null, bankBook: null });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyName || !formData.regNo || !formData.ceoName || !formData.phone) {
      return alert(t.alertReq);
    }
    alert(t.alertSuccess);
  };

  return (
    // 💡 전체 스크롤: min-h-screen 적용, overflow-hidden 제거
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-teal-50 text-teal-600 rounded-xl"><Briefcase size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      {/* Main Form Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col flex-1 max-w-5xl mx-auto w-full">
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          
          <div className="p-6 lg:p-10 space-y-10">
            
            {/* SECTION 1: 기본 정보 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <Briefcase size={20} className="text-teal-600"/>
                <h2 className="text-lg font-black text-slate-800 tracking-tight">{t.secBasic}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblVendorType}</label>
                  {/* 💡 협력사 단일 고정 UI */}
                  <div className="flex gap-4">
                    <div className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-teal-500 bg-teal-50 text-teal-800 font-black cursor-not-allowed opacity-90 shadow-sm">
                      <Briefcase size={16} className="text-teal-600"/>
                      {t.typePartnerLocked}
                      <Lock size={14} className="text-teal-500 ml-2"/>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-rose-500 mb-2 uppercase">{t.lblCompanyName}</label>
                  <input type="text" value={formData.companyName} onChange={e=>handleInputChange('companyName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white transition-all" placeholder={t.phCompanyName} autoFocus />
                </div>
                <div>
                  <label className="block text-xs font-black text-rose-500 mb-2 uppercase flex items-center gap-1"><Hash size={14}/> {t.lblRegNo}</label>
                  <input type="text" value={formData.regNo} onChange={e=>handleInputChange('regNo', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white transition-all" placeholder={t.phRegNo} />
                </div>
                <div>
                  <label className="block text-xs font-black text-rose-500 mb-2 uppercase flex items-center gap-1"><User size={14}/> {t.lblCeo}</label>
                  <input type="text" value={formData.ceoName} onChange={e=>handleInputChange('ceoName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white transition-all" placeholder={t.phCeo} />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblIndustry}</label>
                  <input type="text" value={formData.industry} onChange={e=>handleInputChange('industry', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white transition-all" placeholder="예: 제조업 / 금속가공" />
                </div>
              </div>
            </div>

            {/* SECTION 2: 연락처 및 주소 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <Phone size={20} className="text-blue-600"/>
                <h2 className="text-lg font-black text-slate-800 tracking-tight">{t.secContact}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black text-rose-500 mb-2 uppercase flex items-center gap-1"><Phone size={14}/> {t.lblPhone}</label>
                  <input type="text" value={formData.phone} onChange={e=>handleInputChange('phone', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="02-1234-5678" />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase flex items-center gap-1"><Mail size={14}/> {t.lblEmail}</label>
                  <input type="email" value={formData.email} onChange={e=>handleInputChange('email', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="contact@company.com" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase flex items-center gap-1"><MapPin size={14}/> {t.lblAddress}</label>
                  <input type="text" value={formData.address} onChange={e=>handleInputChange('address', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder="사업장 본점 주소를 입력하세요" />
                </div>
              </div>
            </div>

            {/* SECTION 3: 결제 계좌 정보 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <CreditCard size={20} className="text-indigo-600"/>
                <h2 className="text-lg font-black text-slate-800 tracking-tight">{t.secBank}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblBankName}</label>
                  <input type="text" value={formData.bankName} onChange={e=>handleInputChange('bankName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" placeholder="예: 신한은행" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblAccountNo}</label>
                  <div className="flex gap-2">
                    <input type="text" value={formData.accountNo} onChange={e=>handleInputChange('accountNo', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" placeholder="계좌번호 (숫자만 입력)" />
                    <input type="text" value={formData.accountHolder} onChange={e=>handleInputChange('accountHolder', e.target.value)} className="w-1/3 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" placeholder={t.lblAccountHolder} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblCurrency}</label>
                  <select value={formData.currency} onChange={e=>handleInputChange('currency', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-black text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all appearance-none cursor-pointer">
                    <option value="KRW">KRW (대한민국 원)</option>
                    <option value="VND">VND (베트남 동)</option>
                    <option value="USD">USD (미국 달러)</option>
                    <option value="EUR">EUR (유로)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* SECTION 4: 첨부 파일 및 비고 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <FileText size={20} className="text-slate-600"/>
                <h2 className="text-lg font-black text-slate-800 tracking-tight">{t.secAttach}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="block text-xs font-black text-slate-500 uppercase">{t.lblUploadBizLicense}</label>
                  <div className="relative">
                    <input type="file" id="license-file" className="hidden" accept=".pdf,.jpg,.png" onChange={(e) => setFiles({ ...files, bizLicense: e.target.files?.[0] || null })} />
                    <label htmlFor="license-file" className="w-full px-4 py-4 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors">
                      <span className={`text-sm font-bold truncate ${files.bizLicense ? 'text-teal-700' : 'text-slate-400'}`}>
                        {files.bizLicense ? files.bizLicense.name : 'PDF, JPG 형식 지원'}
                      </span>
                      <div className="px-3 py-1.5 bg-white border border-slate-200 rounded shadow-sm text-xs font-black text-slate-600 flex items-center gap-1.5">
                        <UploadCloud size={14}/> 찾아보기
                      </div>
                    </label>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-black text-slate-500 uppercase">{t.lblUploadBankBook}</label>
                  <div className="relative">
                    <input type="file" id="bank-file" className="hidden" accept=".pdf,.jpg,.png" onChange={(e) => setFiles({ ...files, bankBook: e.target.files?.[0] || null })} />
                    <label htmlFor="bank-file" className="w-full px-4 py-4 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors">
                      <span className={`text-sm font-bold truncate ${files.bankBook ? 'text-teal-700' : 'text-slate-400'}`}>
                        {files.bankBook ? files.bankBook.name : 'PDF, JPG 형식 지원'}
                      </span>
                      <div className="px-3 py-1.5 bg-white border border-slate-200 rounded shadow-sm text-xs font-black text-slate-600 flex items-center gap-1.5">
                        <UploadCloud size={14}/> 찾아보기
                      </div>
                    </label>
                  </div>
                </div>

                <div className="md:col-span-2 mt-2">
                  <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblNote}</label>
                  <textarea rows={3} value={formData.note} onChange={e=>handleInputChange('note', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-slate-500 focus:bg-white transition-all resize-none" placeholder="기타 특이사항을 입력하세요."></textarea>
                </div>
              </div>
            </div>

          </div>

          {/* Action Footer */}
          <div className="bg-white border-t border-slate-200 p-4 lg:px-10 flex justify-between items-center mt-auto rounded-b-2xl">
            <button type="button" onClick={handleReset} className="flex items-center gap-2 px-5 py-3.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors">
              <RotateCcw size={16}/> <span className="hidden sm:inline">{t.btnReset}</span>
            </button>
            <button type="submit" className="flex items-center gap-2 px-8 py-3.5 bg-teal-600 text-white font-black rounded-xl hover:bg-teal-700 shadow-md transition-all">
              <CheckCircle size={18}/> {t.btnSubmit}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}