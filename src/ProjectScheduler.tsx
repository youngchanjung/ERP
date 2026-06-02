import React, { useState, useMemo } from 'react';
import { 
  Calendar, CheckCircle, Clock, AlertTriangle, 
  BarChart, Download, Plus, Search, Filter, 
  AlignLeft, Users, ChevronRight, PlayCircle
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '프로젝트 마스터 스케줄러', desc: '전체 프로젝트의 진척도, 세부 작업(WBS) 및 리소스 일정을 통합 관리합니다.',
    btnExport: '일정표 다운로드', btnAdd: '신규 태스크 추가',
    
    kpiTotal: '진행 중인 프로젝트', kpiProgress: '평균 진척도', 
    kpiDelayed: '지연된 태스크', kpiResources: '투입 인력 (Active)',
    
    colTask: '작업명 (Task / WBS)', colAssignee: '담당자', colTimeline: '일정 (Start - End)', 
    colProgress: '진척도 (Progress)', colStatus: '상태',
    
    statusPending: '대기 중', statusInProgress: '진행 중', statusCompleted: '완료', statusDelayed: '지연됨',
    
    searchPlaceholder: '작업명, 프로젝트 또는 담당자 검색',
    filterAll: '전체 상태',
    alertNoData: '다운로드할 데이터가 없습니다.',
    csvHeaders: '프로젝트,작업명,담당자,부서,시작일,종료일,진척도(%),상태'
  },
  EN: { 
    title: 'Project Master Scheduler', desc: 'Manage overall project progress, detailed tasks (WBS), and resource schedules.',
    btnExport: 'Export Schedule', btnAdd: 'Add New Task',
    
    kpiTotal: 'Active Projects', kpiProgress: 'Avg. Progress', 
    kpiDelayed: 'Delayed Tasks', kpiResources: 'Active Resources',
    
    colTask: 'Task Name (WBS)', colAssignee: 'Assignee', colTimeline: 'Timeline (Start - End)', 
    colProgress: 'Progress', colStatus: 'Status',
    
    statusPending: 'Pending', statusInProgress: 'In Progress', statusCompleted: 'Completed', statusDelayed: 'Delayed',
    
    searchPlaceholder: 'Search task, project or assignee',
    filterAll: 'All Statuses',
    alertNoData: 'No data to download.',
    csvHeaders: 'Project,TaskName,Assignee,Department,StartDate,EndDate,Progress(%),Status'
  },
  VN: { 
    title: 'Lịch trình Dự án Tổng thể', desc: 'Quản lý tiến độ dự án, các công việc chi tiết (WBS) và lịch trình nguồn lực.',
    btnExport: 'Xuất Lịch trình', btnAdd: 'Thêm Công việc',
    
    kpiTotal: 'Dự án Đang chạy', kpiProgress: 'Tiến độ TB', 
    kpiDelayed: 'Công việc Trễ', kpiResources: 'Nhân sự tham gia',
    
    colTask: 'Tên Công việc (WBS)', colAssignee: 'Người phụ trách', colTimeline: 'Lịch trình', 
    colProgress: 'Tiến độ', colStatus: 'Trạng thái',
    
    statusPending: 'Chờ xử lý', statusInProgress: 'Đang tiến hành', statusCompleted: 'Hoàn thành', statusDelayed: 'Bị trễ',
    
    searchPlaceholder: 'Tìm công việc, dự án hoặc người phụ trách',
    filterAll: 'Tất cả trạng thái',
    alertNoData: 'Không có dữ liệu để tải xuống.',
    csvHeaders: 'DuAn,CongViec,NguoiPhuTrach,PhongBan,NgayBatDau,NgayKetThuc,TienDo(%),TrangThai'
  }
};

type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DELAYED';

interface ProjectTask {
  id: string;
  project: string;
  name: string;
  assignee: string;
  department: string;
  startDate: string;
  endDate: string;
  progress: number;
  status: TaskStatus;
}

const mockTasks: ProjectTask[] = [
  { id: 'TSK-001', project: 'iues-erp-server', name: 'Prisma Schema 설계 및 DB Push', assignee: '백엔드팀', department: '개발부', startDate: '2026-05-01', endDate: '2026-05-10', progress: 100, status: 'COMPLETED' },
  { id: 'TSK-002', project: 'iues-erp-server', name: 'PostgreSQL 연동 및 마이그레이션 테스트', assignee: 'DBA 파트', department: '인프라팀', startDate: '2026-05-11', endDate: '2026-05-18', progress: 85, status: 'IN_PROGRESS' },
  { id: 'TSK-003', project: 'Simulator UI', name: '시뮬레이터 레이아웃 설계 (KR/VN 영역 분리)', assignee: '프론트엔드팀', department: '개발부', startDate: '2026-05-15', endDate: '2026-05-25', progress: 60, status: 'DELAYED' },
  { id: 'TSK-004', project: 'Simulator UI', name: '베트남(VN) 데이터 입력 폼 및 다국어 적용', assignee: '프론트엔드팀', department: '개발부', startDate: '2026-05-20', endDate: '2026-06-05', progress: 10, status: 'IN_PROGRESS' },
  { id: 'TSK-005', project: 'ISO Cert', name: 'ISO 9001 성과 관리 메뉴 개발', assignee: '시스템통합팀', department: '기획부', startDate: '2026-06-01', endDate: '2026-06-15', progress: 0, status: 'PENDING' },
];

export default function ProjectScheduler({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [tasks] = useState<ProjectTask[]>(mockTasks);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          task.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.assignee.toLowerCase().includes(searchTerm.toLowerCase());
      const matchFilter = filterStatus === 'All' || task.status === filterStatus;
      return matchSearch && matchFilter;
    });
  }, [searchTerm, filterStatus, tasks]);

  const stats = useMemo(() => {
    const projects = new Set(tasks.map(t => t.project)).size;
    const delayed = tasks.filter(t => t.status === 'DELAYED').length;
    const totalProgress = tasks.reduce((acc, curr) => acc + curr.progress, 0) / tasks.length;
    const resources = new Set(tasks.map(t => t.assignee)).size;
    
    return { projects, delayed, avgProgress: totalProgress.toFixed(1), resources };
  }, [tasks]);

  // 💡 탐색기를 이용한 엑셀(CSV) 다운로드 기능
  const handleExport = async () => {
    if (filteredTasks.length === 0) return alert(t.alertNoData);

    let csvContent = '\uFEFF'; // BOM
    csvContent += `${t.csvHeaders}\n`;

    filteredTasks.forEach(task => {
      csvContent += `"${task.project}","${task.name}","${task.assignee}","${task.department}","${task.startDate}","${task.endDate}",${task.progress},"${task.status}"\n`;
    });

    const exportFileName = `Project_Scheduler_${new Date().toISOString().split('T')[0]}.csv`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: exportFileName,
          types: [{ description: 'Excel (CSV)', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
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

  const getStatusUI = (status: TaskStatus) => {
    switch (status) {
      case 'COMPLETED': return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: CheckCircle, label: t.statusCompleted, bar: 'bg-emerald-500' };
      case 'IN_PROGRESS': return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: PlayCircle, label: t.statusInProgress, bar: 'bg-blue-500' };
      case 'DELAYED': return { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-300', icon: AlertTriangle, label: t.statusDelayed, bar: 'bg-rose-500' };
      case 'PENDING': return { bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-200', icon: Clock, label: t.statusPending, bar: 'bg-slate-300' };
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-indigo-100 rounded-xl"><Calendar size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* 💡 handleExport 함수 연결 */}
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={16}/> {t.btnExport}
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Plus size={16}/> {t.btnAdd}
          </button>
        </div>
      </div>

      {/* KPI Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-indigo-300">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><AlignLeft size={14} className="text-indigo-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.projects} <span className="text-base font-bold text-slate-500">PJT</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-blue-300">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><BarChart size={14} className="text-blue-500"/> {t.kpiProgress}</p>
          <p className="text-3xl font-black text-slate-800">{stats.avgProgress} <span className="text-xl font-bold text-slate-500">%</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden transition-all">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><AlertTriangle size={14}/> {t.kpiDelayed}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{stats.delayed} <span className="text-base font-bold text-rose-500">건</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Users size={14} className="text-emerald-500"/> {t.kpiResources}</p>
          <p className="text-3xl font-black text-slate-800">{stats.resources} <span className="text-base font-bold text-slate-500">팀/파트</span></p>
        </div>
      </div>

      {/* Main Scheduler Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Toolbar */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-10">
          <div className="relative w-full sm:w-96">
            <input 
              type="text" 
              value={searchTerm} 
              onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          
          <div className="relative">
            <select 
              value={filterStatus} 
              onChange={e => setFilterStatus(e.target.value)}
              className="appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="All">{t.filterAll}</option>
              <option disabled>──────────</option>
              <option value="IN_PROCESS">{t.statusInProgress}</option>
              <option value="COMPLETED">{t.statusCompleted}</option>
              <option value="DELAYED">{t.statusDelayed}</option>
              <option value="PENDING">{t.statusPending}</option>
            </select>
            <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
          </div>
        </div>

        {/* Task List & Gantt/Progress View */}
        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-80">{t.colTask}</th>
                <th className="p-4 w-40">{t.colAssignee}</th>
                <th className="p-4 w-48">{t.colTimeline}</th>
                <th className="p-4">{t.colProgress}</th>
                <th className="p-4 text-center pr-6 w-36">{t.colStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTasks.map((task) => {
                const ui = getStatusUI(task.status);
                const Icon = ui.icon;

                return (
                  <tr key={task.id} className="transition-colors hover:bg-slate-50 group">
                    {/* Task Info */}
                    <td className="p-4 pl-6">
                      <div className="flex items-start gap-2">
                        <ChevronRight size={16} className="text-slate-300 mt-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"/>
                        <div>
                          <p className="text-[10px] font-black text-indigo-500 tracking-widest mb-0.5">{task.project}</p>
                          <p className="font-black text-slate-900 leading-snug">{task.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 mt-1">{task.id}</p>
                        </div>
                      </div>
                    </td>
                    
                    {/* Assignee */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-xs font-black shrink-0">
                          {task.assignee.substring(0, 1)}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-700 text-sm">{task.assignee}</span>
                          <span className="text-[10px] text-slate-400 font-bold">{task.department}</span>
                        </div>
                      </div>
                    </td>
                    
                    {/* Timeline */}
                    <td className="p-4">
                      <div className="flex flex-col gap-1 text-xs font-bold text-slate-600">
                        <div className="flex items-center gap-1.5"><Calendar size={12} className="text-slate-400"/> {task.startDate}</div>
                        <div className="flex items-center gap-1.5"><Calendar size={12} className={task.status === 'DELAYED' ? 'text-rose-500' : 'text-slate-400'}/> {task.endDate}</div>
                      </div>
                    </td>
                    
                    {/* Visual Progress Bar */}
                    <td className="p-4">
                      <div className="flex flex-col gap-1.5 pr-4">
                        <div className="flex justify-between items-center text-xs font-black">
                          <span className="text-slate-500">진척률</span>
                          <span className="text-slate-800">{task.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${ui.bar}`} 
                            style={{ width: `${task.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="p-4 text-center pr-6">
                      <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider border w-full shadow-sm ${ui.bg} ${ui.text} ${ui.border}`}>
                        <Icon size={12}/> {ui.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
              
              {filteredTasks.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <Calendar size={48} className="mb-4 opacity-20"/>
                      <p className="font-black text-lg text-slate-600">조회된 프로젝트 일정이 없습니다.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}