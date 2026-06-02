import { useState } from 'react';
import { Briefcase, Search, Download, Plus, ChevronRight, FileCheck, PieChart, Clock, Wallet, CheckCircle2, AlertCircle } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function ProgressBillingManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const dict = {
    KO: {
      menu_title: "기성 결재 관리 (Progress Billing)",
      menu_desc: "대형 공사 및 장기 프로젝트의 공정 진행률에 따른 기성금 청구 내역과 전자 결재 승인 상태를 통합 관리합니다.",
      lbl_sync: "프로젝트 공정률 및 ERP 전자결재 연동 중",
      btn_action: "신규 기성 청구서 작성",
      kpi_1: "총 프로젝트 계약 금액", kpi_2: "누적 기성 승인 금액", kpi_3: "결재 진행 중인 기성금", kpi_4: "평균 공정 진행률",
      unit_cases: "건",
      th_1: "프로젝트 코드 / 사업명", th_2: "공정 진행률 (Progress)", th_3: "청구 차수 / 기성 청구액", th_4: "청구일 / 기안자", th_5: "결재 진행 상태",
      status_1: "결재 완료 (Approved)", status_2: "재무팀 검토 중 (Reviewing)", status_3: "기안 대기 (Draft)"
    },
    VN: {
      menu_title: "Quản Lý Thanh Toán Theo Tiến Độ",
      menu_desc: "Quản lý lịch sử yêu cầu thanh toán theo tiến độ và trạng thái phê duyệt điện tử cho các dự án dài hạn và công trình lớn.",
      lbl_sync: "Đang đồng bộ tiến độ dự án & phê duyệt ERP",
      btn_action: "Tạo yêu cầu thanh toán mới",
      kpi_1: "Tổng giá trị hợp đồng DA", kpi_2: "Tổng tiền đã phê duyệt", kpi_3: "Số tiền đang chờ duyệt", kpi_4: "Tiến độ hoàn thành TB",
      unit_cases: "Vụ",
      th_1: "Mã dự án / Tên dự án", th_2: "Tỷ lệ tiến độ (Progress)", th_3: "Đợt / Số tiền yêu cầu", th_4: "Ngày YC / Người tạo", th_5: "Trạng thái phê duyệt",
      status_1: "Đã phê duyệt (Approved)", status_2: "Kế toán đang duyệt (Reviewing)", status_3: "Chờ trình duyệt (Draft)"
    },
    EN: {
      menu_title: "Progress Billing & Approvals",
      menu_desc: "Manages milestone payment claims and electronic approval statuses based on the progress of long-term and large-scale projects.",
      lbl_sync: "Project Progress & ERP e-Approval Synced",
      btn_action: "Draft New Progress Claim",
      kpi_1: "Total Project Contract Value", kpi_2: "Accumulated Approved Billing", kpi_3: "Billing Pending Approval", kpi_4: "Average Project Progress",
      unit_cases: "Claims",
      th_1: "Project Code / Name", th_2: "Progress Rate", th_3: "Billing Stage / Claim Amount", th_4: "Claim Date / Drafter", th_5: "Approval Status",
      status_1: "Approved", status_2: "Finance Reviewing", status_3: "Draft"
    }
  };

  const t = dict[currentLang];

  // 기성 결재 관리 가상 데이터
  const billingList = [
    { id: "PRJ-CONST-001", name: "베트남 하이퐁 제2공장 신축 공사", progress: 65, stage: "3차 기성 (중도금)", amount: "₩ 1,250,000,000", date: "2026-05-20", drafter: "김건설 소장", approval: t.status_2, color: "bg-amber-100 text-amber-700 border-amber-200 animate-pulse" },
    { id: "PRJ-EQP-042", name: "배터리 하우징 압출 라인 셋업", progress: 100, stage: "5차 기성 (잔금)", amount: "₩ 450,000,000", date: "2026-05-15", drafter: "이설비 팀장", approval: t.status_1, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { id: "PRJ-SOFT-008", name: "글로벌 ERP 고도화 프로젝트", progress: 30, stage: "2차 기성", amount: "₩ 120,000,000", date: "2026-05-22", drafter: "박정보 책임", approval: t.status_3, color: "bg-slate-100 text-slate-700 border-slate-200" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 🟢 프리미엄 다크 헤더 (Violet/관리 테마 규격) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-violet-600 rounded-2xl text-white shadow-lg shadow-violet-600/20">
            <Briefcase className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight uppercase">{t.menu_title}</h1>
            <p className="text-slate-400 text-sm font-medium mt-1">{t.menu_desc}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-emerald-500/10 text-emerald-400 text-[10px] font-black px-4 py-2 rounded-xl border border-emerald-500/20 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            {t.lbl_sync}
          </div>
          <button className="bg-violet-600 hover:bg-violet-700 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-violet-600/20">
            <Plus size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 📊 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><FileCheck size={12}/> {t.kpi_1}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">₩ 12.5B</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><CheckCircle2 size={12}/> {t.kpi_2}</p>
          <h3 className="text-2xl font-black text-emerald-500 mt-1">₩ 8.4B</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><Wallet size={12}/> {t.kpi_3}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1">₩ 1.25B</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><PieChart size={12}/> {t.kpi_4}</p>
          <h3 className="text-2xl font-black text-violet-600 mt-1">65.0 %</h3>
        </div>
      </div>

      {/* 📋 메인 데이터 그리드 컨테이너 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-violet-500 outline-none" placeholder="Search Project Code or Name..." />
          </div>
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2">
            <Download size={14} /> Export Billing Ledger
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5 w-48">{t.th_2}</th>
                <th className="p-5 text-right">{t.th_3}</th>
                <th className="p-5">{t.th_4}</th>
                <th className="p-5 text-center">{t.th_5}</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {billingList.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10">
                    <div className="font-black text-gray-900 group-hover:text-violet-600 transition-colors">{item.id}</div>
                    <div className="text-[11px] font-bold text-slate-500 mt-0.5">{item.name}</div>
                  </td>
                  <td className="p-5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black text-slate-500">{item.progress}%</span>
                    </div>
                    {/* 공정 진행률 프로그레스 바 */}
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${item.progress === 100 ? 'bg-emerald-500' : 'bg-violet-500'}`} 
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="p-5 text-right">
                    <div className="text-[10px] font-bold text-slate-400 mb-0.5">{item.stage}</div>
                    <div className="text-slate-900 font-mono font-black text-base">{item.amount}</div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-700 font-mono text-xs font-bold flex items-center gap-1.5"><Clock size={12} className="text-slate-400"/>{item.date}</div>
                    <div className="text-[11px] text-slate-500 font-bold mt-1">기안: {item.drafter}</div>
                  </td>
                  <td className="p-5 text-center">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border mx-auto inline-block text-center ${item.color}`}>
                      {item.approval}
                    </span>
                  </td>
                  <td className="p-5 pr-8 text-right text-gray-300 group-hover:text-violet-600 transition-colors"><ChevronRight size={20} className="inline" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}