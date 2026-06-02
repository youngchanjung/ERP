import { useState } from 'react';
import { 
  Building2, MapPin, CreditCard, AlignLeft, Save, RotateCcw, 
  Send, UserCircle, Phone, Mail, FileText, UploadCloud, Hash
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '신규 거래처 등록', desc: '고객사(Buyer) 및 협력사(Supplier)의 기본 정보와 결제 계좌 등을 시스템에 등록합니다.',
    secBasic: '거래처 기본 정보', secContact: '연락처 및 소재지', secFinance: '결제 및 금융 정보', secMisc: '첨부파일 및 비고',
    lblType: '거래처 구분 *', typeCustomer: '고객사 (Buyer)', typeVendor: '협력사 (Supplier)', typeBoth: '공통 (Both)',
    lblCompName: '상호 (회사명) *', lblRegNo: '사업자등록번호 *', lblCeo: '대표자명 *',
    lblAddress: '본사 주소 *', lblPicName: '담당자 성명', lblPicPhone: '담당자 연락처', lblPicEmail: '담당자 이메일',
    lblBankName: '거래 은행명', lblAccountNo: '계좌 번호', lblCurrency: '주거래 통화', lblPaymentTerms: '기본 결제 조건',
    lblBizLicense: '사업자등록증 사본 업로드', lblNote: '특이사항 / 비고',
    phCompName: '예: (주)인테그라디앤씨', phRegNo: '예: 880-87-01274', phCeo: '예: 홍길동',
    phAddress: '예: 경기도 안산시 상록구 한양대학로 55',
    btnReset: '입력 초기화', btnSubmit: '거래처 등록 완료',
    alertReq: '필수 항목(*)을 모두 입력해주세요.', alertSuccess: '신규 거래처가 성공적으로 등록되었습니다!'
  },
  EN: { 
    title: 'New Partner Registration', desc: 'Register basic information and financial details of Buyers and Suppliers.',
    secBasic: 'Basic Information', secContact: 'Contact & Location', secFinance: 'Financial Details', secMisc: 'Attachments & Notes',
    lblType: 'Partner Type *', typeCustomer: 'Customer (Buyer)', typeVendor: 'Vendor (Supplier)', typeBoth: 'Both',
    lblCompName: 'Company Name *', lblRegNo: 'Business Reg No. *', lblCeo: 'CEO / Representative *',
    lblAddress: 'HQ Address *', lblPicName: 'PIC Name', lblPicPhone: 'PIC Phone', lblPicEmail: 'PIC Email',
    lblBankName: 'Bank Name', lblAccountNo: 'Account No.', lblCurrency: 'Main Currency', lblPaymentTerms: 'Default Payment Terms',
    lblBizLicense: 'Upload Business License', lblNote: 'Remarks / Notes',
    phCompName: 'e.g., IUES Global', phRegNo: 'e.g., 880-87-01274', phCeo: 'e.g., John Doe',
    phAddress: 'e.g., 55 Hanyangdaehak-ro, Sangnok-gu, Ansan-si',
    btnReset: 'Reset Form', btnSubmit: 'Register Partner',
    alertReq: 'Please fill in all required fields (*).', alertSuccess: 'New partner has been successfully registered!'
  },
  VN: { 
    title: 'Đăng ký Đối tác Mới', desc: 'Đăng ký thông tin cơ bản và chi tiết tài chính của Khách hàng và Nhà cung cấp.',
    secBasic: 'Thông tin cơ bản', secContact: 'Liên hệ & Địa điểm', secFinance: 'Chi tiết Tài chính', secMisc: 'Đính kèm & Ghi chú',
    lblType: 'Loại Đối tác *', typeCustomer: 'Khách hàng (Buyer)', typeVendor: 'Nhà cung cấp (Supplier)', typeBoth: 'Cả hai (Both)',
    lblCompName: 'Tên Công ty *', lblRegNo: 'Mã số Thuế *', lblCeo: 'Giám đốc / Người đại diện *',
    lblAddress: 'Địa chỉ Trụ sở *', lblPicName: 'Người liên hệ', lblPicPhone: 'SĐT Liên hệ', lblPicEmail: 'Email Liên hệ',
    lblBankName: 'Tên Ngân hàng', lblAccountNo: 'Số Tài khoản', lblCurrency: 'Tiền tệ Chính', lblPaymentTerms: 'ĐK Thanh toán Mặc định',
    lblBizLicense: 'Tải lên Giấy phép Kinh doanh', lblNote: 'Ghi chú / Lưu ý',
    phCompName: 'VD: IUES Global', phRegNo: 'VD: 880-87-01274', phCeo: 'VD: Nguyen Van A',
    phAddress: 'VD: Trung tâm R&D Hà Nội',
    btnReset: 'Làm mới', btnSubmit: 'Đăng ký Đối tác',
    alertReq: 'Vui lòng điền vào tất cả các trường bắt buộc (*).', alertSuccess: 'Đối tác mới đã được đăng ký thành công!'
  }
};

export default function PartnerRegistration({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [formData, setFormData] = useState({
    partnerType: 'Customer',
    compName: '', regNo: '', ceoName: '',
    address: '', picName: '', picPhone: '', picEmail: '',
    bankName: '', accountNo: '', currency: 'VND', paymentTerms: '',
    note: ''
  });

  const [bizLicenseFile, setBizLicenseFile] = useState<File | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setFormData({
      partnerType: 'Customer',
      compName: '', regNo: '', ceoName: '',
      address: '', picName: '', picPhone: '', picEmail: '',
      bankName: '', accountNo: '', currency: 'VND', paymentTerms: '',
      note: ''
    });
    setBizLicenseFile(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.compName || !formData.regNo || !formData.ceoName || !formData.address) {
      return alert(t.alertReq);
    }
    alert(t.alertSuccess);
    handleReset();
  };

  return (
    // 💡 화면 내 스크롤 제거: h-full, overflow-hidden 등을 없애고 높이가 자연스럽게 늘어나게 처리
    <div className="w-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px]">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Building2 size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      {/* Form Content Area (화면 스크롤을 따름) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
        <form onSubmit={handleSubmit}>
          
          <div className="p-6 lg:p-10 bg-slate-50/50 space-y-8 rounded-t-2xl">
            <div className="max-w-4xl mx-auto space-y-8">
              
              {/* SECTION 1: 거래처 기본 정보 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white">
                  <FileText size={18} className="text-indigo-400"/>
                  <h2 className="text-sm font-black tracking-widest">{t.secBasic}</h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblType}</label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      {[
                        { val: 'Customer', label: t.typeCustomer },
                        { val: 'Vendor', label: t.typeVendor },
                        { val: 'Both', label: t.typeBoth }
                      ].map((type) => (
                        <label key={type.val} className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all font-bold text-sm ${formData.partnerType === type.val ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm' : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'}`}>
                          <input type="radio" name="partnerType" value={type.val} checked={formData.partnerType === type.val} onChange={(e) => handleInputChange('partnerType', e.target.value)} className="hidden" />
                          {type.label}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase">{t.lblCompName}</label>
                    <input type="text" value={formData.compName} onChange={e=>handleInputChange('compName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" placeholder={t.phCompName} autoFocus />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase flex items-center gap-1"><Hash size={14}/> {t.lblRegNo}</label>
                    <input type="text" value={formData.regNo} onChange={e=>handleInputChange('regNo', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" placeholder={t.phRegNo} />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase flex items-center gap-1"><UserCircle size={14}/> {t.lblCeo}</label>
                    <input type="text" value={formData.ceoName} onChange={e=>handleInputChange('ceoName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" placeholder={t.phCeo} />
                  </div>
                </div>
              </div>

              {/* SECTION 2: 연락처 및 소재지 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white">
                  <MapPin size={18} className="text-amber-400"/>
                  <h2 className="text-sm font-black tracking-widest">{t.secContact}</h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase">{t.lblAddress}</label>
                    <input type="text" value={formData.address} onChange={e=>handleInputChange('address', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" placeholder={t.phAddress} />
                  </div>
                  <div className="md:col-span-2 border-t border-slate-100 pt-4 mt-2">
                    <p className="text-xs font-black text-slate-400 mb-4 uppercase">담당자 정보 (Point of Contact)</p>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase flex items-center gap-1"><UserCircle size={14}/> {t.lblPicName}</label>
                    <input type="text" value={formData.picName} onChange={e=>handleInputChange('picName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase flex items-center gap-1"><Phone size={14}/> {t.lblPicPhone}</label>
                    <input type="text" value={formData.picPhone} onChange={e=>handleInputChange('picPhone', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase flex items-center gap-1"><Mail size={14}/> {t.lblPicEmail}</label>
                    <input type="email" value={formData.picEmail} onChange={e=>handleInputChange('picEmail', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
                  </div>
                </div>
              </div>

              {/* SECTION 3: 결제 및 금융 정보 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white">
                  <CreditCard size={18} className="text-emerald-400"/>
                  <h2 className="text-sm font-black tracking-widest">{t.secFinance}</h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblBankName}</label>
                    <input type="text" value={formData.bankName} onChange={e=>handleInputChange('bankName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblAccountNo}</label>
                    <input type="text" value={formData.accountNo} onChange={e=>handleInputChange('accountNo', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblCurrency}</label>
                    <select value={formData.currency} onChange={e=>handleInputChange('currency', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-black text-indigo-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all appearance-none cursor-pointer">
                      <option value="KRW">KRW (대한민국 원)</option>
                      <option value="VND">VND (베트남 동)</option>
                      <option value="USD">USD (미국 달러)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblPaymentTerms}</label>
                    <input type="text" value={formData.paymentTerms} onChange={e=>handleInputChange('paymentTerms', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" />
                  </div>
                </div>
              </div>

              {/* SECTION 4: 첨부파일 및 비고 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white">
                  <AlignLeft size={18} className="text-rose-400"/>
                  <h2 className="text-sm font-black tracking-widest">{t.secMisc}</h2>
                </div>
                <div className="p-6 grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblBizLicense}</label>
                    <div className="relative">
                      <input type="file" id="license-file" className="hidden" accept="image/*,.pdf" onChange={(e) => setBizLicenseFile(e.target.files?.[0] || null)} />
                      <label htmlFor="license-file" className="w-full px-4 py-4 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors">
                        <span className={`text-sm font-bold truncate ${bizLicenseFile ? 'text-indigo-700' : 'text-slate-400'}`}>
                          {bizLicenseFile ? bizLicenseFile.name : '클릭하여 사업자등록증 사본을 업로드하세요.'}
                        </span>
                        <div className="px-3 py-1.5 bg-white border border-slate-200 rounded shadow-sm text-xs font-black text-slate-600 flex items-center gap-1.5">
                          <UploadCloud size={14}/> 찾아보기
                        </div>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblNote}</label>
                    <textarea rows={4} value={formData.note} onChange={e=>handleInputChange('note', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all resize-none" placeholder="특이사항이나 비고를 입력하세요."></textarea>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Action Footer */}
          <div className="bg-white border-t border-slate-200 p-4 lg:px-8 flex justify-between items-center shadow-[0_-4px_10px_rgba(0,0,0,0.02)] rounded-b-2xl">
            <button type="button" onClick={handleReset} className="flex items-center gap-2 px-5 py-3.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors">
              <RotateCcw size={16}/> <span className="hidden sm:inline">{t.btnReset}</span>
            </button>
            <button type="submit" className="flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white font-black rounded-xl hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
              <Send size={18}/> {t.btnSubmit}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}