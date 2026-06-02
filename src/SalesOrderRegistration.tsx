import { useState, useMemo } from 'react';
import { 
  FileSignature, Building2, Calendar, DollarSign, 
  ListChecks, Paperclip, Save, RotateCcw, Plus, Trash2, 
  Hash, CreditCard, AlignLeft, Send, FileDown, UploadCloud
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '신규 수주 계약 등록', desc: '고객사로부터 접수된 공식 수주(PO) 및 계약 정보를 시스템에 등록합니다.',
    secBasic: '계약 기본 정보', secPayment: '금액 및 결제 조건', secItems: '수주 품목 내역', secMisc: '계약서 첨부 및 비고',
    lblCustomer: '고객사명 *', lblProject: '프로젝트명 *', lblPoNo: '고객사 PO 번호', lblCurrency: '계약 통화',
    lblOrderDate: '수주 일자 *', lblDueDate: '납기 요구일 *', 
    lblTotalAmount: '총 계약 금액 (자동계산)', lblPaymentTerms: '결제 조건 (Payment Terms)',
    phCustomer: '예: 하노이 R&D 센터', phProject: '예: 신축 사옥 스마트 외벽 공사', phPoNo: '예: PO-2026-0529',
    phPayment: '예: 선급금 30%, 중도금 50%, 잔금 20%',
    colProduct: '품목명 및 규격', colQty: '수량', colPrice: '단가', colTotal: '금액',
    btnAddItem: '품목 추가', btnDownloadTemplate: '표준 계약서 다운로드', btnUploadTemplate: '표준 양식 업로드',
    lblUpload1: '날인된 계약서 원본 업로드',
    txtUpload1: '날인된 계약서 원본(PDF/Word)',
    lblNote: '특이사항 / 비고',
    btnReset: '입력 초기화', btnSubmit: '수주 계약 등록',
    alertReq: '필수 항목(*)을 모두 입력해주세요.', alertItems: '최소 1개 이상의 품목을 추가해야 합니다.', alertSuccess: '신규 수주 계약이 성공적으로 등록되었습니다!'
  },
  EN: { 
    title: 'New Sales Order Registration', desc: 'Register official Purchase Orders (PO) and contract details into the system.',
    secBasic: 'Basic Contract Info', secPayment: 'Financial & Payment Terms', secItems: 'Order Items', secMisc: 'Contract Attachments & Notes',
    lblCustomer: 'Customer Name *', lblProject: 'Project Name *', lblPoNo: 'Customer PO No.', lblCurrency: 'Currency',
    lblOrderDate: 'Order Date *', lblDueDate: 'Due Date *', 
    lblTotalAmount: 'Total Contract Amount (Auto)', lblPaymentTerms: 'Payment Terms',
    phCustomer: 'e.g., Hanoi R&D Center', phProject: 'e.g., Smart Facade Construction', phPoNo: 'e.g., PO-2026-0529',
    phPayment: 'e.g., 30% Advance, 50% Progress, 20% Balance',
    colProduct: 'Product & Spec', colQty: 'Qty', colPrice: 'Unit Price', colTotal: 'Amount',
    btnAddItem: 'Add Item', btnDownloadTemplate: 'Download Standard Template', btnUploadTemplate: 'Upload Template',
    lblUpload1: 'Upload Signed Contract',
    txtUpload1: 'Signed Contract (PDF/Word)',
    lblNote: 'Remarks / Notes',
    btnReset: 'Reset Form', btnSubmit: 'Register Sales Order',
    alertReq: 'Please fill in all required fields (*).', alertItems: 'You must add at least one item.', alertSuccess: 'New Sales Order has been successfully registered!'
  },
  VN: { 
    title: 'Đăng ký Hợp đồng Bán hàng Mới', desc: 'Đăng ký Đơn đặt hàng (PO) chính thức và chi tiết hợp đồng vào hệ thống.',
    secBasic: 'Thông tin cơ bản', secPayment: 'Tài chính & Thanh toán', secItems: 'Chi tiết Hạng mục', secMisc: 'Đính kèm Hợp đồng & Ghi chú',
    lblCustomer: 'Tên Khách hàng *', lblProject: 'Tên Dự án *', lblPoNo: 'Số PO của KH', lblCurrency: 'Tiền tệ',
    lblOrderDate: 'Ngày đặt hàng *', lblDueDate: 'Ngày giao hàng *', 
    lblTotalAmount: 'Tổng giá trị Hợp đồng (Tự động)', lblPaymentTerms: 'Điều khoản Thanh toán',
    phCustomer: 'VD: Trung tâm R&D Hà Nội', phProject: 'VD: Thi công mặt dựng thông minh', phPoNo: 'VD: PO-2026-0529',
    phPayment: 'VD: Tạm ứng 30%, Tiến độ 50%, Còn lại 20%',
    colProduct: 'Sản phẩm & Quy cách', colQty: 'SL', colPrice: 'Đơn giá', colTotal: 'Thành tiền',
    btnAddItem: 'Thêm hạng mục', btnDownloadTemplate: 'Tải xuống Mẫu Hợp đồng', btnUploadTemplate: 'Tải lên Mẫu Hợp đồng',
    lblUpload1: 'Tải lên Hợp đồng đã ký',
    txtUpload1: 'Hợp đồng đã ký (PDF/Word)',
    lblNote: 'Ghi chú / Lưu ý',
    btnReset: 'Làm mới', btnSubmit: 'Đăng ký Hợp đồng',
    alertReq: 'Vui lòng điền vào tất cả các trường bắt buộc (*).', alertItems: 'Bạn phải thêm ít nhất một hạng mục.', alertSuccess: 'Hợp đồng bán hàng mới đã được đăng ký thành công!'
  }
};

interface OrderItem { id: string; name: string; qty: number; unitPrice: number; }

export default function SalesOrderRegistration({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [formData, setFormData] = useState({
    customer: '', project: '', poNo: '', currency: 'VND',
    orderDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    paymentTerms: '', note: ''
  });

  const [items, setItems] = useState<OrderItem[]>([
    { id: '1', name: '', qty: 1, unitPrice: 0 }
  ]);

  const [contractFile, setContractFile] = useState<File | null>(null);
  const [annexFile, setAnnexFile] = useState<File | null>(null); // 상단 양식 업로드용

  const formatMoney = (val: number) => {
    if (formData.currency === 'USD') return `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (formData.currency === 'VND') return `${Math.round(val).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  const calcTotalAmount = useMemo(() => {
    return items.reduce((sum, item) => sum + (item.qty * item.unitPrice), 0);
  }, [items]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addItem = () => setItems([...items, { id: Math.random().toString(), name: '', qty: 1, unitPrice: 0 }]);
  const removeItem = (id: string) => setItems(items.filter(item => item.id !== id));
  const updateItem = (id: string, field: keyof OrderItem, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleReset = () => {
    setFormData({
      customer: '', project: '', poNo: '', currency: 'VND',
      orderDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      paymentTerms: '', note: ''
    });
    setItems([{ id: '1', name: '', qty: 1, unitPrice: 0 }]);
    setContractFile(null);
    setAnnexFile(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customer || !formData.project || !formData.orderDate || !formData.dueDate) {
      return alert(t.alertReq);
    }
    if (items.length === 0 || !items[0].name) {
      return alert(t.alertItems);
    }
    alert(t.alertSuccess);
    handleReset();
  };

  const handleDownloadTemplate = () => {
    const templateContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>IUES 협력업체 물품 공급 계약서</title>
        <style>
          body { font-family: 'Malgun Gothic', sans-serif; line-height: 1.6; padding: 40px; color: #333; }
          h1 { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; }
          h2 { border-left: 4px solid #1e40af; padding-left: 10px; margin-top: 30px; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th, td { border: 1px solid #ccc; padding: 10px; text-align: left; }
          th { background-color: #f1f5f9; }
          .section { margin-bottom: 40px; }
          .signature-box { display: flex; justify-content: space-between; margin-top: 50px; }
          .signature-box div { width: 45%; }
        </style>
      </head>
      <body>
        <h1>IUES 협력업체 물품 공급 계약서</h1>
        <p style="text-align: right;">(Hợp đồng cung cấp hàng hóa với đối tác của IUES)</p>
        
        <div class="section">
          <h2>[계약 전문]</h2>
          <table>
            <tr>
              <th rowspan="4" style="width:15%">발주자</th>
              <th>상호</th>
              <td colspan="3">Integradnc., Inc (주식회사 인테그라디앤씨)</td>
            </tr>
            <tr>
              <th>사업자번호</th>
              <td colspan="3">880-87-01274</td>
            </tr>
            <tr>
              <th>주소</th>
              <td colspan="3">경기도 안산시 상록구 한양대학로 55, 에리카 컨벤션센터 703호</td>
            </tr>
            <tr>
              <th>대표이사</th>
              <td colspan="3">KOH BRIAN BAEWON</td>
            </tr>
            <tr>
              <th rowspan="4">공급자</th>
              <th>상호</th>
              <td colspan="3"></td>
            </tr>
            <tr>
              <th>사업자번호</th>
              <td colspan="3"></td>
            </tr>
            <tr>
              <th>주소</th>
              <td colspan="3"></td>
            </tr>
            <tr>
              <th>대표이사</th>
              <td colspan="3"></td>
            </tr>
          </table>
          
          <table>
            <tr>
              <th>계약명</th>
              <td>IUES 협력업체 물품 공급 계약서 (세부사항은 별첨)</td>
            </tr>
            <tr>
              <th>계약금액</th>
              <td>USD (공급가액: USD / 부가세: USD)</td>
            </tr>
            <tr>
              <th>지불조건</th>
              <td>선금 30% / 중도금 40% / 잔금 30%</td>
            </tr>
            <tr>
              <th>계약기간</th>
              <td>2026. . . ~ 2026. . .</td>
            </tr>
          </table>
          <p>상호 계약자는 본 계약을 준수하고 신의에 따라 성실히 의무를 이행할 것을 확약한다. 본 계약의 체결사실 및 계약내용을 증명하기 위하여 이 계약서를 2통 작성하여 계약 당사자가 각각 서명 또는 기명날인한 후 각자 1통씩 보관한다.</p>
        </div>

        <div class="section">
          <h2>[기본계약서]</h2>
          <p><strong>제1조 목적</strong><br/>본 계약의 목적은 "발주자"가 수행하는 프로젝트에 적용되는 IUES의 소재 및 부품 공급에 대한 “공급자”와 계약내용에 따라 그 기본 조건과 절차를 규정하는 데 있다.</p>
          <p><strong>제3조 계약 범위</strong><br/>본 계약은 기본계약서, 부속서 1(IUES 공급계약서), 부속서 2(세부사양서), 부속서 3(품질보증계약서), 부속서 4(중간검사 체크리스트), 부속서 5(최종검사 체크리스트)로 구성된다.</p>
          <p><strong>제4조 준거법 및 규정준수</strong><br/>본 계약의 물품매매에 관한 사항은 국제물품매매계약에 관한 유엔 협약(CISG)이 적용되는 범위에서 우선 적용하고, CISG가 규정하지 않는 사항은 대한민국 법을 보충 준거법으로 한다. 베트남 내 인증 등 강행규정은 해당 이행 범위에서 별도로 준수하여야 한다.</p>
          <p><strong>제12조 대금 지급 조건</strong><br/>계약서 날인일로부터 14일 이내 선급금 30%, 발주일로부터 3개월 이내 실시하는 중간 검사 합격 후 14일 이내 중도금 40%, 납품 완료 및 검수 확인서 발급일로부터 14일 이내 잔금 30% 지급.</p>
          <p><strong>제20조 변경관리</strong><br/>사양, 수량, 납품일정 등의 변경은 서면 승인 후 효력이 발생한다.</p>
        </div>

        <div class="section">
          <h2>[부속서 1] IUES 공급계약</h2>
          <p>“공급자”는 “발주자”로부터 제공받은 도면에 따라 제품을 제작하여 “발주자”가 지정한 장소에 인도한다. “공급자”는 QCVN 16:2023/BXD 및 QCVN06:2022/BXD 규정에 따른 인증 및 시험성적서를 제출해야 한다.</p>
        </div>

        <div class="section">
          <h2>[부속서 2] 물품 세부 사양서</h2>
          <p><strong>Steel 기재:</strong> Al-Zn 합금 도금 강판 (AZ150), 0.8mm 이상.<br/>
          <strong>Rock Wool:</strong> 밀도 100kg/m³ 이상, 불연재료 인증.</p>
        </div>

        <div class="signature-box">
          <div>
            <h3>발주자</h3>
            <p>상호: 주식회사 인테그라디앤씨</p>
            <p>주소: 경기도 안산시 상록구 한양대학로 55, 703호</p>
            <p>대표이사: KOH BRIAN BAEWON (서명)</p>
          </div>
          <div>
            <h3>공급자</h3>
            <p>상호: _________________</p>
            <p>주소: _________________</p>
            <p>대표이사: _________________ (서명)</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([templateContent], { type: 'text/html;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `IUES_물품공급계약서_양식_${new Date().toISOString().split('T')[0]}.html`;
    link.click();
  };

  return (
    <div className="w-full min-h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px]">
      
      {/* 💡 Header: 표준 양식 다운로드 및 아이콘 업로드 통합 영역 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><FileSignature size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        
        {/* 양식 다운로드 및 업로드 툴바 */}
        <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2 w-full sm:w-auto">
          {/* 업로드된 파일명 피드백 (선택 시 표시됨) */}
          {annexFile && (
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-2 rounded-xl border border-indigo-200 max-w-[200px] truncate shadow-sm">
              <Paperclip size={12} className="inline mr-1"/>{annexFile.name}
            </span>
          )}
          
          <div className="flex gap-2">
            {/* 표준 양식 다운로드 버튼 */}
            <button type="button" onClick={handleDownloadTemplate} className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl text-sm font-black transition-colors border border-indigo-200 shadow-sm whitespace-nowrap">
              <FileDown size={16}/> <span className="hidden sm:inline">{t.btnDownloadTemplate}</span>
            </button>

            {/* 💡 아이콘 형태의 표준 양식 업로드 버튼 */}
            <div className="relative">
              <input type="file" id="template-upload" className="hidden" accept=".pdf,.xlsx,.docx,.html" onChange={(e) => setAnnexFile(e.target.files?.[0] || null)} />
              <label htmlFor="template-upload" title={t.btnUploadTemplate} className="flex items-center justify-center p-2.5 bg-white text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors border border-indigo-200 shadow-sm cursor-pointer hover:shadow-md">
                <UploadCloud size={20}/>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Form Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
        <form onSubmit={handleSubmit} className="flex flex-col">
          
          <div className="p-6 lg:p-10 bg-slate-50/50 space-y-8 rounded-t-2xl">
            <div className="max-w-5xl mx-auto space-y-8">
              
              {/* SECTION 1: 기본 정보 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white">
                  <Building2 size={18} className="text-blue-400"/>
                  <h2 className="text-sm font-black tracking-widest">{t.secBasic}</h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase">{t.lblCustomer}</label>
                    <input type="text" value={formData.customer} onChange={e=>handleInputChange('customer', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder={t.phCustomer} autoFocus />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase">{t.lblProject}</label>
                    <input type="text" value={formData.project} onChange={e=>handleInputChange('project', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder={t.phProject} />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase flex items-center gap-1"><Hash size={14}/> {t.lblPoNo}</label>
                    <input type="text" value={formData.poNo} onChange={e=>handleInputChange('poNo', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder={t.phPoNo} />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase flex items-center gap-1"><Calendar size={14}/> {t.lblOrderDate}</label>
                    <input type="date" value={formData.orderDate} onChange={e=>handleInputChange('orderDate', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-rose-500 mb-2 uppercase flex items-center gap-1"><Calendar size={14}/> {t.lblDueDate}</label>
                    <input type="date" value={formData.dueDate} onChange={e=>handleInputChange('dueDate', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" />
                  </div>
                </div>
              </div>

              {/* SECTION 2: 금액 및 결제 조건 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white">
                  <CreditCard size={18} className="text-emerald-400"/>
                  <h2 className="text-sm font-black tracking-widest">{t.secPayment}</h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase flex items-center gap-1"><DollarSign size={14}/> {t.lblCurrency}</label>
                    <select value={formData.currency} onChange={e=>handleInputChange('currency', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-black text-blue-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all appearance-none cursor-pointer">
                      <option value="KRW">KRW (대한민국 원)</option>
                      <option value="VND">VND (베트남 동)</option>
                      <option value="USD">USD (미국 달러)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase flex items-center gap-1"><DollarSign size={14}/> {t.lblTotalAmount}</label>
                    <div className="w-full px-4 py-3 bg-emerald-50/50 border border-emerald-200 rounded-xl font-black text-emerald-700 text-right cursor-not-allowed">
                      {formatMoney(calcTotalAmount)}
                    </div>
                  </div>
                  <div className="md:col-span-3">
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblPaymentTerms}</label>
                    <input type="text" value={formData.paymentTerms} onChange={e=>handleInputChange('paymentTerms', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all" placeholder={t.phPayment} />
                  </div>
                </div>
              </div>

              {/* SECTION 3: 수주 품목 내역 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-slate-800 px-6 py-4 flex justify-between items-center text-white shrink-0">
                  <h2 className="text-sm font-black tracking-widest flex items-center gap-2"><ListChecks size={18} className="text-amber-400"/> {t.secItems}</h2>
                  <button type="button" onClick={addItem} className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">
                    <Plus size={14}/> {t.btnAddItem}
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead className="bg-slate-50 border-b-2 border-slate-200 text-xs font-black text-slate-500 uppercase tracking-wider">
                      <tr>
                        <th className="p-4 w-12 text-center">No</th>
                        <th className="p-4">{t.colProduct}</th>
                        <th className="p-4 w-24 text-center">{t.colQty}</th>
                        <th className="p-4 w-40 text-right">{t.colPrice}</th>
                        <th className="p-4 w-44 text-right">{t.colTotal} ({formData.currency})</th>
                        <th className="p-4 w-12 text-center"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {items.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="p-4 text-center font-bold text-slate-400">{idx + 1}</td>
                          <td className="p-2">
                            <input type="text" value={item.name} onChange={e=>updateItem(item.id, 'name', e.target.value)} className="w-full p-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-blue-500 rounded font-bold text-sm text-slate-800 focus:bg-white outline-none transition-all" placeholder="품목명 입력" />
                          </td>
                          <td className="p-2">
                            <input type="number" min="1" value={item.qty || ''} onChange={e=>updateItem(item.id, 'qty', Number(e.target.value))} className="w-full p-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-blue-500 rounded font-bold text-sm text-slate-800 focus:bg-white outline-none text-center transition-all" />
                          </td>
                          <td className="p-2">
                            <input type="number" min="0" value={item.unitPrice || ''} onChange={e=>updateItem(item.id, 'unitPrice', Number(e.target.value))} className="w-full p-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-blue-500 rounded font-bold text-sm text-slate-800 focus:bg-white outline-none text-right transition-all" />
                          </td>
                          <td className="p-4 text-right font-black text-slate-800">
                            {formatMoney(item.qty * item.unitPrice)}
                          </td>
                          <td className="p-2 text-center">
                            <button type="button" onClick={()=>removeItem(item.id)} className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded transition-colors opacity-0 group-hover:opacity-100">
                              <Trash2 size={16}/>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 💡 SECTION 4: 계약서 원본 첨부 및 비고 */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2 text-white">
                  <AlignLeft size={18} className="text-rose-400"/>
                  <h2 className="text-sm font-black tracking-widest">{t.secMisc}</h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* 1. 계약서(원본) 업로드 */}
                  <div className="space-y-3">
                    <label className="block text-xs font-black text-slate-500 uppercase">{t.lblUpload1}</label>
                    <div className="relative">
                      <input type="file" id="contract-file" className="hidden" accept=".pdf,.doc,.docx" onChange={(e) => setContractFile(e.target.files?.[0] || null)} />
                      <label htmlFor="contract-file" className="w-full px-4 py-4 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors">
                        <span className={`text-sm font-bold truncate ${contractFile ? 'text-blue-700' : 'text-slate-400'}`}>
                          {contractFile ? contractFile.name : t.txtUpload1}
                        </span>
                        <div className="px-3 py-1.5 bg-white border border-slate-200 rounded shadow-sm text-xs font-black text-slate-600 flex items-center gap-1.5">
                          <Paperclip size={14}/> 선택
                        </div>
                      </label>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="block text-xs font-black text-slate-500 mb-2 uppercase">{t.lblNote}</label>
                    <textarea rows={3} value={formData.note} onChange={e=>handleInputChange('note', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none" placeholder="특이사항이나 비고를 입력하세요."></textarea>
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
            <button type="submit" className="flex items-center gap-2 px-8 py-3.5 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
              <Send size={18}/> {t.btnSubmit}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}