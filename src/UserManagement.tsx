import React, { useState, useMemo } from 'react';
import { 
  Users, Shield, Lock, Unlock, Edit, Search, 
  Download, Filter, UserCheck, Building2, 
  Mail, ShieldAlert, CheckCircle, XCircle, 
  UserX, X, Save, RefreshCw, UserPlus, Clock, Settings
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '사용자 및 권한 관리', desc: 'HR 입사자 정보를 연동하여 ERP 계정을 승인하고, 각 모듈별 상세 접근 권한을 관리합니다.',
    searchPlaceholder: '이름, 아이디(이메일), 사번 검색',
    btnExport: '목록 다운로드', btnSyncHr: 'HR 연동 동기화',
    
    tabActive: '활성 및 잠금 계정', tabPending: '계정 승인 대기',
    
    kpiTotal: '활성 사용자', kpiPending: '승인 대기자', 
    kpiLocked: '잠금 계정', kpiAdmins: '시스템 관리자',
    
    colUserInfo: '사용자 정보 (이름/사번)', colDept: '소속 부서', colPermissions: '주요 접근 권한', 
    colLastLogin: '최근 접속일시', colStatus: '계정 상태', colAction: '관리',
    
    statusActive: '정상 가동', statusLocked: '접속 차단', statusPending: '가입 대기',
    
    btnEdit: '권한 수정', btnApprove: '계정 승인 및 권한 부여', btnLock: '잠금', btnUnlock: '잠금 해제',
    
    modalTitleEdit: '사용자 권한 설정', modalTitleApprove: '신규 입사자 계정 승인',
    lblEmpId: '사원 번호', lblName: '이름', lblEmail: '아이디 (이메일)', lblDept: '소속 부서',
    
    permNone: '접근 차단', permRead: '단순 조회', permWrite: '등록 및 수정', permFull: '전체 관리(승인)',
    
    alertSaved: '사용자 정보 및 권한이 성공적으로 저장되었습니다.',
    alertApproved: '계정이 승인되어 활성화되었습니다.',
    alertStatusChanged: '계정 접속 상태가 변경되었습니다.'
  },
  EN: { 
    title: 'User & Role Management', desc: 'Approve ERP accounts linked from HR and manage detailed access permissions per module.',
    searchPlaceholder: 'Search name, ID, Emp No',
    btnExport: 'Export', btnSyncHr: 'Sync HR',
    
    tabActive: 'Active & Locked', tabPending: 'Pending Approvals',
    
    kpiTotal: 'Active Users', kpiPending: 'Pending', 
    kpiLocked: 'Locked', kpiAdmins: 'System Admins',
    
    colUserInfo: 'User Info', colDept: 'Department', colPermissions: 'Key Permissions', 
    colLastLogin: 'Last Login', colStatus: 'Status', colAction: 'Actions',
    
    statusActive: 'Active', statusLocked: 'Locked', statusPending: 'Pending',
    
    btnEdit: 'Edit Perms', btnApprove: 'Approve & Setup', btnLock: 'Lock', btnUnlock: 'Unlock',
    
    modalTitleEdit: 'User Permission Setup', modalTitleApprove: 'Approve New Employee',
    lblEmpId: 'Emp No.', lblName: 'Name', lblEmail: 'Email', lblDept: 'Department',
    
    permNone: 'No Access', permRead: 'Read Only', permWrite: 'Read/Write', permFull: 'Full Admin',
    
    alertSaved: 'User permissions saved successfully.',
    alertApproved: 'Account approved and activated.',
    alertStatusChanged: 'Account status updated.'
  },
  VN: { 
    title: 'Quản lý Người dùng & Quyền', desc: 'Phê duyệt tài khoản ERP từ HR và quản lý quyền truy cập chi tiết cho từng mô-đun.',
    searchPlaceholder: 'Tìm tên, ID, Mã NV',
    btnExport: 'Xuất', btnSyncHr: 'Đồng bộ HR',
    
    tabActive: 'Hoạt động & Bị khóa', tabPending: 'Chờ Phê duyệt',
    
    kpiTotal: 'Ng.dùng H.động', kpiPending: 'Chờ duyệt', 
    kpiLocked: 'Bị khóa', kpiAdmins: 'Quản trị hệ thống',
    
    colUserInfo: 'Thông tin NV', colDept: 'Phòng ban', colPermissions: 'Quyền chính', 
    colLastLogin: 'Đăng nhập Cuối', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusActive: 'Hoạt động', statusLocked: 'Bị khóa', statusPending: 'Chờ duyệt',
    
    btnEdit: 'Sửa Quyền', btnApprove: 'Duyệt & Cấp quyền', btnLock: 'Khóa', btnUnlock: 'Mở khóa',
    
    modalTitleEdit: 'Cài đặt Quyền', modalTitleApprove: 'Duyệt Nhân viên mới',
    lblEmpId: 'Mã NV', lblName: 'Tên', lblEmail: 'Email', lblDept: 'Phòng ban',
    
    permNone: 'Cấm T.cập', permRead: 'Chỉ xem', permWrite: 'Ghi/Sửa', permFull: 'Toàn quyền',
    
    alertSaved: 'Đã lưu quyền người dùng thành công.',
    alertApproved: 'Tài khoản đã được duyệt và kích hoạt.',
    alertStatusChanged: 'Trạng thái tài khoản đã được cập nhật.'
  }
};

type StatusType = 'ACTIVE' | 'LOCKED' | 'PENDING';
type PermLevel = 'NONE' | 'READ' | 'WRITE' | 'FULL';

interface UserPermissions {
  sales: PermLevel;
  hr: PermLevel;
  scm: PermLevel;
  mfg: PermLevel;
  qa: PermLevel;
  finance: PermLevel;
  system: PermLevel;
}

interface UserData {
  id: string;
  empId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  status: StatusType;
  lastLogin: string;
  permissions: UserPermissions;
}

const MODULES = [
  { key: 'sales', label: '영업 / CRM' },
  { key: 'hr', label: '인사 / 경영' },
  { key: 'scm', label: '구매 / SCM' },
  { key: 'mfg', label: '생산 / 기술' },
  { key: 'qa', label: '품질 / 자산' },
  { key: 'finance', label: '재무 / 결산' },
  { key: 'system', label: '시스템 관리' }
];

const defaultPerms: UserPermissions = { sales: 'NONE', hr: 'NONE', scm: 'NONE', mfg: 'NONE', qa: 'NONE', finance: 'NONE', system: 'NONE' };
const adminPerms: UserPermissions = { sales: 'FULL', hr: 'FULL', scm: 'FULL', mfg: 'FULL', qa: 'FULL', finance: 'FULL', system: 'FULL' };

const initialUsers: UserData[] = [
  { id: 'U001', empId: 'EMP-2001', name: '김대표', email: 'ceo@iues-erp.com', phone: '010-1111-2222', department: '경영지원부', status: 'ACTIVE', lastLogin: '2026-06-01 09:15:22', permissions: adminPerms },
  { id: 'U002', empId: 'EMP-2002', name: '이시스템', email: 'admin@iues-erp.com', phone: '010-2222-3333', department: 'IT/시스템부', status: 'ACTIVE', lastLogin: '2026-06-01 08:30:10', permissions: adminPerms },
  { id: 'U003', empId: 'EMP-2105', name: '박생산', email: 'prod.park@iues-erp.com', phone: '010-3333-4444', department: '생산부', status: 'ACTIVE', lastLogin: '2026-06-01 07:55:01', permissions: { ...defaultPerms, mfg: 'FULL', qa: 'READ', scm: 'READ' } },
  { id: 'U004', empId: 'EMP-2108', name: '최품질', email: 'qa.choi@iues-erp.com', phone: '010-4444-5555', department: '품질보증부', status: 'ACTIVE', lastLogin: '2026-05-31 18:20:45', permissions: { ...defaultPerms, qa: 'FULL', mfg: 'READ' } },
  { id: 'U005', empId: 'EMP-2250', name: '정자재', email: 'mat.jung@iues-erp.com', phone: '010-5555-6666', department: '구매/자재부', status: 'LOCKED', lastLogin: '2026-05-15 11:10:00', permissions: { ...defaultPerms, scm: 'WRITE', finance: 'READ' } },
  
  // 💡 HR 연동으로 생성된 신규 입사자 승인 대기 리스트
  { id: 'U006', empId: 'EMP-2301', name: '강신입', email: 'new.kang@iues-erp.com', phone: '010-9999-8888', department: '영업부', status: 'PENDING', lastLogin: '-', permissions: defaultPerms },
  { id: 'U007', empId: 'EMP-2302', name: '윤회계', email: 'yoon.acc@iues-erp.com', phone: '010-7777-6666', department: '재무/결산부', status: 'PENDING', lastLogin: '-', permissions: defaultPerms },
];

export default function UserManagement({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [activeTab, setActiveTab] = useState<'ACTIVE' | 'PENDING'>('ACTIVE');
  const [users, setUsers] = useState<UserData[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');

  // 모달 State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editUser, setEditUser] = useState<UserData | null>(null);
  const [tempPerms, setTempPerms] = useState<UserPermissions>(defaultPerms);

  const activeUsers = users.filter(u => u.status !== 'PENDING');
  const pendingUsers = users.filter(u => u.status === 'PENDING');

  const displayList = useMemo(() => {
    const list = activeTab === 'ACTIVE' ? activeUsers : pendingUsers;
    return list.filter(u => 
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.empId.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [activeTab, activeUsers, pendingUsers, searchTerm]);

  const stats = useMemo(() => {
    return {
      activeCount: users.filter(u => u.status === 'ACTIVE').length,
      pendingCount: pendingUsers.length,
      lockedCount: users.filter(u => u.status === 'LOCKED').length,
      admins: users.filter(u => u.permissions.system === 'FULL').length
    };
  }, [users, pendingUsers]);

  const handleOpenModal = (user: UserData) => {
    setEditUser(user);
    setTempPerms({ ...user.permissions });
    setIsModalOpen(true);
  };

  const handleSavePerms = () => {
    if (!editUser) return;

    setUsers(users.map(u => {
      if (u.id === editUser.id) {
        return { 
          ...u, 
          permissions: tempPerms, 
          status: u.status === 'PENDING' ? 'ACTIVE' : u.status // 대기자면 활성화
        };
      }
      return u;
    }));
    
    setIsModalOpen(false);
    alert(editUser.status === 'PENDING' ? t.alertApproved : t.alertSaved);
  };

  const handleToggleStatus = (id: string) => {
    setUsers(users.map(u => {
      if (u.id === id) {
        return { ...u, status: u.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE' };
      }
      return u;
    }));
    alert(t.alertStatusChanged);
  };

  const getAvatarColor = (name: string) => {
    const colors = ['bg-blue-500', 'bg-indigo-500', 'bg-violet-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500'];
    const index = name.length % colors.length;
    return colors[index];
  };

  const getPermBadge = (level: PermLevel) => {
    switch(level) {
      case 'FULL': return <span className="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded text-[10px] font-black border border-indigo-200">FULL</span>;
      case 'WRITE': return <span className="bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded text-[10px] font-black border border-emerald-200">WRITE</span>;
      case 'READ': return <span className="bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded text-[10px] font-black border border-sky-200">READ</span>;
      case 'NONE': return <span className="bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded text-[10px] font-bold border border-slate-200">-</span>;
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* 💡 Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><Shield size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16}/> {t.btnExport}
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <RefreshCw size={16}/> {t.btnSyncHr}
          </button>
        </div>
      </div>

      {/* 💡 KPI Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><CheckCircle size={14} className="text-emerald-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.activeCount} <span className="text-base font-bold text-slate-500">명</span></p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-amber-600 flex items-center gap-1.5 mb-2 relative z-10"><Clock size={14}/> {t.kpiPending}</p>
          <p className="text-3xl font-black text-amber-700 relative z-10">{stats.pendingCount} <span className="text-base font-bold text-amber-500">명</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><Lock size={14}/> {t.kpiLocked}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{stats.lockedCount} <span className="text-base font-bold text-rose-500">계정</span></p>
        </div>
        <div className="bg-indigo-900 p-6 rounded-2xl shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-indigo-300 flex items-center gap-1.5 mb-2 relative z-10"><ShieldAlert size={14}/> {t.kpiAdmins}</p>
          <p className="text-3xl font-black text-white relative z-10">{stats.admins} <span className="text-base font-bold text-indigo-400">명</span></p>
        </div>
      </div>

      {/* 💡 Tabs & Main Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Toolbar & Tabs */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4 sticky top-0 z-10">
          
          <div className="flex gap-2 w-full lg:w-auto bg-slate-200/50 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('ACTIVE')}
              className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-2 rounded-lg text-sm font-black transition-all ${activeTab === 'ACTIVE' ? 'bg-white text-indigo-700 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Users size={16}/> {t.tabActive}
            </button>
            <button 
              onClick={() => setActiveTab('PENDING')}
              className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-2 rounded-lg text-sm font-black transition-all ${activeTab === 'PENDING' ? 'bg-white text-amber-600 shadow-sm border border-amber-200' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <UserPlus size={16}/> {t.tabPending}
              {stats.pendingCount > 0 && <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{stats.pendingCount}</span>}
            </button>
          </div>

          <div className="relative w-full lg:w-96">
            <input 
              type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1250px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-64">{t.colUserInfo}</th>
                <th className="p-4 w-36">{t.colDept}</th>
                <th className="p-4 w-96 text-center">{t.colPermissions}</th>
                <th className="p-4 text-center w-40">{t.colLastLogin}</th>
                <th className="p-4 text-center w-32">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-48">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayList.map((user) => {
                const isActive = user.status === 'ACTIVE';
                const isPending = user.status === 'PENDING';

                return (
                  <tr key={user.id} className={`transition-colors hover:bg-slate-50 ${user.status === 'LOCKED' ? 'opacity-60 bg-slate-50' : ''} ${isPending ? 'bg-amber-50/30' : ''}`}>
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm shadow-sm ${getAvatarColor(user.name)}`}>
                          {user.name.substring(0, 1)}
                        </div>
                        <div className="flex flex-col">
                          <p className="font-black text-slate-900">{user.name} <span className="text-[10px] font-bold text-slate-400 ml-1">({user.empId})</span></p>
                          <div className="flex items-center gap-1 mt-0.5 text-xs font-bold text-slate-500">
                            <Mail size={10} className="text-slate-400"/> {user.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="text-sm font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">{user.department}</span>
                    </td>
                    
                    <td className="p-4 text-center">
                      {isPending ? (
                        <span className="text-xs font-bold text-amber-500 italic">승인 대기 중 (권한 미설정)</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5 justify-center">
                          {user.permissions.system === 'FULL' ? (
                            <span className="bg-slate-800 text-white px-2 py-0.5 rounded text-[10px] font-black tracking-wider border border-slate-900">MASTER ADMIN</span>
                          ) : (
                            <>
                              {user.permissions.sales !== 'NONE' && <span className="flex gap-1 items-center bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-600">영업: {getPermBadge(user.permissions.sales)}</span>}
                              {user.permissions.mfg !== 'NONE' && <span className="flex gap-1 items-center bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-600">생산: {getPermBadge(user.permissions.mfg)}</span>}
                              {user.permissions.qa !== 'NONE' && <span className="flex gap-1 items-center bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-600">품질: {getPermBadge(user.permissions.qa)}</span>}
                              {user.permissions.scm !== 'NONE' && <span className="flex gap-1 items-center bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-600">구매: {getPermBadge(user.permissions.scm)}</span>}
                              {user.permissions.finance !== 'NONE' && <span className="flex gap-1 items-center bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-600">재무: {getPermBadge(user.permissions.finance)}</span>}
                              {user.permissions.hr !== 'NONE' && <span className="flex gap-1 items-center bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-600">인사: {getPermBadge(user.permissions.hr)}</span>}
                            </>
                          )}
                        </div>
                      )}
                    </td>

                    <td className="p-4 text-center text-xs font-bold text-slate-500">
                      {user.lastLogin}
                    </td>
                    
                    <td className="p-4 text-center">
                      {isActive && <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg shadow-sm"><CheckCircle size={12}/> {t.statusActive}</span>}
                      {user.status === 'LOCKED' && <span className="inline-flex items-center gap-1 text-[11px] font-black text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg shadow-sm"><UserX size={12}/> {t.statusLocked}</span>}
                      {isPending && <span className="inline-flex items-center gap-1 text-[11px] font-black text-amber-600 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-lg shadow-sm animate-pulse"><Clock size={12}/> {t.statusPending}</span>}
                    </td>

                    <td className="p-4 text-center pr-6">
                      <div className="flex flex-wrap gap-2 justify-center items-center">
                        {isPending ? (
                          <button 
                            onClick={() => handleOpenModal(user)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors"
                          >
                            <UserCheck size={12}/> {t.btnApprove}
                          </button>
                        ) : (
                          <>
                            <button 
                              onClick={() => handleOpenModal(user)}
                              className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 rounded-lg text-[11px] font-black shadow-sm transition-colors"
                            >
                              <Settings size={12}/> {t.btnEdit}
                            </button>
                            
                            <button 
                              onClick={() => handleToggleStatus(user.id)}
                              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-black shadow-sm transition-colors border ${isActive ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'}`}
                            >
                              {isActive ? <Lock size={12}/> : <Unlock size={12}/>}
                              {isActive ? t.btnLock : t.btnUnlock}
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              
              {displayList.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-16 text-center">
                    <p className="font-black text-lg text-slate-400">데이터가 없습니다.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 세부 권한 설정 및 승인 모달 */}
      {isModalOpen && editUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:hidden p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className={`text-white px-6 py-4 flex justify-between items-center ${editUser.status === 'PENDING' ? 'bg-amber-600' : 'bg-indigo-900'}`}>
              <div className="flex items-center gap-2">
                {editUser.status === 'PENDING' ? <UserCheck size={20}/> : <Settings size={20}/>}
                <h2 className="text-lg font-black">{editUser.status === 'PENDING' ? t.modalTitleApprove : t.modalTitleEdit}</h2>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                <X size={20} className="text-white"/>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 1. 기본 인적사항 (읽기 전용) */}
              <div className="grid grid-cols-2 gap-4 bg-white p-4 border border-slate-200 rounded-xl">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{t.lblEmpId}</label>
                  <p className="text-sm font-black text-slate-800">{editUser.empId}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{t.lblName}</label>
                  <p className="text-sm font-black text-slate-800">{editUser.name}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{t.lblEmail}</label>
                  <p className="text-sm font-black text-slate-800">{editUser.email}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{t.lblDept}</label>
                  <p className="text-sm font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded w-fit">{editUser.department}</p>
                </div>
              </div>

              {/* 2. 카테고리별 세밀한 권한 설정 */}
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 border-b border-slate-200 pb-2">
                  <Shield size={16} className="text-indigo-600"/> 카테고리별 세부 권한 설정
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MODULES.map(mod => (
                    <div key={mod.key} className="flex justify-between items-center bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                      <span className="text-xs font-black text-slate-700">{mod.label}</span>
                      <select 
                        value={tempPerms[mod.key as keyof UserPermissions]} 
                        onChange={e => setTempPerms({...tempPerms, [mod.key]: e.target.value as PermLevel})}
                        className={`text-xs font-bold border-0 bg-transparent cursor-pointer focus:outline-none focus:ring-0 text-right
                          ${tempPerms[mod.key as keyof UserPermissions] === 'NONE' ? 'text-slate-400' : 
                            tempPerms[mod.key as keyof UserPermissions] === 'READ' ? 'text-sky-600' : 
                            tempPerms[mod.key as keyof UserPermissions] === 'WRITE' ? 'text-emerald-600' : 'text-indigo-600'}`}
                      >
                        <option value="NONE">{t.permNone}</option>
                        <option value="READ">{t.permRead}</option>
                        <option value="WRITE">{t.permWrite}</option>
                        <option value="FULL">{t.permFull}</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button 
                onClick={handleSavePerms} 
                className={`px-5 py-2.5 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2 transition-colors ${editUser.status === 'PENDING' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}
              >
                <Save size={16}/> {editUser.status === 'PENDING' ? t.btnApprove : t.btnSave}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}