import { useState, useMemo } from 'react';
import { 
  Users, Search, Download, Building, Briefcase, Calendar, 
  DollarSign, Phone, Mail, MapPin, X, FileText, Printer, 
  Edit, CheckCircle, Clock, UserCheck, ShieldAlert
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '임직원 인사 현황', desc: '전체 임직원의 인사 기록, 근태, 급여 및 계약 정보를 종합적으로 조회하고 관리합니다.',
    searchPlaceholder: '사원명, 사번 또는 부서 검색',
    btnExport: '인사 대장 다운로드', btnPrint: '재직증명서 인쇄', btnEdit: '정보 수정',
    emptyTitle: '좌측에서 임직원을 선택해주세요', emptyDesc: '목록에서 임직원을 선택하시면 상세 인사 기록 및 급여 정보를 확인할 수 있습니다.',
    summaryTotal: '총 재직 인원', summaryNew: '신규 입사 (당월)', summaryLeave: '휴직/결근',
    lblEmpId: '사번', lblDept: '부서', lblPosition: '직급', lblJoinDate: '입사일', lblStatus: '상태',
    tabBasic: '기본 인적 사항', tabPayroll: '급여 및 계좌 정보', tabAttendance: '근태 및 휴가',
    lblPhone: '연락처', lblEmail: '이메일', lblAddress: '거주지 주소',
    lblBaseSalary: '기본급 (Base Salary)', lblBank: '급여 계좌', lblPto: '잔여 연차',
    statusActive: '재직중', statusLeave: '휴직', statusResigned: '퇴사',
    alertExportSuccess: '임직원 인사 현황 엑셀 파일이 성공적으로 저장되었습니다.',
    csvTitle: '임직원 인사 현황 대장',
    csvHeaders: '사번,성명,부서,직급,입사일,상태,기본급,연락처',
    csvFileName: '인사현황대장'
  },
  EN: { 
    title: 'Employee HR Status', desc: 'Comprehensively manage employee records, attendance, payroll, and contracts.',
    searchPlaceholder: 'Search Name, Emp ID, or Dept',
    btnExport: 'Download HR Ledger', btnPrint: 'Print Certificate', btnEdit: 'Edit Info',
    emptyTitle: 'Please select an employee', emptyDesc: 'Select an employee from the list to view detailed HR records and payroll info.',
    summaryTotal: 'Total Active', summaryNew: 'New Hires (This Month)', summaryLeave: 'On Leave',
    lblEmpId: 'Emp ID', lblDept: 'Department', lblPosition: 'Position', lblJoinDate: 'Join Date', lblStatus: 'Status',
    tabBasic: 'Basic Info', tabPayroll: 'Payroll & Bank', tabAttendance: 'Attendance & PTO',
    lblPhone: 'Phone', lblEmail: 'Email', lblAddress: 'Address',
    lblBaseSalary: 'Base Salary', lblBank: 'Bank Account', lblPto: 'Remaining PTO',
    statusActive: 'Active', statusLeave: 'On Leave', statusResigned: 'Resigned',
    alertExportSuccess: 'The HR ledger has been successfully saved.',
    csvTitle: 'HR Master Ledger',
    csvHeaders: 'Emp ID,Name,Department,Position,Join Date,Status,Base Salary,Phone',
    csvFileName: 'HR_Ledger'
  },
  VN: { 
    title: 'Tình trạng Nhân sự', desc: 'Quản lý toàn diện hồ sơ nhân viên, điểm danh, tiền lương và hợp đồng.',
    searchPlaceholder: 'Tìm Tên, Mã NV hoặc Phòng ban',
    btnExport: 'Tải xuống Danh sách', btnPrint: 'In Giấy chứng nhận', btnEdit: 'Chỉnh sửa',
    emptyTitle: 'Vui lòng chọn một nhân viên', emptyDesc: 'Chọn nhân viên từ danh sách để xem chi tiết hồ sơ nhân sự và lương.',
    summaryTotal: 'Tổng số Đang làm', summaryNew: 'NV Mới (Tháng này)', summaryLeave: 'Đang nghỉ phép',
    lblEmpId: 'Mã NV', lblDept: 'Phòng ban', lblPosition: 'Chức vụ', lblJoinDate: 'Ngày vào làm', lblStatus: 'Trạng thái',
    tabBasic: 'Thông tin Cơ bản', tabPayroll: 'Lương & Ngân hàng', tabAttendance: 'Chuyên cần & Phép',
    lblPhone: 'Số điện thoại', lblEmail: 'Email', lblAddress: 'Địa chỉ',
    lblBaseSalary: 'Lương cơ bản', lblBank: 'Tài khoản Ngân hàng', lblPto: 'Phép năm còn lại',
    statusActive: 'Đang làm việc', statusLeave: 'Nghỉ phép', statusResigned: 'Đã nghỉ việc',
    alertExportSuccess: 'Danh sách nhân sự đã được lưu thành công.',
    csvTitle: 'Sổ cái Tình trạng Nhân sự',
    csvHeaders: 'Mã NV,Tên,Phòng ban,Chức vụ,Ngày vào làm,Trạng thái,Lương CB,SĐT',
    csvFileName: 'DanhSachNhanSu'
  }
};

interface Employee {
  id: string;
  name: string;
  dept: string;
  position: string;
  joinDate: string;
  status: '재직중' | '휴직' | '퇴사';
  phone: string;
  email: string;
  address: string;
  currency: string;
  baseSalary: number;
  bankInfo: string;
  remainingPto: number;
  performanceGrade: 'A' | 'B' | 'C' | 'S';
}

const mockEmployees: Employee[] = [
  {
    id: 'EMP-26001', name: 'Nguyen Van A', dept: '생산부 (Production)', position: '라인 반장 (Line Leader)', joinDate: '2024-03-15', status: '재직중',
    phone: '090-1234-5678', email: 'nva@iues-global.com', address: 'Quận Bắc Từ Liêm, Bắc Ninh',
    currency: 'VND', baseSalary: 15000000, bankInfo: 'Vietcombank 1234-567-890', remainingPto: 12, performanceGrade: 'A'
  },
  {
    id: 'EMP-21045', name: '김팀장 (Kim)', dept: '해외영업본부 (Sales)', position: '팀장 (Manager)', joinDate: '2021-08-01', status: '재직중',
    phone: '010-1111-2222', email: 'kim.sales@iues-global.com', address: '대한민국 서울특별시 강남구',
    currency: 'KRW', baseSalary: 6500000, bankInfo: '신한은행 110-123-456789', remainingPto: 8, performanceGrade: 'S'
  },
  {
    id: 'EMP-25088', name: 'Le Thi B', dept: '품질관리부 (QC)', position: '검사원 (Inspector)', joinDate: '2025-11-20', status: '휴직',
    phone: '093-9876-5432', email: 'ltb.qc@iues-global.com', address: 'Thành phố Bắc Ninh',
    currency: 'VND', baseSalary: 12000000, bankInfo: 'BIDV 987-654-3210', remainingPto: 0, performanceGrade: 'B'
  },
  {
    id: 'EMP-23012', name: 'Tran Van C', dept: '물류팀 (Logistics)', position: '배차 주임', joinDate: '2023-05-10', status: '재직중',
    phone: '098-7654-3210', email: 'tvc.logis@iues-global.com', address: 'Hải Phòng',
    currency: 'VND', baseSalary: 13500000, bankInfo: 'Agribank 456-789-0123', remainingPto: 14, performanceGrade: 'A'
  }
];

export default function HRStatus({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(null);

  const filteredData = useMemo(() => {
    return mockEmployees.filter(e => 
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      e.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.dept.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const formatMoney = (val: number, currency: string) => {
    if (currency === 'USD') return `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (currency === 'VND') return `${Math.round(val).toLocaleString('vi-VN')} ₫`;
    return `₩${Math.round(val).toLocaleString('ko-KR')}`;
  };

  const activeCount = mockEmployees.filter(e => e.status === '재직중').length;
  const leaveCount = mockEmployees.filter(e => e.status === '휴직').length;

  const handleExportLedger = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `${t.csvTitle}\n\n`;
    csvContent += `${t.csvHeaders}\n`;

    filteredData.forEach(e => {
      const statusText = e.status === '재직중' ? t.statusActive : e.status === '휴직' ? t.statusLeave : t.statusResigned;
      csvContent += `${e.id},"${e.name}","${e.dept}","${e.position}",${e.joinDate},${statusText},${e.baseSalary},"${e.phone}"\n`;
    });

    const exportFileName = `${t.csvFileName}_${new Date().toISOString().split('T')[0]}.csv`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: exportFileName,
          types: [{ description: 'CSV File', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
        alert(t.alertExportSuccess);
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = exportFileName;
        link.click();
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error('Export failed:', err);
    }
  };

  return (
    // 💡 전체 스크롤: overflow-hidden 제거, 페이지 전체 자연스럽게 확장
    <div className="w-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px]">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-teal-50 text-teal-600 rounded-xl"><Users size={24}/></div>
          <div>
            <h1 className="text-xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-xs font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <button onClick={handleExportLedger} className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-900 transition-colors shadow-md">
          <Download size={16}/> {t.btnExport}
        </button>
      </div>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0 print:hidden">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest">{t.summaryTotal}</p>
            <p className="text-2xl font-black text-slate-800 mt-1">{activeCount} <span className="text-sm font-bold text-slate-500">명</span></p>
          </div>
          <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center text-teal-600"><UserCheck size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-blue-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-blue-500 uppercase tracking-widest">{t.summaryNew}</p>
            <p className="text-2xl font-black text-blue-700 mt-1">2 <span className="text-sm font-bold text-blue-500">명</span></p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><Building size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-amber-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-black text-amber-600 uppercase tracking-widest">{t.summaryLeave}</p>
            <p className="text-2xl font-black text-amber-700 mt-1">{leaveCount} <span className="text-sm font-bold text-amber-500">명</span></p>
          </div>
          <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600"><Clock size={24}/></div>
        </div>
      </div>

      {/* Main Content Area (전체 화면 스크롤 기반 레이아웃) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row print:border-none print:shadow-none print:bg-transparent print:m-0 mt-2">
        
        {/* Left Side: 임직원 목록 */}
        <div className={`md:w-[380px] border-r border-slate-200 flex flex-col shrink-0 print:hidden ${selectedEmp ? 'hidden md:flex' : 'flex'}`}>
          
          {/* 💡 검색바 Sticky 상단 고정 (스크롤 시 화면 위쪽에 붙음) */}
          <div className="p-5 bg-slate-50 border-b border-slate-100 rounded-tl-2xl md:sticky md:top-0 md:z-10">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.searchPlaceholder} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-teal-500 shadow-sm" />
              <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400"/>
            </div>
          </div>
          
          <div className="p-3 space-y-2 bg-slate-50/50">
            {filteredData.map(emp => {
              const isActive = emp.status === '재직중';
              const statusColor = isActive ? 'bg-teal-100 text-teal-700' : 'bg-amber-100 text-amber-700';
              const statusText = isActive ? t.statusActive : emp.status === '휴직' ? t.statusLeave : t.statusResigned;
              
              return (
                <div 
                  key={emp.id} 
                  onClick={() => setSelectedEmp(emp)} 
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedEmp?.id === emp.id ? 'shadow-md ring-2 ring-teal-500/30 border-teal-300 bg-teal-50/30' : 'hover:border-teal-300 shadow-sm bg-white border-slate-200'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black tracking-widest text-slate-500">{emp.id}</span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded ${statusColor}`}>{statusText}</span>
                  </div>
                  <p className="text-base font-black text-slate-900 truncate mt-1">{emp.name}</p>
                  
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-xs font-bold text-slate-500">
                    <span className="flex items-center gap-1"><Building size={12}/> {emp.dept}</span>
                    <span className="flex items-center gap-1 text-slate-400">{emp.position}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: 상세 인사 기록 */}
        <div className={`flex-1 flex flex-col bg-slate-50 print:bg-white print:overflow-visible rounded-r-2xl ${!selectedEmp ? 'hidden md:flex' : 'flex'}`}>
          {selectedEmp ? (
            <div className="flex flex-col">
              
              {/* 💡 상세 정보 툴바 Sticky 상단 고정 */}
              <div className="bg-slate-800 px-5 py-4 flex justify-between items-center text-white shrink-0 print:hidden shadow-md md:rounded-tr-2xl md:sticky md:top-0 md:z-20">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <UserCheck size={20} className="shrink-0 text-teal-400"/>
                  <h3 className="font-bold truncate text-lg">{selectedEmp.name} <span className="text-sm font-normal text-slate-400 ml-2">인사 기록 카드</span></h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => setSelectedEmp(null)} className="md:hidden p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><X size={16}/></button>
                  <button className="flex items-center gap-1.5 px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-black transition-colors shadow-sm"><Edit size={14}/> <span className="hidden sm:inline">{t.btnEdit}</span></button>
                  <button onClick={() => window.print()} className="flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-500 rounded-lg text-xs font-black transition-colors shadow-sm"><Printer size={14}/> <span className="hidden sm:inline">{t.btnPrint}</span></button>
                </div>
              </div>

              {/* Detail Content (페이지 스크롤에 맞춰 자연스럽게 높이 확장) */}
              <div className="p-6 sm:p-10 flex flex-col gap-8">
                
                {/* Profile Header Card */}
                <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-slate-200 border-4 border-slate-100 flex items-center justify-center shrink-0 overflow-hidden text-slate-400">
                    <Users size={48} />
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-4">
                      <h2 className="text-3xl font-black text-slate-900">{selectedEmp.name}</h2>
                      <span className="text-sm font-black text-slate-400 mb-1">{selectedEmp.id}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-bold text-slate-600">
                      <p className="flex items-center gap-2"><Building size={16} className="text-teal-500"/> {selectedEmp.dept}</p>
                      <p className="flex items-center gap-2"><Briefcase size={16} className="text-teal-500"/> {selectedEmp.position}</p>
                      <p className="flex items-center gap-2"><Calendar size={16} className="text-teal-500"/> 입사일: {selectedEmp.joinDate}</p>
                      <p className="flex items-center gap-2"><ShieldAlert size={16} className="text-teal-500"/> 평가 등급: <span className="text-rose-600 font-black ml-1">{selectedEmp.performanceGrade}</span></p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* 기본 인적 사항 */}
                  <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden h-fit">
                    <div className="bg-slate-50 px-6 py-4 flex items-center gap-2 border-b border-slate-100">
                      <FileText size={18} className="text-slate-500"/>
                      <h3 className="text-sm font-black text-slate-700 tracking-widest">{t.tabBasic}</h3>
                    </div>
                    <div className="p-6 space-y-6 text-sm">
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblPhone}</p>
                        <p className="font-bold text-slate-800 flex items-center gap-2"><Phone size={14} className="text-slate-400"/> {selectedEmp.phone}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblEmail}</p>
                        <p className="font-bold text-slate-800 flex items-center gap-2"><Mail size={14} className="text-slate-400"/> {selectedEmp.email}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblAddress}</p>
                        <p className="font-bold text-slate-800 flex items-start gap-2"><MapPin size={14} className="text-slate-400 mt-0.5"/> {selectedEmp.address}</p>
                      </div>
                    </div>
                  </div>

                  {/* 급여 및 휴가 정보 */}
                  <div className="space-y-6">
                    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                      <div className="bg-emerald-50 px-6 py-4 flex items-center gap-2 border-b border-emerald-100">
                        <DollarSign size={18} className="text-emerald-600"/>
                        <h3 className="text-sm font-black text-emerald-800 tracking-widest">{t.tabPayroll}</h3>
                      </div>
                      <div className="p-6 space-y-6 text-sm">
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblBaseSalary}</p>
                          <p className="text-xl font-black text-slate-900">{formatMoney(selectedEmp.baseSalary, selectedEmp.currency)} <span className="text-xs font-bold text-slate-500">/ 월</span></p>
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblBank}</p>
                          <p className="font-bold text-slate-800">{selectedEmp.bankInfo}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                      <div className="bg-amber-50 px-6 py-4 flex items-center gap-2 border-b border-amber-100">
                        <Clock size={18} className="text-amber-600"/>
                        <h3 className="text-sm font-black text-amber-800 tracking-widest">{t.tabAttendance}</h3>
                      </div>
                      <div className="p-6 flex justify-between items-center">
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.lblPto}</p>
                          <p className="text-3xl font-black text-slate-800">{selectedEmp.remainingPto} <span className="text-sm font-bold text-slate-500">일 (Days)</span></p>
                        </div>
                        <div className="w-16 h-16 rounded-full border-4 border-amber-100 flex items-center justify-center">
                          <span className="font-black text-amber-600">{selectedEmp.remainingPto > 0 ? 'OK' : '0'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ) : (
            <div className="h-[500px] flex flex-col items-center justify-center text-slate-400 print:hidden bg-slate-50/50 rounded-r-2xl">
              <Users size={64} className="mb-4 opacity-20"/>
              <p className="font-black text-xl text-slate-600">{t.emptyTitle}</p>
              <p className="text-sm font-bold mt-2">{t.emptyDesc}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}