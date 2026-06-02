import React, { useState, useMemo } from 'react';
import { 
  Scale, AlertTriangle, FileCheck, CheckCircle, 
  XCircle, Clock, Search, Download, Filter, Plus, 
  Settings2, Activity, X, FileSignature, ArrowRight,
  ShieldAlert, CalendarClock, Trash2, Stamp, History
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '계측기 교정 관리 (Calibration)', desc: '정밀 측정 장비의 교정 주기를 관리하고 교정 이력을 기록하여 품질 신뢰성을 유지합니다.',
    searchPlaceholder: '계측기명, 관리번호 검색',
    btnExport: '교정 현황 다운로드', btnNewInst: '신규 계측기 등록',
    
    kpiTotal: '전체 등록 계측기', kpiNormal: '정상 (교정 완료)', 
    kpiUpcoming: '교정 임박 (30일 이내)', kpiOverdue: '교정 지연 (사용 중지)',
    
    colInstId: '관리 번호', colName: '계측기명 및 분류', colCycle: '교정 주기', 
    colLastDate: '최근 교정일', colNextDate: '다음 예정일', colStatus: '교정/삭제 상태', colAction: '관리 및 조치',
    
    statusNormal: '정상', statusUpcoming: '교정 임박', statusOverdue: '교정 지연',
    statusDeletePending: '삭제 결재 대기',
    
    catLength: '길이/치수', catWeight: '질량/무게', catElectrical: '전기/전자', catTemp: '온도/습도',
    filterAll: '전체 상태', filterWarning: '임박 및 지연만 보기',
    
    btnCalibrate: '교정 실시', btnHistory: '이력 보기', btnDeleteReq: '삭제 요청', btnApproveDelete: '삭제 승인',
    
    // 신규 등록 모달
    modalNewTitle: '신규 계측기 등록',
    lblInstCode: '관리 번호', lblInstName: '계측기 명칭', lblCategory: '측정 분류',
    lblCycle: '교정 주기 (개월)', lblLastDate: '최근 교정 일자', lblInspector: '관리 담당자',
    btnCancel: '취소', btnSaveInst: '등록 완료',
    
    // 교정 실시 모달
    modalCalibTitle: '계측기 교정 결과 등록',
    lblCalibDate: '교정 실시일', lblResult: '교정 판정', lblReportNo: '교정 성적서 번호', lblNote: '비고 / 특이사항',
    resPass: '합격 (Pass)', resFail: '불합격 (Fail - 수리/폐기)',
    btnSaveCalib: '결과 저장 및 갱신',
    
    // 이력 보기 모달
    modalHistTitle: '계측기 전체 이력 조회',
    histTypeReg: '최초 등록', histTypeCalib: '교정 실시', 
    colHistDate: '일자', colHistType: '구분', colHistResult: '판정', colHistNote: '상세 내역 (성적서/비고)',

    alertMissing: '필수 항목을 모두 입력해 주세요.',
    alertSaved: '성공적으로 등록되었습니다.',
    alertCalibSuccess: '교정 결과가 반영되어 다음 교정 예정일이 갱신되었습니다.',
    alertDeleteReq: '해당 계측기의 폐기/삭제 결재를 요청하시겠습니까?',
    alertDeleteApproved: '계측기 삭제 결재가 승인되어 목록에서 영구 제거되었습니다.'
  },
  EN: { 
    title: 'Instrument Calibration', desc: 'Manage calibration cycles of precision measurement tools and record history.',
    searchPlaceholder: 'Search instrument name, ID',
    btnExport: 'Export Status', btnNewInst: 'Register Instrument',
    
    kpiTotal: 'Total Instruments', kpiNormal: 'Normal (Calibrated)', 
    kpiUpcoming: 'Upcoming (Within 30 Days)', kpiOverdue: 'Overdue (Do Not Use)',
    
    colInstId: 'Instrument ID', colName: 'Name & Category', colCycle: 'Cycle (Months)', 
    colLastDate: 'Last Calibrated', colNextDate: 'Next Due Date', colStatus: 'Status', colAction: 'Actions',
    
    statusNormal: 'Normal', statusUpcoming: 'Upcoming', statusOverdue: 'Overdue',
    statusDeletePending: 'Pending Deletion',
    
    catLength: 'Length/Dimension', catWeight: 'Mass/Weight', catElectrical: 'Electrical', catTemp: 'Temp/Humidity',
    filterAll: 'All Statuses', filterWarning: 'Warnings Only (Upcoming/Overdue)',
    
    btnCalibrate: 'Calibrate', btnHistory: 'History', btnDeleteReq: 'Req. Delete', btnApproveDelete: 'Approve Del',
    
    modalNewTitle: 'Register New Instrument',
    lblInstCode: 'Instrument ID', lblInstName: 'Instrument Name', lblCategory: 'Category',
    lblCycle: 'Cycle (Months)', lblLastDate: 'Last Calib. Date', lblInspector: 'Manager',
    btnCancel: 'Cancel', btnSaveInst: 'Save',
    
    modalCalibTitle: 'Log Calibration Result',
    lblCalibDate: 'Calibration Date', lblResult: 'Result', lblReportNo: 'Report No.', lblNote: 'Notes',
    resPass: 'Pass', resFail: 'Fail',
    btnSaveCalib: 'Save & Update Cycle',
    
    modalHistTitle: 'Instrument History Log',
    histTypeReg: 'Initial Reg.', histTypeCalib: 'Calibration', 
    colHistDate: 'Date', colHistType: 'Type', colHistResult: 'Result', colHistNote: 'Details',

    alertMissing: 'Please fill in all required fields.',
    alertSaved: 'Registered successfully.',
    alertCalibSuccess: 'Calibration result applied. Next due date has been updated.',
    alertDeleteReq: 'Do you want to request approval for deleting this instrument?',
    alertDeleteApproved: 'Deletion approved. The instrument has been removed from the list.'
  },
  VN: { 
    title: 'Quản lý Hiệu chuẩn Thiết bị', desc: 'Quản lý chu kỳ hiệu chuẩn của các công cụ đo chính xác và ghi lại lịch sử.',
    searchPlaceholder: 'Tìm tên, mã thiết bị',
    btnExport: 'Xuất Trạng thái', btnNewInst: 'Đăng ký Thiết bị',
    
    kpiTotal: 'Tổng Thiết bị', kpiNormal: 'Bình thường', 
    kpiUpcoming: 'Sắp đến hạn (< 30 ngày)', kpiOverdue: 'Quá hạn (Ngừng sử dụng)',
    
    colInstId: 'Mã Thiết bị', colName: 'Tên & Danh mục', colCycle: 'Chu kỳ (Tháng)', 
    colLastDate: 'HC Lần cuối', colNextDate: 'Hạn Tiếp theo', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusNormal: 'Bình thường', statusUpcoming: 'Sắp đến hạn', statusOverdue: 'Quá hạn',
    statusDeletePending: 'Chờ duyệt xóa',
    
    catLength: 'Độ dài/Kích thước', catWeight: 'Khối lượng/Trọng lượng', catElectrical: 'Điện/Điện tử', catTemp: 'Nhiệt độ/Độ ẩm',
    filterAll: 'Tất cả', filterWarning: 'Chỉ Cảnh báo',
    
    btnCalibrate: 'Hiệu chuẩn', btnHistory: 'Lịch sử', btnDeleteReq: 'Yêu cầu Xóa', btnApproveDelete: 'Duyệt Xóa',
    
    modalNewTitle: 'Đăng ký Thiết bị Mới',
    lblInstCode: 'Mã Thiết bị', lblInstName: 'Tên Thiết bị', lblCategory: 'Danh mục',
    lblCycle: 'Chu kỳ (Tháng)', lblLastDate: 'Ngày HC Cuối', lblInspector: 'Người quản lý',
    btnCancel: 'Hủy bỏ', btnSaveInst: 'Lưu',
    
    modalCalibTitle: 'Ghi Kết quả Hiệu chuẩn',
    lblCalibDate: 'Ngày Hiệu chuẩn', lblResult: 'Kết quả', lblReportNo: 'Số Báo cáo', lblNote: 'Ghi chú',
    resPass: 'Đạt (Pass)', resFail: 'Không đạt (Fail)',
    btnSaveCalib: 'Lưu & Cập nhật',
    
    modalHistTitle: 'Nhật ký Lịch sử Thiết bị',
    histTypeReg: 'ĐK Ban đầu', histTypeCalib: 'Hiệu chuẩn', 
    colHistDate: 'Ngày', colHistType: 'Loại', colHistResult: 'Kết quả', colHistNote: 'Chi tiết',

    alertMissing: 'Vui lòng điền đầy đủ các trường.',
    alertSaved: 'Đăng ký thành công.',
    alertCalibSuccess: 'Đã áp dụng kết quả hiệu chuẩn. Ngày đến hạn tiếp theo đã được cập nhật.',
    alertDeleteReq: 'Bạn có muốn yêu cầu phê duyệt xóa thiết bị này không?',
    alertDeleteApproved: 'Đã phê duyệt xóa. Thiết bị đã được loại bỏ khỏi danh sách.'
  }
};

type CategoryType = 'LENGTH' | 'WEIGHT' | 'ELECTRICAL' | 'TEMP';
type CalibStatus = 'NORMAL' | 'UPCOMING' | 'OVERDUE';
type DeleteStatus = 'NONE' | 'PENDING';
type HistType = 'REGISTRATION' | 'CALIBRATION';

// 이력 인터페이스
interface InstHistory {
  id: string;
  date: string;
  type: HistType;
  result?: string;
  note?: string;
}

interface Instrument {
  id: string;
  code: string;
  name: string;
  category: CategoryType;
  cycleMonths: number;
  lastDate: string;
  inspector: string;
  deleteStatus: DeleteStatus;
  history: InstHistory[]; // 💡 이력 배열 추가
}

// 💡 초기 데이터 (가상의 과거 이력 포함)
const initialData: Instrument[] = [
  { 
    id: 'INS-001', code: 'CAL-L-01', name: '디지털 버니어 캘리퍼스 (150mm)', category: 'LENGTH', cycleMonths: 12, lastDate: '2025-06-10', inspector: '박품질 주임', deleteStatus: 'NONE',
    history: [
      { id: 'H1', date: '2023-06-10', type: 'REGISTRATION', note: '신규 구매 및 등록' },
      { id: 'H2', date: '2024-06-08', type: 'CALIBRATION', result: 'PASS', note: '성적서 CR-2406-01' },
      { id: 'H3', date: '2025-06-10', type: 'CALIBRATION', result: 'PASS', note: '성적서 CR-2506-05' }
    ]
  },
  { 
    id: 'INS-002', code: 'CAL-L-02', name: '외측 마이크로미터 (0-25mm)', category: 'LENGTH', cycleMonths: 12, lastDate: '2025-02-15', inspector: '김측정 사원', deleteStatus: 'NONE',
    history: [{ id: 'H4', date: '2025-02-15', type: 'REGISTRATION', note: '신규 구매' }]
  },
  { 
    id: 'INS-003', code: 'CAL-E-01', name: '정밀 멀티미터 (Fluke)', category: 'ELECTRICAL', cycleMonths: 24, lastDate: '2024-06-25', inspector: '이수석 책임', deleteStatus: 'NONE',
    history: [{ id: 'H5', date: '2024-06-25', type: 'REGISTRATION', note: '초도 검교정 완료 후 등록' }]
  },
  { 
    id: 'INS-004', code: 'CAL-T-01', name: '온습도 데이터 로거', category: 'TEMP', cycleMonths: 6, lastDate: '2025-12-05', inspector: '최반장', deleteStatus: 'PENDING', // 💡 삭제 대기 샘플
    history: [
      { id: 'H6', date: '2025-06-01', type: 'REGISTRATION', note: '온습도계 등록' },
      { id: 'H7', date: '2025-12-05', type: 'CALIBRATION', result: 'FAIL', note: '센서 오류 발생, 폐기 요청' }
    ]
  },
];

export default function InstrumentCalibrationManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'WARNING'>('All');
  const [records, setRecords] = useState<Instrument[]>(initialData);
  
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newInst, setNewInst] = useState({
    code: '', name: '', category: 'LENGTH' as CategoryType, cycleMonths: 12, lastDate: new Date().toISOString().split('T')[0], inspector: ''
  });

  const [calibModal, setCalibModal] = useState<{ isOpen: boolean; inst: Instrument | null }>({ isOpen: false, inst: null });
  const [calibData, setCalibData] = useState({ date: new Date().toISOString().split('T')[0], result: 'PASS', reportNo: '', note: '' });

  // 💡 이력 조회 모달 State
  const [histModal, setHistModal] = useState<{ isOpen: boolean; inst: Instrument | null }>({ isOpen: false, inst: null });

  const addMonths = (dateStr: string, months: number) => {
    const d = new Date(dateStr);
    d.setMonth(d.getMonth() + months);
    return d.toISOString().split('T')[0];
  };

  const calculateStatus = (lastDate: string, cycleMonths: number): { nextDate: string, status: CalibStatus } => {
    const nextDate = addMonths(lastDate, cycleMonths);
    const today = new Date();
    const todayTime = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const nextTime = new Date(nextDate).getTime();
    
    const diffDays = Math.ceil((nextTime - todayTime) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { nextDate, status: 'OVERDUE' };
    if (diffDays <= 30) return { nextDate, status: 'UPCOMING' };
    return { nextDate, status: 'NORMAL' };
  };

  const processedData = useMemo(() => {
    return records.map(inst => {
      const { nextDate, status } = calculateStatus(inst.lastDate, inst.cycleMonths);
      return { ...inst, nextDate, status };
    }).filter(item => {
      const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === 'All' ? true : (item.status === 'UPCOMING' || item.status === 'OVERDUE');
      return matchSearch && matchStatus;
    });
  }, [searchTerm, filterStatus, records]);

  const stats = useMemo(() => {
    let total = records.length;
    let normal = 0; let upcoming = 0; let overdue = 0;
    records.forEach(r => {
      const { status } = calculateStatus(r.lastDate, r.cycleMonths);
      if (status === 'NORMAL') normal++;
      if (status === 'UPCOMING') upcoming++;
      if (status === 'OVERDUE') overdue++;
    });
    return { total, normal, upcoming, overdue };
  }, [records]);

  // 💡 신규 등록 시 이력(History) 자동 추가
  const handleSaveNewInst = () => {
    if (!newInst.code || !newInst.name || !newInst.inspector) {
      alert(t.alertMissing); return;
    }
    const newRecord: Instrument = {
      id: `INS-${Date.now()}`, ...newInst, deleteStatus: 'NONE',
      history: [{ id: `H-${Date.now()}`, date: newInst.lastDate, type: 'REGISTRATION', note: '신규 등록' }]
    };
    setRecords([newRecord, ...records]);
    setIsNewModalOpen(false);
    alert(t.alertSaved);
    setNewInst({ code: '', name: '', category: 'LENGTH', cycleMonths: 12, lastDate: new Date().toISOString().split('T')[0], inspector: '' });
  };

  // 💡 교정 실시 시 이력(History) 자동 추가
  const handleSaveCalib = () => {
    if (!calibModal.inst || !calibData.date) return;
    
    const newHistoryEntry: InstHistory = {
      id: `H-${Date.now()}`,
      date: calibData.date,
      type: 'CALIBRATION',
      result: calibData.result,
      note: `${calibData.reportNo ? `[성적서: ${calibData.reportNo}]` : ''} ${calibData.note}`.trim()
    };

    setRecords(records.map(r => {
      if (r.id === calibModal.inst!.id) {
        // 합격인 경우에만 최근교정일을 업데이트함
        const newLastDate = calibData.result === 'PASS' ? calibData.date : r.lastDate;
        return { 
          ...r, 
          lastDate: newLastDate,
          history: [...r.history, newHistoryEntry]
        };
      }
      return r;
    }));

    alert(t.alertCalibSuccess);
    setCalibModal({ isOpen: false, inst: null });
    setCalibData({ date: new Date().toISOString().split('T')[0], result: 'PASS', reportNo: '', note: '' });
  };

  // 💡 계측기 삭제 요청 (결재 대기 상태로 변경)
  const handleRequestDelete = (id: string) => {
    if (window.confirm(t.alertDeleteReq)) {
      setRecords(records.map(r => r.id === id ? { ...r, deleteStatus: 'PENDING' } : r));
    }
  };

  // 💡 계측기 삭제 승인 (리스트에서 영구 제거)
  const handleApproveDelete = (id: string) => {
    setRecords(records.filter(r => r.id !== id));
    alert(t.alertDeleteApproved);
  };

  const handleExport = async () => {
    let csvContent = '\uFEFF관리번호,측정분류,계측기명,교정주기(개월),최근교정일,다음교정예정일,상태,담당자\n';
    processedData.forEach(r => {
      csvContent += `"${r.code}","${getCategoryName(r.category)}","${r.name}",${r.cycleMonths},"${r.lastDate}","${r.nextDate}","${r.status}","${r.inspector}"\n`;
    });
    const exportFileName = `Instrument_Calibration_${new Date().toISOString().split('T')[0]}.csv`;
    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({ suggestedName: exportFileName, types: [{ description: 'Excel (CSV)', accept: { 'text/csv': ['.csv'] } }] });
        const writable = await handle.createWritable(); await writable.write(csvContent); await writable.close();
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = exportFileName; link.click();
      }
    } catch (err: any) { if (err.name !== 'AbortError') console.error('Export failed:', err); }
  };

  const getCategoryName = (cat: CategoryType) => {
    if (cat === 'LENGTH') return t.catLength;
    if (cat === 'WEIGHT') return t.catWeight;
    if (cat === 'ELECTRICAL') return t.catElectrical;
    return t.catTemp;
  };

  const getStatusUI = (status: CalibStatus) => {
    if (status === 'NORMAL') return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: CheckCircle, label: t.statusNormal };
    if (status === 'UPCOMING') return { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300', icon: Clock, label: t.statusUpcoming, pulse: true };
    return { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-300', icon: ShieldAlert, label: t.statusOverdue, pulse: true };
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><Scale size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Plus size={16}/> {t.btnNewInst}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Settings2 size={14} className="text-slate-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.total} <span className="text-base font-bold text-slate-500">대</span></p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-emerald-600 flex items-center gap-1.5 mb-2"><CheckCircle size={14}/> {t.kpiNormal}</p>
          <p className="text-3xl font-black text-emerald-700">{stats.normal} <span className="text-base font-bold text-emerald-500">대</span></p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-amber-600 flex items-center gap-1.5 mb-2 relative z-10"><Clock size={14}/> {t.kpiUpcoming}</p>
          <p className="text-3xl font-black text-amber-700 relative z-10">{stats.upcoming} <span className="text-base font-bold text-amber-500">대</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><ShieldAlert size={14}/> {t.kpiOverdue}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{stats.overdue} <span className="text-base font-bold text-rose-500">대</span></p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 sticky top-0 z-10">
          <div className="relative w-full lg:w-96">
            <input 
              type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          
          <div className="relative w-full lg:w-auto">
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer">
              <option value="All">{t.filterAll}</option>
              <option value="WARNING">{t.filterWarning}</option>
            </select>
            <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
          </div>
        </div>

        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1300px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colInstId}</th>
                <th className="p-4 w-[280px]">{t.colName}</th>
                <th className="p-4 text-center w-28">{t.colCycle}</th>
                <th className="p-4 text-center w-36">{t.colLastDate}</th>
                <th className="p-4 text-center w-36">{t.colNextDate}</th>
                <th className="p-4 text-center w-40">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-80">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const ui = getStatusUI(item.status);
                const StatusIcon = ui.icon;

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50">
                    <td className="p-4 pl-6">
                      <p className="font-black text-indigo-600">{item.code}</p>
                    </td>

                    <td className="p-4">
                      <p className="font-black text-slate-900 truncate">{item.name}</p>
                      <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-slate-500">
                        <span className="bg-slate-100 px-1.5 py-0.5 rounded">{getCategoryName(item.category)}</span>
                        <span>담당: {item.inspector}</span>
                      </div>
                    </td>
                    
                    <td className="p-4 text-center">
                      <span className="text-sm font-black text-slate-700">{item.cycleMonths}개월</span>
                    </td>

                    <td className="p-4 text-center text-sm font-bold text-slate-500">
                      {item.lastDate}
                    </td>

                    <td className="p-4 text-center text-sm font-black">
                      <span className={`${item.status === 'OVERDUE' ? 'text-rose-600' : item.status === 'UPCOMING' ? 'text-amber-600' : 'text-slate-700'}`}>
                        {item.nextDate}
                      </span>
                    </td>
                    
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider border w-24 shadow-sm ${ui.bg} ${ui.text} ${ui.border} ${ui.pulse ? 'animate-pulse' : ''}`}>
                          <StatusIcon size={12}/> {ui.label}
                        </span>
                        {/* 💡 삭제 결재 대기 배지 */}
                        {item.deleteStatus === 'PENDING' && (
                          <span className="text-[9px] font-black bg-rose-100 text-rose-700 px-2 py-0.5 rounded animate-pulse border border-rose-200">
                            {t.statusDeletePending}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="p-4 text-center pr-6">
                      <div className="flex flex-wrap gap-2 justify-center">
                        {/* 💡 이력 보기 버튼 */}
                        <button 
                          onClick={() => setHistModal({ isOpen: true, inst: item })}
                          className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-[11px] font-black shadow-sm transition-colors"
                        >
                          <History size={12}/> {t.btnHistory}
                        </button>

                        {(item.status === 'UPCOMING' || item.status === 'OVERDUE') && (
                          <button 
                            onClick={() => setCalibModal({ isOpen: true, inst: item })}
                            className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors"
                          >
                            <FileCheck size={12}/> {t.btnCalibrate}
                          </button>
                        )}

                        {/* 💡 삭제 요청 / 승인 버튼 로직 */}
                        {item.deleteStatus === 'NONE' ? (
                          <button 
                            onClick={() => handleRequestDelete(item.id)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-lg text-[11px] font-black shadow-sm transition-colors"
                          >
                            <Trash2 size={12}/> {t.btnDeleteReq}
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleApproveDelete(item.id)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors"
                          >
                            <Stamp size={12}/> {t.btnApproveDelete}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              
              {processedData.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-16 text-center">
                    <p className="font-black text-lg text-slate-400">조회된 계측기가 없습니다.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 신규 계측기 등록 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:hidden p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Scale size={20} className="text-indigo-300"/>
                <h2 className="text-lg font-black">{t.modalNewTitle}</h2>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors">
                <X size={20} className="text-indigo-200 hover:text-white"/>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4 bg-slate-50 overflow-y-auto max-h-[70vh]">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblInstCode}</label>
                  <input type="text" placeholder="예: CAL-L-01" value={newInst.code} onChange={e => setNewInst({...newInst, code: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblCategory}</label>
                  <select value={newInst.category} onChange={e => setNewInst({...newInst, category: e.target.value as CategoryType})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 cursor-pointer">
                    <option value="LENGTH">{t.catLength}</option>
                    <option value="WEIGHT">{t.catWeight}</option>
                    <option value="ELECTRICAL">{t.catElectrical}</option>
                    <option value="TEMP">{t.catTemp}</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblInstName}</label>
                  <input type="text" placeholder="예: 디지털 버니어 캘리퍼스 (150mm)" value={newInst.name} onChange={e => setNewInst({...newInst, name: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-200">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblCycle}</label>
                  <input type="number" min="1" value={newInst.cycleMonths} onChange={e => setNewInst({...newInst, cycleMonths: Number(e.target.value)})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblLastDate}</label>
                  <input type="date" value={newInst.lastDate} onChange={e => setNewInst({...newInst, lastDate: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblInspector}</label>
                  <input type="text" placeholder="예: 홍길동" value={newInst.inspector} onChange={e => setNewInst({...newInst, inspector: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSaveNewInst} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2">
                <CheckCircle size={16}/> {t.btnSaveInst}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 교정 결과 등록 모달 */}
      {calibModal.isOpen && calibModal.inst && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:hidden p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className={`bg-indigo-600 text-white px-6 py-4 flex justify-between items-center`}>
              <div className="flex items-center gap-2">
                <CalendarClock size={20}/>
                <h2 className="text-lg font-black">{t.modalCalibTitle}</h2>
              </div>
              <button onClick={() => setCalibModal({ isOpen: false, inst: null })} className="hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                <X size={20}/>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4 bg-slate-50">
              <div className="bg-white p-4 border border-slate-200 rounded-xl">
                <p className="font-black text-slate-900 text-lg truncate">{calibModal.inst.name}</p>
                <div className="flex gap-4 mt-2 text-sm font-bold text-slate-500">
                  <span>코드: {calibModal.inst.code}</span>
                  <span>주기: {calibModal.inst.cycleMonths}개월</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblCalibDate}</label>
                  <input type="date" value={calibData.date} onChange={e => setCalibData({...calibData, date: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblResult}</label>
                  <select value={calibData.result} onChange={e => setCalibData({...calibData, result: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 cursor-pointer">
                    <option value="PASS">{t.resPass}</option>
                    <option value="FAIL">{t.resFail}</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblReportNo}</label>
                <input type="text" placeholder="예: CR-2026-0601-01" value={calibData.reportNo} onChange={e => setCalibData({...calibData, reportNo: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblNote}</label>
                <textarea rows={2} value={calibData.note} onChange={e => setCalibData({...calibData, note: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 resize-none" />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setCalibModal({ isOpen: false, inst: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSaveCalib} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2">
                <FileSignature size={16}/> {t.btnSaveCalib}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 계측기 이력 보기 모달 (History Log) */}
      {histModal.isOpen && histModal.inst && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:hidden p-4">
          <div className="bg-white w-full max-w-3xl max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className={`bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0`}>
              <div className="flex items-center gap-2">
                <History size={20}/>
                <h2 className="text-lg font-black">{t.modalHistTitle}</h2>
              </div>
              <button onClick={() => setHistModal({ isOpen: false, inst: null })} className="hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                <X size={20}/>
              </button>
            </div>

            <div className="p-6 bg-slate-50 border-b border-slate-200 shrink-0">
              <div className="flex gap-4 items-center">
                <p className="font-black text-slate-900 text-xl">{histModal.inst.name}</p>
                <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded text-xs font-black border border-indigo-200">{histModal.inst.code}</span>
              </div>
            </div>

            <div className="overflow-y-auto flex-1 p-6">
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-100 text-[11px] font-black text-slate-500 uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="p-3 pl-4 w-32">{t.colHistDate}</th>
                      <th className="p-3 w-28">{t.colHistType}</th>
                      <th className="p-3 w-28 text-center">{t.colHistResult}</th>
                      <th className="p-3">{t.colHistNote}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {/* 내림차순 정렬 (최신이 위로) */}
                    {[...histModal.inst.history].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(h => (
                      <tr key={h.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-3 pl-4 text-xs font-bold text-slate-600">{h.date}</td>
                        <td className="p-3">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black ${h.type === 'REGISTRATION' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                            {h.type === 'REGISTRATION' ? t.histTypeReg : t.histTypeCalib}
                          </span>
                        </td>
                        <td className="p-3 text-center">
                          {h.result ? (
                            <span className={`text-[11px] font-black ${h.result === 'PASS' ? 'text-emerald-600' : 'text-rose-600'}`}>
                              {h.result}
                            </span>
                          ) : <span className="text-slate-300">-</span>}
                        </td>
                        <td className="p-3 text-xs font-bold text-slate-700">{h.note || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white px-6 py-4 border-t border-slate-200 flex justify-end shrink-0">
              <button onClick={() => setHistModal({ isOpen: false, inst: null })} className="px-6 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-black shadow-md transition-colors">
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}