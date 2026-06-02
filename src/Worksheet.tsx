import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, ChevronRight, Plus, Lock, Send, 
  Map, Trash2, Edit2, Download, AlertCircle, FileText,
  X, ExternalLink, Users, BarChart3, Briefcase, LayoutDashboard, User
} from 'lucide-react';

// --- 데이터 타입 정의 ---
interface TimeEntry {
  id: string;
  empName?: string; // 관리자 집계용
  date: string; // YYYY-MM-DD
  projectCode: string;
  startTime: string;
  endTime: string;
  location: string;
  isVehicleUsed: boolean;
  distance: string;
  remark: string;
}

// --- 개인 모의 데이터 (2026-05) ---
const initialEntries: TimeEntry[] = [
  { id: '1', empName: '나자신', date: '2026-05-04', projectCode: 'PRJ-A (사옥 건축)', startTime: '09:00', endTime: '17:00', location: '사무실 (Office)', isVehicleUsed: false, distance: '', remark: '' },
  { id: '2', empName: '나자신', date: '2026-05-13', projectCode: 'PRJ-B (스마트 외벽)', startTime: '09:00', endTime: '18:12', location: '현장 (Site)', isVehicleUsed: true, distance: '12.5', remark: '현장 실사' },
  { id: '3', empName: '나자신', date: '2026-05-29', projectCode: 'PRJ-C (유지보수)', startTime: '10:00', endTime: '17:48', location: '사무실 (Office)', isVehicleUsed: true, distance: '3.6', remark: '자재 미팅' },
];

// --- 관리자 집계용 모의 데이터 (전사 데이터) ---
const allEmployeesEntries: TimeEntry[] = [
  ...initialEntries,
  { id: '11', empName: '김팀장', date: '2026-05-02', projectCode: 'PRJ-A (사옥 건축)', startTime: '09:00', endTime: '18:00', location: '사무실', isVehicleUsed: false, distance: '', remark: '' },
  { id: '12', empName: '김팀장', date: '2026-05-03', projectCode: 'PRJ-B (스마트 외벽)', startTime: '10:00', endTime: '19:30', location: '현장', isVehicleUsed: false, distance: '', remark: '' },
  { id: '13', empName: '이대리', date: '2026-05-15', projectCode: 'PRJ-A (사옥 건축)', startTime: '08:30', endTime: '17:30', location: '현장', isVehicleUsed: true, distance: '15', remark: '' },
  { id: '14', empName: '박과장', date: '2026-05-20', projectCode: 'PRJ-C (유지보수)', startTime: '09:00', endTime: '20:00', location: '사무실', isVehicleUsed: false, distance: '', remark: '' },
];

export default function Worksheet() {
  // 💡 화면 뷰 모드 상태: 'personal' (개인 타임시트) | 'admin' (관리자 대시보드)
  const [viewMode, setViewMode] = useState<'personal' | 'admin'>('personal');
  
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1)); // 2026년 5월 1일
  const [entries, setEntries] = useState<TimeEntry[]>(initialEntries);
  const [isSubmitted, setIsSubmitted] = useState(false); // 월간 제출 여부 상태
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<TimeEntry | null>(null);

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  // 시간 계산 유틸리티
  const calculateHours = (start: string, end: string) => {
    if (!start || !end) return 0;
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
    return (eh + em / 60) - (sh + sm / 60);
  };

  // --- [개인 모드] 데이터 계산 ---
  const hoursPerDay = useMemo(() => {
    const map: Record<number, number> = {};
    entries.forEach(e => {
      const [y, m, d] = e.date.split('-').map(Number);
      if (y === currentYear && m === currentMonth + 1) {
        map[d] = (map[d] || 0) + calculateHours(e.startTime, e.endTime);
      }
    });
    return map;
  }, [entries, currentYear, currentMonth]);
  const totalMonthlyHours = Object.values(hoursPerDay).reduce((sum, h) => sum + h, 0);

  // --- [관리자 모드] 합산 데이터 계산 ---
  const aggregatedByEmployee = useMemo(() => {
    const map: Record<string, number> = {};
    allEmployeesEntries.forEach(e => {
      const hours = calculateHours(e.startTime, e.endTime);
      map[e.empName || 'Unknown'] = (map[e.empName || 'Unknown'] || 0) + hours;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, []);

  const aggregatedByProject = useMemo(() => {
    const map: Record<string, number> = {};
    allEmployeesEntries.forEach(e => {
      const hours = calculateHours(e.startTime, e.endTime);
      map[e.projectCode] = (map[e.projectCode] || 0) + hours;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, []);

  const totalAdminHours = allEmployeesEntries.reduce((sum, e) => sum + calculateHours(e.startTime, e.endTime), 0);

  // --- 기능 함수 ---
  const handlePrevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));

  const handleAddClick = () => {
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (entry: TimeEntry) => {
    setEditingEntry(entry);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("이 기록을 정말로 삭제하시겠습니까?")) {
      setEntries(entries.filter(e => e.id !== id));
    }
  };

  const handleSaveEntry = (entry: TimeEntry) => {
    if (editingEntry) {
      setEntries(entries.map(e => e.id === editingEntry.id ? entry : e));
    } else {
      setEntries([...entries, { ...entry, id: Date.now().toString() }]);
    }
    setIsModalOpen(false);
  };

  const handleSubmitMonth = () => {
    if (entries.length === 0) return alert("제출할 타임시트 기록이 없습니다.");
    if (confirm("이번 달 타임시트를 제출하시겠습니까?\n제출 후에는 수정 또는 삭제가 불가능합니다.")) {
      setIsSubmitted(true);
      alert("타임시트가 성공적으로 제출되었습니다.");
    }
  };

  const emptyPadding = Array.from({ length: startDayOfWeek }, (_, i) => i);
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="w-full min-h-screen bg-slate-50 p-6 md:p-10 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header & View Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Timesheet & Worksheet</h1>
            <p className="text-sm font-bold text-slate-500 mt-1">Manage working hours and analyze business performance</p>
          </div>
          
          <div className="flex bg-slate-200 p-1 rounded-xl">
            <button 
              onClick={() => setViewMode('personal')} 
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-black transition-all ${viewMode === 'personal' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <User size={16}/> My Timesheet
            </button>
            <button 
              onClick={() => setViewMode('admin')} 
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-black transition-all ${viewMode === 'admin' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <LayoutDashboard size={16}/> Admin View
            </button>
          </div>
        </div>

        {/* =========================================
            [뷰 1] 개인 타임시트 모드 (Personal View) 
            ========================================= */}
        {viewMode === 'personal' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-end gap-3">
              {isSubmitted ? (
                <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600">
                  <Lock size={16}/> Submitted on {new Date().toLocaleDateString()}
                </div>
              ) : (
                <button onClick={handleSubmitMonth} className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm">
                  <Send size={16}/> Submit Monthly Timesheet
                </button>
              )}
              <button disabled={isSubmitted} onClick={handleAddClick} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold disabled:opacity-50 transition-all shadow-sm">
                <Plus size={18}/> Add Entry
              </button>
            </div>

            {isSubmitted && (
              <div className="bg-slate-100/80 border border-slate-200 p-5 rounded-2xl flex items-start gap-4">
                <Lock size={24} className="text-slate-500 mt-0.5 shrink-0"/>
                <div>
                  <h3 className="text-lg font-black text-slate-800">이 달의 타임시트는 이미 제출되었습니다</h3>
                  <p className="text-sm font-bold text-slate-500 mt-1">제출된 월의 기록은 수정할 수 없습니다. 수정이 필요한 경우 관리자에게 문의하세요.</p>
                </div>
              </div>
            )}

            {/* Calendar Nav & Stats */}
            <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-4">
                <button onClick={handlePrevMonth} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-100 bg-white shadow-sm"><ChevronLeft size={20}/></button>
                <h2 className="text-2xl font-black text-slate-900 w-40 text-center">
                  {currentDate.toLocaleString('en-US', { month: 'long' })} {currentYear}
                </h2>
                <button onClick={handleNextMonth} className="p-2 border border-slate-200 rounded-lg hover:bg-slate-100 bg-white shadow-sm"><ChevronRight size={20}/></button>
              </div>
              <div className="flex gap-8 text-right">
                <div>
                  <p className="text-xs font-bold text-slate-400 mb-1">Total Hours</p>
                  <p className="text-2xl font-black text-slate-900">{totalMonthlyHours.toFixed(2)}h</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 mb-1">Entries</p>
                  <p className="text-2xl font-black text-slate-900">{entries.length}</p>
                </div>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="grid grid-cols-7 gap-2 mb-4 text-center text-sm font-bold text-slate-400">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
              </div>
              <div className="grid grid-cols-7 gap-2 sm:gap-3">
                {emptyPadding.map(pad => (
                  <div key={`pad-${pad}`} className="min-h-[80px] sm:min-h-[100px] rounded-xl bg-transparent"></div>
                ))}
                {daysArray.map(day => {
                  const hours = hoursPerDay[day];
                  const isToday = day === new Date().getDate() && currentMonth === new Date().getMonth();
                  
                  return (
                    <div key={day} className={`flex flex-col items-center justify-center p-2 min-h-[80px] sm:min-h-[100px] rounded-xl border transition-all 
                      ${isToday ? 'bg-blue-50/50 border-blue-600 border-2 shadow-sm' : 'bg-slate-50/50 border-slate-100'} 
                      ${!hours ? 'opacity-60' : ''}`}
                    >
                      <span className={`text-sm sm:text-base font-bold mb-1 ${isToday ? 'text-slate-900' : 'text-slate-500'}`}>{day}</span>
                      {hours && (
                        <span className="text-xs sm:text-sm font-black mt-1 text-blue-700 bg-blue-100/50 px-2 py-0.5 rounded">
                          {hours.toFixed(2)}h
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Entries List */}
            <div>
              <h3 className="text-lg font-black text-slate-800 mb-4">Recent Entries</h3>
              {entries.length > 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase font-black text-slate-500">
                      <tr>
                        <th className="p-4">Date</th>
                        <th className="p-4">Project</th>
                        <th className="p-4">Time</th>
                        <th className="p-4">Location</th>
                        <th className="p-4 text-right">Hours</th>
                        <th className="p-4 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {entries.map(e => (
                        <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 font-bold text-slate-700">{e.date}</td>
                          <td className="p-4 font-black text-slate-900">{e.projectCode}</td>
                          <td className="p-4 font-bold text-slate-600">{e.startTime} - {e.endTime}</td>
                          <td className="p-4 text-slate-600 font-bold">{e.location} {e.isVehicleUsed && '🚗'}</td>
                          <td className="p-4 text-right font-black text-blue-700">{calculateHours(e.startTime, e.endTime).toFixed(2)}h</td>
                          <td className="p-4 text-center">
                            <div className="flex justify-center gap-3">
                              <button disabled={isSubmitted} onClick={() => handleEditClick(e)} className="text-slate-400 hover:text-blue-600 disabled:opacity-30 transition-colors"><Edit2 size={16}/></button>
                              <button disabled={isSubmitted} onClick={() => handleDelete(e.id)} className="text-slate-400 hover:text-rose-600 disabled:opacity-30 transition-colors"><Trash2 size={16}/></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 flex flex-col items-center justify-center text-slate-400">
                  <FileText size={48} className="opacity-20 mb-4"/>
                  <p className="font-bold text-slate-600">No timesheet entries found.</p>
                  <p className="text-sm mt-1">Add your first entry to get started.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================
            [뷰 2] 관리자 경영관리 모드 (Admin View) 
            ========================================= */}
        {viewMode === 'admin' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Admin Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Active Employees</p>
                  <p className="text-3xl font-black text-slate-900 mt-2">{aggregatedByEmployee.length}</p>
                </div>
                <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600"><Users size={28}/></div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Total Logged Hours</p>
                  <p className="text-3xl font-black text-blue-700 mt-2">{totalAdminHours.toFixed(1)}h</p>
                </div>
                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><BarChart3 size={28}/></div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Active Projects</p>
                  <p className="text-3xl font-black text-emerald-700 mt-2">{aggregatedByProject.length}</p>
                </div>
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600"><Briefcase size={28}/></div>
              </div>
            </div>

            {/* Admin Aggregation Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* 개인별 투입 시간 합계 */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2">
                  <Users size={18} className="text-indigo-400"/>
                  <h3 className="text-sm font-black text-white tracking-widest">개인별 총 근무 시간 (By Employee)</h3>
                </div>
                <div className="p-0 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase font-black text-slate-500">
                      <tr>
                        <th className="p-4">Rank</th>
                        <th className="p-4">Employee Name</th>
                        <th className="p-4 text-right">Total Hours</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {aggregatedByEmployee.map(([name, hours], idx) => (
                        <tr key={name} className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 font-black text-slate-400">#{idx + 1}</td>
                          <td className="p-4 font-black text-slate-800">{name}</td>
                          <td className="p-4 text-right font-black text-indigo-700">{hours.toFixed(2)}h</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 프로젝트/코드별 투입 시간 합계 */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
                <div className="bg-slate-800 px-6 py-4 flex items-center gap-2">
                  <Briefcase size={18} className="text-emerald-400"/>
                  <h3 className="text-sm font-black text-white tracking-widest">프로젝트별 투입 시간 (By Project Code)</h3>
                </div>
                <div className="p-0 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase font-black text-slate-500">
                      <tr>
                        <th className="p-4">Project / Code</th>
                        <th className="p-4 text-right">Allocated Hours</th>
                        <th className="p-4 text-right">Resource %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {aggregatedByProject.map(([code, hours]) => {
                        const percentage = ((hours / totalAdminHours) * 100).toFixed(1);
                        return (
                          <tr key={code} className="hover:bg-slate-50 transition-colors">
                            <td className="p-4 font-black text-slate-800">{code}</td>
                            <td className="p-4 text-right font-black text-emerald-700">{hours.toFixed(2)}h</td>
                            <td className="p-4 text-right font-bold text-slate-500">{percentage}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* 💡 Add/Edit Modal (Personal View에서만 호출됨) */}
      {isModalOpen && (
        <EntryModal 
          onClose={() => setIsModalOpen(false)} 
          onSave={handleSaveEntry} 
          initialData={editingEntry} 
        />
      )}
    </div>
  );
}

// --- 모달 컴포넌트 (지도 링크 유지) ---
function EntryModal({ onClose, onSave, initialData }: any) {
  const [formData, setFormData] = useState<TimeEntry>(initialData || {
    date: '2026-05-29',
    projectCode: 'Select project',
    startTime: '17:00',
    endTime: '18:00',
    location: '사무실 (Office)',
    isVehicleUsed: false,
    distance: '',
    remark: ''
  });

  const handleChange = (field: keyof TimeEntry, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if(formData.projectCode === 'Select project' || !formData.projectCode) {
      return alert("프로젝트를 선택해주세요.");
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-xl font-black text-slate-800">{initialData ? 'Edit Time Entry' : 'Add Time Entry'}</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-200 rounded-full transition-colors"><X size={20}/></button>
        </div>
        
        <div className="p-6 space-y-5 overflow-y-auto">
          <div>
            <label className="block text-xs font-black text-slate-500 mb-1.5">Date</label>
            <input type="date" value={formData.date} onChange={e => handleChange('date', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-500 mb-1.5">Project Code</label>
            <select value={formData.projectCode} onChange={e => handleChange('projectCode', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-blue-500 appearance-none">
              <option disabled>Select project</option>
              <option>PRJ-A (사옥 건축)</option>
              <option>PRJ-B (스마트 외벽)</option>
              <option>PRJ-C (유지보수)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-500 mb-1.5">Start Time</label>
              <input type="time" value={formData.startTime} onChange={e => handleChange('startTime', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 mb-1.5">End Time</label>
              <input type="time" value={formData.endTime} onChange={e => handleChange('endTime', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-blue-500" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-500 mb-1.5">Work Location</label>
            <select value={formData.location} onChange={e => handleChange('location', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-blue-500 appearance-none">
              <option>사무실 (Office)</option>
              <option>현장 (Site)</option>
              <option>재택 (WFH)</option>
            </select>
          </div>

          {/* 차량 운행 기록 및 지도 링크 영역 */}
          <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-black text-slate-700 flex items-center gap-2">🚗 차량 운행 기록 추가</label>
              <button 
                type="button"
                onClick={() => handleChange('isVehicleUsed', !formData.isVehicleUsed)}
                className={`w-12 h-6 rounded-full transition-colors relative ${formData.isVehicleUsed ? 'bg-blue-600' : 'bg-slate-300'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${formData.isVehicleUsed ? 'translate-x-6.5 left-6' : 'left-0.5'}`}></div>
              </button>
            </div>

            {formData.isVehicleUsed && (
              <div className="pt-2 space-y-4 animate-in fade-in slide-in-from-top-2">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5">운행 거리 (km)</label>
                  <input type="number" placeholder="예: 3.6" value={formData.distance} onChange={e => handleChange('distance', e.target.value)} className="w-full p-3 bg-white border border-slate-200 rounded-lg font-bold text-slate-700 focus:outline-none focus:border-blue-500" />
                </div>
                
                <div className="flex flex-col gap-2 pt-1">
                  <a href="https://map.naver.com/p/directions/-/-/-/car?c=15.00,0,0,2,dh" target="_blank" rel="noreferrer" className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1.5 transition-colors w-fit">
                    <Map size={14}/> 네이버 지도에서 거리 확인하기 <ExternalLink size={12}/>
                  </a>
                  <a href="https://www.google.com/maps?authuser=0" target="_blank" rel="noreferrer" className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1.5 transition-colors w-fit">
                    <Map size={14}/> 구글 지도에서 거리 확인하기 <ExternalLink size={12}/>
                  </a>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-black text-slate-500 mb-1.5">Remark (Optional)</label>
            <textarea placeholder="Add any notes about this entry..." rows={3} value={formData.remark} onChange={e => handleChange('remark', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-blue-500 resize-none"></textarea>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50">
          <button onClick={onClose} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-100 transition-colors">Cancel</button>
          <button onClick={handleSave} className="px-6 py-2.5 bg-slate-800 text-white font-black rounded-xl hover:bg-slate-900 transition-colors shadow-sm">Save Entry</button>
        </div>

      </div>
    </div>
  );
}