import React, { useState, useMemo } from 'react';
import { 
  Users, Search, Download, UserPlus, Building, 
  Briefcase, Mail, Phone, Calendar, 
  FileText, ShieldCheck, X, Printer, Save,
  Wallet, BadgeDollarSign, Landmark, CreditCard
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '인사 관리 마스터 (HR & Payroll)', desc: '임직원의 마스터 데이터, 근로 계약, 급여 책정 및 계좌 정보를 총괄 관리합니다.',
    searchPlaceholder: '사원명, 사번 또는 부서 검색',
    btnExport: '인사 마스터 다운로드', btnAddEmp: '신규 사원 등록',
    emptyTitle: '좌측에서 임직원을 선택해주세요', emptyDesc: '목록에서 임직원을 선택하시면 상세 마스터 데이터 및 급여 정보를 수정할 수 있습니다.',
    summaryTotal: '총 등록 인원', summaryPayroll: '당월 예상 급여 총액', summaryContract: '계약 만료 예정 (30일내)',
    statusActive: '재직중', statusLeave: '휴직', statusResigned: '퇴사',
    tabProfile: '기본 프로필', tabPayroll: '계약 및 급여 (Payroll)', tabDocs: '인사 서류',
    lblEmpNo: '사번', lblDept: '소속 부서', lblRole: '직책/직무', lblJoinDate: '입사일',
    lblEmail: '이메일', lblPhone: '연락처', lblAddress: '거주지 주소',
    lblContractType: '계약 형태', lblBaseSalary: '기본급 (Base Salary)', lblBank: '급여 은행', lblAccount: '계좌 번호',
    btnSave: '변경사항 저장',
    alertSave: '인사 마스터 정보가 성공적으로 저장되었습니다.'
  },
  EN: { 
    title: 'HR & Payroll Master', desc: 'Manage master data, employment contracts, payroll setup, and bank info for all employees.',
    searchPlaceholder: 'Search name, ID, or department',
    btnExport: 'Export Master Data', btnAddEmp: 'Add Employee',
    emptyTitle: 'Please select an employee', emptyDesc: 'Select an employee from the list to edit detailed master data and payroll info.',
    summaryTotal: 'Total Registered', summaryPayroll: 'Est. Monthly Payroll', summaryContract: 'Contract Expiring (30 days)',
    statusActive: 'Active', statusLeave: 'On Leave', statusResigned: 'Resigned',
    tabProfile: 'Basic Profile', tabPayroll: 'Contract & Payroll', tabDocs: 'HR Documents',
    lblEmpNo: 'Emp ID', lblDept: 'Department', lblRole: 'Role / Position', lblJoinDate: 'Join Date',
    lblEmail: 'Email', lblPhone: 'Phone', lblAddress: 'Home Address',
    lblContractType: 'Contract Type', lblBaseSalary: 'Base Salary', lblBank: 'Payroll Bank', lblAccount: 'Account No.',
    btnSave: 'Save Changes',
    alertSave: 'HR Master information has been successfully saved.'
  },
  VN: { 
    title: 'Quản lý Hồ sơ & Lương', desc: 'Quản lý dữ liệu gốc, hợp đồng lao động, thiết lập lương và thông tin ngân hàng cho tất cả nhân viên.',
    searchPlaceholder: 'Tìm tên, mã NV hoặc phòng ban',
    btnExport: 'Xuất Dữ liệu Gốc', btnAddEmp: 'Thêm Nhân viên',
    emptyTitle: 'Vui lòng chọn một nhân viên', emptyDesc: 'Chọn nhân viên từ danh sách để chỉnh sửa chi tiết hồ sơ gốc và thông tin lương.',
    summaryTotal: 'Tổng Đăng ký', summaryPayroll: 'Dự kiến Quỹ lương', summaryContract: 'Hết hạn HĐ (30 ngày)',
    statusActive: 'Đang làm', statusLeave: 'Nghỉ phép', statusResigned: 'Đã nghỉ',
    tabProfile: 'Hồ sơ Cơ bản', tabPayroll: 'Hợp đồng & Lương', tabDocs: 'Tài liệu NS',
    lblEmpNo: 'Mã NV', lblDept: 'Phòng ban', lblRole: 'Vai trò / Chức vụ', lblJoinDate: 'Ngày vào',
    lblEmail: 'Email', lblPhone: 'Điện thoại', lblAddress: 'Địa chỉ',
    lblContractType: 'Loại Hợp đồng', lblBaseSalary: 'Lương Cơ bản', lblBank: 'Ngân hàng', lblAccount: 'Số Tài khoản',
    btnSave: 'Lưu thay đổi',
    alertSave: 'Thông tin Hồ sơ Nhân sự đã được lưu thành công.'
  }
};

type EmpStatus = '재직중' | '휴직' | '퇴사';

interface EmployeeMaster {
  id: string;
  name: string;
  dept: string;
  role: string;
  status: EmpStatus;
  joinDate: string;
  email: string;
  phone: string;
  address: string;
  contractType: string;
  baseSalary: number;
  currency: string;
  bankName: string;
  accountNo: string;
}

const mockEmployees: EmployeeMaster[] = [
  { id: 'EMP-26001', name: 'Nguyen Van A', dept: '생산부 (Production)', role: '라인 반장 (Line Leader)', status: '재직중', joinDate: '2026-01-15', email: 'nva@company.com', phone: '090-1234-5678', address: '하노이시 호안끼엠구', contractType: '정규직 (Full-time)', baseSalary: 15000000, currency: 'VND', bankName: 'Vietcombank', accountNo: '0011001234567' },
  { id: 'EMP-21045', name: '김팀장 (Kim)', dept: '해외영업본부 (Sales)', role: '팀장 (Manager)', status: '재직중', joinDate: '2021-03-02', email: 'kim.manager@company.com', phone: '010-9876-5432', address: '경기도 안산시 단원구', contractType: '정규직 (Full-time)', baseSalary: 5500000, currency: 'KRW', bankName: '신한은행', accountNo: '110-123-456789' },
  { id: 'EMP-25088', name: 'Le Thi B', dept: '품질관리부 (QC)', role: '검사원 (Inspector)', status: '휴직', joinDate: '2025-08-10', email: 'ltb.qc@company.com', phone: '091-8765-4321', address: '박닌성 옌퐁산단 인근', contractType: '계약직 (Contract)', baseSalary: 12000000, currency: 'VND', bankName: 'BIDV', accountNo: '12345678901' },
];

export default function HRManagement({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [employees, setEmployees] = useState<EmployeeMaster[]>(mockEmployees);
  const [selectedEmp, setSelectedEmp] = useState<EmployeeMaster | null>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'payroll' | 'docs'>('profile');

  // Form State for editing
  const [formData, setFormData] = useState<EmployeeMaster | null>(null);

  const handleSelectEmp = (emp: EmployeeMaster) => {
    setSelectedEmp(emp);
    setFormData({ ...emp }); // Deep copy for editing
    setActiveTab('profile');
  };

  const filteredData = useMemo(() => {
    return employees.filter(emp => 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.dept.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, employees]);

  const handleSave = () => {
    if (formData) {
      setEmployees(employees.map(e => e.id === formData.id ? formData : e));
      setSelectedEmp(formData);
      alert(t.alertSave);
    }
  };

  const formatMoney = (val: number, currency: string) => {
    if (currency === 'USD') return `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (currency === 'VND') return `${Math.round(val).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Users size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={16}/> {t.btnExport}
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <UserPlus size={16}/> {t.btnAddEmp}
          </button>
        </div>
      </div>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.summaryTotal}</p>
            <p className="text-3xl font-black text-slate-800 mt-2">{employees.length} <span className="text-sm font-bold text-slate-500">명</span></p>
          </div>
          <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600"><Users size={28}/></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-emerald-600 uppercase tracking-widest">{t.summaryPayroll}</p>
            <p className="text-3xl font-black text-emerald-700 mt-2">108.5 <span className="text-sm font-bold text-emerald-500">Mil KRW</span></p>
          </div>
          <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600"><Wallet size={28}/></div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-rose-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-rose-600 uppercase tracking-widest">{t.summaryContract}</p>
            <p className="text-3xl font-black text-rose-700 mt-2">1 <span className="text-sm font-bold text-rose-500">명</span></p>
          </div>
          <div className="w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center text-rose-600"><FileText size={28}/></div>
        </div>
      </div>

      {/* Main Content Area (전체 화면 스크롤 기반 Split Layout) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0 mt-2 flex-1">
        
        {/* Left Side: 사원 목록 */}
        <div className={`md:w-[380px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedEmp ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-5 bg-slate-50 border-b border-slate-100 rounded-tl-2xl md:sticky md:top-0 md:z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-4 space-y-3 bg-slate-50/50 h-full">
            {filteredData.map(emp => {
              const isActive = emp.status === '재직중';
              const isLeave = emp.status === '휴직';
              const statusColor = isActive ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : isLeave ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-rose-100 text-rose-700 border-rose-200';
              const statusText = isActive ? t.statusActive : isLeave ? t.statusLeave : t.statusResigned;
              
              return (
                <div 
                  key={emp.id} 
                  onClick={() => handleSelectEmp(emp)} 
                  className={`p-5 rounded-2xl cursor-pointer transition-all border ${selectedEmp?.id === emp.id ? 'shadow-md ring-2 ring-indigo-500/30 border-indigo-300 bg-white' : 'hover:border-indigo-300 shadow-sm bg-white border-slate-200'}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-black tracking-widest text-slate-400">{emp.id}</span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${statusColor}`}>{statusText}</span>
                  </div>
                  <p className="text-lg font-black text-slate-900 truncate mt-1">{emp.name}</p>
                  <div className="mt-4 flex justify-between items-center text-xs font-bold text-slate-500">
                    <span className="flex items-center gap-1.5 truncate pr-2"><Building size={14} className="text-slate-400 shrink-0"/> {emp.dept}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 마스터 데이터 편집 뷰 */}
        <div className={`flex-1 flex flex-col bg-slate-50 print:bg-white print:overflow-visible rounded-r-2xl ${!selectedEmp ? 'hidden md:flex' : 'flex'}`}>
          {selectedEmp && formData ? (
            <div className="flex flex-col">
              
              {/* Detail Toolbar */}
              <div className="bg-slate-800 px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white shrink-0 print:hidden shadow-md md:rounded-tr-2xl md:sticky md:top-0 md:z-20">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <ShieldCheck size={22} className="shrink-0 text-indigo-400"/>
                  <h3 className="font-bold truncate text-lg">Master Data <span className="text-sm font-normal text-slate-400 ml-2">{formData.id}</span></h3>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button onClick={() => setSelectedEmp(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                  <button onClick={() => window.print()} className="flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm flex-1 sm:flex-none">
                    <Printer size={14}/> 인쇄
                  </button>
                  <button onClick={handleSave} className="flex items-center justify-center gap-1.5 px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs font-black transition-colors shadow-sm flex-1 sm:flex-none">
                    <Save size={14}/> {t.btnSave}
                  </button>
                </div>
              </div>

              {/* Detail Content (Scrollable) */}
              <div className="p-6 sm:p-10 flex flex-col gap-8 bg-white m-4 sm:m-8 rounded-2xl shadow-sm border border-slate-200 print:m-0 print:shadow-none print:border-none">
                
                {/* 헤더 및 상태 */}
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 border-b-2 border-slate-100 pb-8">
                  <div className="w-24 h-24 bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm shrink-0">
                    <span className="text-3xl font-black text-slate-400">{formData.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 text-center md:text-left w-full">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h1 className="text-3xl font-black text-slate-900">{formData.name}</h1>
                        <p className="text-sm font-bold text-slate-500 mt-1">{formData.role}</p>
                      </div>
                      <select 
                        value={formData.status} 
                        onChange={e => setFormData({...formData, status: e.target.value as EmpStatus})}
                        className={`text-sm font-black px-4 py-2 rounded-xl border outline-none cursor-pointer w-full md:w-auto text-center md:text-left
                          ${formData.status === '재직중' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 focus:ring-emerald-500' : 
                            formData.status === '휴직' ? 'bg-amber-50 text-amber-700 border-amber-200 focus:ring-amber-500' : 
                            'bg-rose-50 text-rose-700 border-rose-200 focus:ring-rose-500'}`}
                      >
                        <option value="재직중">{t.statusActive}</option>
                        <option value="휴직">{t.statusLeave}</option>
                        <option value="퇴사">{t.statusResigned}</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 탭 네비게이션 */}
                <div className="flex gap-2 border-b border-slate-200 overflow-x-auto scrollbar-hide pb-2">
                  <button onClick={() => setActiveTab('profile')} className={`px-5 py-2.5 text-sm font-black rounded-xl transition-colors whitespace-nowrap ${activeTab === 'profile' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-100'}`}>{t.tabProfile}</button>
                  <button onClick={() => setActiveTab('payroll')} className={`px-5 py-2.5 text-sm font-black rounded-xl transition-colors whitespace-nowrap ${activeTab === 'payroll' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-100'}`}>{t.tabPayroll}</button>
                  <button onClick={() => setActiveTab('docs')} className={`px-5 py-2.5 text-sm font-black rounded-xl transition-colors whitespace-nowrap ${activeTab === 'docs' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-100'}`}>{t.tabDocs}</button>
                </div>

                {/* 탭 내용: 프로필 */}
                {activeTab === 'profile' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-2">
                    <div>
                      <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">{t.lblEmpNo}</label>
                      <input type="text" value={formData.id} readOnly className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-500 cursor-not-allowed" />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblDept}</label>
                      <input type="text" value={formData.dept} onChange={e => setFormData({...formData, dept: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblRole}</label>
                      <input type="text" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblJoinDate}</label>
                      <input type="date" value={formData.joinDate} onChange={e => setFormData({...formData, joinDate: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblPhone}</label>
                      <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblEmail}</label>
                      <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblAddress}</label>
                      <input type="text" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                    </div>
                  </div>
                )}

                {/* 탭 내용: 급여 및 계약 */}
                {activeTab === 'payroll' && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                    
                    {/* 계약 및 기본급 영역 */}
                    <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl">
                      <h4 className="text-sm font-black text-slate-800 flex items-center gap-2 mb-6"><BadgeDollarSign size={18} className="text-indigo-600"/> 계약 및 기준 급여</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblContractType}</label>
                          <select value={formData.contractType} onChange={e => setFormData({...formData, contractType: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 appearance-none">
                            <option>정규직 (Full-time)</option>
                            <option>계약직 (Contract)</option>
                            <option>일용직 (Daily Worker)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">Currency</label>
                          <select value={formData.currency} onChange={e => setFormData({...formData, currency: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 appearance-none">
                            <option value="KRW">KRW (대한민국 원)</option>
                            <option value="VND">VND (베트남 동)</option>
                            <option value="USD">USD (미국 달러)</option>
                          </select>
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblBaseSalary}</label>
                          <div className="relative">
                            <input type="number" value={formData.baseSalary} onChange={e => setFormData({...formData, baseSalary: Number(e.target.value)})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-black text-lg text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 pr-16" />
                            <div className="absolute right-4 top-3.5 text-slate-400 font-black">{formData.currency}</div>
                          </div>
                          <p className="text-xs font-bold text-slate-500 mt-2">환산 예상액: {formatMoney(formData.baseSalary, formData.currency)}</p>
                        </div>
                      </div>
                    </div>

                    {/* 급여 계좌 영역 */}
                    <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl">
                      <h4 className="text-sm font-black text-slate-800 flex items-center gap-2 mb-6"><Landmark size={18} className="text-indigo-600"/> 급여 이체 계좌 정보</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblBank}</label>
                          <input type="text" value={formData.bankName} onChange={e => setFormData({...formData, bankName: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        <div>
                          <label className="block text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">{t.lblAccount}</label>
                          <div className="relative">
                            <input type="text" value={formData.accountNo} onChange={e => setFormData({...formData, accountNo: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            <CreditCard size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* 탭 내용: 문서 */}
                {activeTab === 'docs' && (
                  <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 animate-in fade-in">
                    <FileText size={48} className="text-slate-300 mb-4"/>
                    <p className="text-sm font-bold text-slate-500">인사 관련 증빙 서류(이력서, 등본, 통장사본 등)를 드래그 앤 드롭으로 업로드하세요.</p>
                  </div>
                )}

              </div>
            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50/50 rounded-r-2xl">
              <Users size={80} className="mb-6 opacity-20"/>
              <p className="font-black text-2xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}