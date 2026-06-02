import React, { useState } from 'react';
import { 
  Settings, Globe, Users, Link as LinkIcon, Shield, 
  Save, Building2, Clock, Database, Lock, Key, 
  MonitorSmartphone, Bell, RefreshCw, Server
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';
type TabType = 'GENERAL' | 'USERS' | 'INTEGRATION' | 'SECURITY';

const translations = {
  KO: { 
    title: '통합 시스템 환경 설정', desc: 'IUES 전사 시스템의 기본 환경, 사용자 권한, 데이터 연동 및 보안 정책을 관리합니다.',
    btnSave: '변경사항 일괄 저장',
    
    tabGeneral: '일반 설정', tabUsers: '사용자 및 권한', tabIntegration: '연동 및 API', tabSecurity: '보안 및 백업',
    
    // General
    secCompany: '회사 및 시스템 정보', lblCompanyName: '회사명 (법인명)', lblSystemName: '시스템 명칭',
    secRegional: '지역 및 언어', lblDefaultLang: '시스템 기본 언어', lblTimezone: '표준 타임존',
    
    // Users
    secUserPolicy: '사용자 접속 정책', lblAutoLogout: '자동 로그아웃 (분)', lblMaxFailed: '최대 로그인 실패 허용 (회)',
    secRoles: '권한 그룹 요약', colRole: '권한 그룹', colUsers: '할당된 사용자 수', colAccess: '접근 레벨',
    
    // Integration
    secApi: '외부 API 및 ERP 연동', lblApiEndpoint: 'ERP 연동 API 엔드포인트 URL', lblApiKey: '통합 API 인증 키',
    secSync: '데이터 동기화', lblSyncInterval: '마스터 데이터 동기화 주기',
    
    // Security
    secAuth: '인증 및 보안', lblTwoFactor: '2단계 인증 (2FA) 강제 적용', lblPasswordExpiry: '비밀번호 변경 주기 (일)',
    secBackup: '데이터베이스 백업', lblLastBackup: '최근 백업 일시', btnBackup: '지금 수동 백업 실행',
    
    alertSaved: '시스템 설정이 성공적으로 저장 및 반영되었습니다.',
    alertBackup: '데이터베이스 수동 백업이 백그라운드에서 시작되었습니다.'
  },
  EN: { 
    title: 'Integrated System Settings', desc: 'Manage basic environments, user roles, data integration, and security policies of the IUES.',
    btnSave: 'Save All Changes',
    
    tabGeneral: 'General', tabUsers: 'Users & Roles', tabIntegration: 'Integration & API', tabSecurity: 'Security & Backup',
    
    secCompany: 'Company & System Info', lblCompanyName: 'Company Name', lblSystemName: 'System Name',
    secRegional: 'Region & Language', lblDefaultLang: 'Default Language', lblTimezone: 'Timezone',
    
    secUserPolicy: 'User Access Policy', lblAutoLogout: 'Auto Logout (Mins)', lblMaxFailed: 'Max Failed Logins',
    secRoles: 'Role Groups Summary', colRole: 'Role Group', colUsers: 'Assigned Users', colAccess: 'Access Level',
    
    secApi: 'External API & ERP Sync', lblApiEndpoint: 'ERP API Endpoint URL', lblApiKey: 'Integration API Key',
    secSync: 'Data Synchronization', lblSyncInterval: 'Master Data Sync Interval',
    
    secAuth: 'Authentication & Security', lblTwoFactor: 'Enforce 2FA', lblPasswordExpiry: 'Password Expiry (Days)',
    secBackup: 'Database Backup', lblLastBackup: 'Last Backup Date', btnBackup: 'Run Manual Backup Now',
    
    alertSaved: 'System settings have been successfully saved and applied.',
    alertBackup: 'Manual database backup has started in the background.'
  },
  VN: { 
    title: 'Cài đặt Hệ thống Tích hợp', desc: 'Quản lý môi trường cơ bản, phân quyền người dùng, tích hợp dữ liệu và chính sách bảo mật của IUES.',
    btnSave: 'Lưu tất cả thay đổi',
    
    tabGeneral: 'Cài đặt Chung', tabUsers: 'Người dùng & Quyền', tabIntegration: 'Tích hợp & API', tabSecurity: 'Bảo mật & Sao lưu',
    
    secCompany: 'Thông tin Công ty & Hệ thống', lblCompanyName: 'Tên Công ty', lblSystemName: 'Tên Hệ thống',
    secRegional: 'Khu vực & Ngôn ngữ', lblDefaultLang: 'Ngôn ngữ Mặc định', lblTimezone: 'Múi giờ',
    
    secUserPolicy: 'Chính sách Truy cập', lblAutoLogout: 'Tự động Đăng xuất (Phút)', lblMaxFailed: 'Lần đăng nhập sai tối đa',
    secRoles: 'Tóm tắt Nhóm Quyền', colRole: 'Nhóm Quyền', colUsers: 'Người dùng', colAccess: 'Mức truy cập',
    
    secApi: 'API Ngoài & Đồng bộ ERP', lblApiEndpoint: 'URL Endpoint API ERP', lblApiKey: 'Khóa API Tích hợp',
    secSync: 'Đồng bộ Dữ liệu', lblSyncInterval: 'Chu kỳ Đồng bộ Dữ liệu gốc',
    
    secAuth: 'Xác thực & Bảo mật', lblTwoFactor: 'Bắt buộc 2FA', lblPasswordExpiry: 'Hạn Đổi Mật khẩu (Ngày)',
    secBackup: 'Sao lưu Cơ sở dữ liệu', lblLastBackup: 'Lần sao lưu cuối', btnBackup: 'Chạy Sao lưu Thủ công',
    
    alertSaved: 'Cài đặt hệ thống đã được lưu và áp dụng thành công.',
    alertBackup: 'Quá trình sao lưu cơ sở dữ liệu thủ công đã bắt đầu trong nền.'
  }
};

export default function SystemSettingsManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [activeTab, setActiveTab] = useState<TabType>('GENERAL');
  
  // 💡 가상의 환경 설정 State
  const [settings, setSettings] = useState({
    companyName: 'IUES Vina Co., Ltd.',
    systemName: 'IUES Smart Factory ERP',
    defaultLang: currentLang,
    timezone: 'Asia/Ho_Chi_Minh',
    autoLogout: 30,
    maxFailed: 5,
    apiEndpoint: 'https://api.iues-erp.com/v1/sync',
    apiKey: 'sk_live_9f8b7c6d5e4a3b2c1d0f',
    syncInterval: '15',
    enforce2FA: false,
    passwordExpiry: 90,
    lastBackup: '2026-06-01 02:00:00 (Auto)'
  });

  const handleSaveAll = () => {
    alert(t.alertSaved);
    // 실제로는 API 호출 (e.g., PUT /api/settings)
  };

  const handleManualBackup = () => {
    alert(t.alertBackup);
    setTimeout(() => {
      setSettings({...settings, lastBackup: `${new Date().toISOString().replace('T', ' ').slice(0, 19)} (Manual)`});
    }, 1500);
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* 💡 Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><Settings size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <button 
          onClick={handleSaveAll}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
        >
          <Save size={18}/> {t.btnSave}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1">
        
        {/* 💡 Left Sidebar Tabs */}
        <div className="w-full lg:w-64 shrink-0 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('GENERAL')}
            className={`flex items-center gap-3 p-4 rounded-2xl text-sm font-black transition-all ${activeTab === 'GENERAL' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'}`}
          >
            <Globe size={20} className={activeTab === 'GENERAL' ? 'text-indigo-200' : 'text-slate-400'}/> {t.tabGeneral}
          </button>
          <button 
            onClick={() => setActiveTab('USERS')}
            className={`flex items-center gap-3 p-4 rounded-2xl text-sm font-black transition-all ${activeTab === 'USERS' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'}`}
          >
            <Users size={20} className={activeTab === 'USERS' ? 'text-indigo-200' : 'text-slate-400'}/> {t.tabUsers}
          </button>
          <button 
            onClick={() => setActiveTab('INTEGRATION')}
            className={`flex items-center gap-3 p-4 rounded-2xl text-sm font-black transition-all ${activeTab === 'INTEGRATION' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'}`}
          >
            <LinkIcon size={20} className={activeTab === 'INTEGRATION' ? 'text-indigo-200' : 'text-slate-400'}/> {t.tabIntegration}
          </button>
          <button 
            onClick={() => setActiveTab('SECURITY')}
            className={`flex items-center gap-3 p-4 rounded-2xl text-sm font-black transition-all ${activeTab === 'SECURITY' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'}`}
          >
            <Shield size={20} className={activeTab === 'SECURITY' ? 'text-indigo-200' : 'text-slate-400'}/> {t.tabSecurity}
          </button>
        </div>

        {/* 💡 Right Content Area */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* TAB 1: GENERAL */}
          {activeTab === 'GENERAL' && (
            <div className="flex flex-col gap-6 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <Building2 size={20} className="text-indigo-500"/>
                  <h2 className="text-lg font-black text-slate-800">{t.secCompany}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black text-slate-500">{t.lblCompanyName}</label>
                    <input type="text" value={settings.companyName} onChange={e=>setSettings({...settings, companyName: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black text-slate-500">{t.lblSystemName}</label>
                    <input type="text" value={settings.systemName} onChange={e=>setSettings({...settings, systemName: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <Globe size={20} className="text-indigo-500"/>
                  <h2 className="text-lg font-black text-slate-800">{t.secRegional}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black text-slate-500">{t.lblDefaultLang}</label>
                    <select value={settings.defaultLang} onChange={e=>setSettings({...settings, defaultLang: e.target.value as LangType})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors cursor-pointer">
                      <option value="KO">한국어 (Korean)</option>
                      <option value="EN">English</option>
                      <option value="VN">Tiếng Việt (Vietnamese)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black text-slate-500">{t.lblTimezone}</label>
                    <select value={settings.timezone} onChange={e=>setSettings({...settings, timezone: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors cursor-pointer">
                      <option value="Asia/Seoul">Asia/Seoul (KST, UTC+9)</option>
                      <option value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh (ICT, UTC+7)</option>
                      <option value="America/New_York">America/New_York (EST, UTC-5)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: USERS & ROLES */}
          {activeTab === 'USERS' && (
            <div className="flex flex-col gap-6 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <MonitorSmartphone size={20} className="text-indigo-500"/>
                  <h2 className="text-lg font-black text-slate-800">{t.secUserPolicy}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black text-slate-500">{t.lblAutoLogout}</label>
                    <input type="number" value={settings.autoLogout} onChange={e=>setSettings({...settings, autoLogout: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black text-slate-500">{t.lblMaxFailed}</label>
                    <input type="number" value={settings.maxFailed} onChange={e=>setSettings({...settings, maxFailed: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <Users size={20} className="text-indigo-500"/>
                  <h2 className="text-lg font-black text-slate-800">{t.secRoles}</h2>
                </div>
                <div className="overflow-hidden border border-slate-200 rounded-xl">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs font-black text-slate-500 uppercase">
                      <tr>
                        <th className="p-3 pl-4">{t.colRole}</th>
                        <th className="p-3">{t.colAccess}</th>
                        <th className="p-3 text-center">{t.colUsers}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 pl-4 font-black text-slate-800">System Admin</td>
                        <td className="p-3 font-bold text-rose-600">Full Access</td>
                        <td className="p-3 text-center font-black">3</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 pl-4 font-black text-slate-800">Factory Manager</td>
                        <td className="p-3 font-bold text-indigo-600">Production & Quality Edit</td>
                        <td className="p-3 text-center font-black">12</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 pl-4 font-black text-slate-800">Worker</td>
                        <td className="p-3 font-bold text-emerald-600">Data Entry Only</td>
                        <td className="p-3 text-center font-black">45</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: INTEGRATION */}
          {activeTab === 'INTEGRATION' && (
            <div className="flex flex-col gap-6 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <Server size={20} className="text-indigo-500"/>
                  <h2 className="text-lg font-black text-slate-800">{t.secApi}</h2>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black text-slate-500">{t.lblApiEndpoint}</label>
                    <input type="text" value={settings.apiEndpoint} onChange={e=>setSettings({...settings, apiEndpoint: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors text-indigo-700" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black text-slate-500">{t.lblApiKey}</label>
                    <div className="relative">
                      <input type="password" value={settings.apiKey} onChange={e=>setSettings({...settings, apiKey: e.target.value})} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors" />
                      <Key size={16} className="absolute left-3.5 top-3.5 text-slate-400"/>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <RefreshCw size={20} className="text-indigo-500"/>
                  <h2 className="text-lg font-black text-slate-800">{t.secSync}</h2>
                </div>
                <div className="flex flex-col gap-2 w-full md:w-1/2">
                  <label className="text-xs font-black text-slate-500">{t.lblSyncInterval}</label>
                  <select value={settings.syncInterval} onChange={e=>setSettings({...settings, syncInterval: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors cursor-pointer">
                    <option value="5">5 분 (Mins)</option>
                    <option value="15">15 분 (Mins)</option>
                    <option value="30">30 분 (Mins)</option>
                    <option value="60">1 시간 (1 Hour)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SECURITY */}
          {activeTab === 'SECURITY' && (
            <div className="flex flex-col gap-6 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <Lock size={20} className="text-indigo-500"/>
                  <h2 className="text-lg font-black text-slate-800">{t.secAuth}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="flex items-center gap-3">
                    <div 
                      onClick={() => setSettings({...settings, enforce2FA: !settings.enforce2FA})}
                      className={`w-12 h-6 rounded-full cursor-pointer flex items-center transition-colors px-1 ${settings.enforce2FA ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'}`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                    </div>
                    <span className="text-sm font-black text-slate-700">{t.lblTwoFactor}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black text-slate-500">{t.lblPasswordExpiry}</label>
                    <input type="number" value={settings.passwordExpiry} onChange={e=>setSettings({...settings, passwordExpiry: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors" />
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-800 flex flex-col gap-6 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-bl-full z-0"></div>
                <div className="flex items-center gap-2 border-b border-slate-700 pb-4 relative z-10">
                  <Database size={20} className="text-indigo-400"/>
                  <h2 className="text-lg font-black text-white">{t.secBackup}</h2>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative z-10">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-400">{t.lblLastBackup}</span>
                    <span className="text-lg font-black text-emerald-400 font-mono">{settings.lastBackup}</span>
                  </div>
                  <button 
                    onClick={handleManualBackup}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-500 text-white px-6 py-3 rounded-xl text-sm font-black hover:bg-indigo-400 transition-colors shadow-md"
                  >
                    <Save size={16}/> {t.btnBackup}
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}