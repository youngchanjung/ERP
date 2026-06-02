import { useState } from 'react';
import { FolderGit2, Search, Plus, ChevronRight, Download, History, GitPullRequest, Clock, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function ProjectPlmManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const dict = {
    KO: {
      menu_title: "프로젝트 현황 및 설계 리비전 관리 (PLM)",
      menu_desc: "영업 프로젝트별 진행 상태를 실시간 관제하고, 기계/전자 도면의 설계 변경 이력(Revision)을 추적 관리합니다.",
      lbl_sync: "연구소 PLM 시스템 실시간 동기화 완료",
      btn_action: "신규 프로젝트 / 도면 등록",
      kpi_1: "총 가동 프로젝트 수", kpi_2: "설계 진행 중", kpi_3: "고객 승인 대기 도면", kpi_4: "최종 리비전 배포",
      unit_cases: "건",
      th_1: "프로젝트 코드 / 명칭", th_2: "대상 제품 / 세부 사양", th_3: "현재 리비전 (Revision)", th_4: "프로젝트 상태", th_5: "최종 갱신일",
      status_1: "설계 중 (Designing)", status_2: "고객 검증 (Validation)", status_3: "승인 완료 (Approved)", status_4: "도면 변경 (Ecr/Eco)"
    },
    VN: {
      menu_title: "Quản Lý Dự Án & Bản Vẽ Ri-vi-gion (PLM)",
      menu_desc: "Giám sát thời gian thực trạng thái dự án kinh doanh và theo dõi lịch sử thay đổi thiết kế (Revision) của bản vẽ kỹ thuật.",
      lbl_sync: "Đã đồng bộ thời gian thực với hệ thống PLM",
      btn_action: "Đăng ký dự án / Bản vẽ mới",
      kpi_1: "Tổng số dự án đang chạy", kpi_2: "Đang tiến hành thiết kế", kpi_3: "Bản vẽ chờ khách hàng duyệt", kpi_4: "Bản vẽ cuối đã ban hành",
      unit_cases: "Vụ",
      th_1: "Mã dự án / Tên dự án", th_2: "Sản phẩm / Quy cách chi tiết", th_3: "Ri-vi-gion hiện tại", th_4: "Trạng thái dự án", th_5: "Ngày cập nhật cuối",
      status_1: "Đang thiết kế (Designing)", status_2: "Kiểm chứng (Validation)", status_3: "Đã phê duyệt (Approved)", status_4: "Thay đổi bản vẽ (Ecr/Eco)"
    },
    EN: {
      menu_title: "Project Status & Revision Mgmt (PLM)",
      menu_desc: "Monitors live sales project milestones and tracks engineering drawing design change histories (Revision).",
      lbl_sync: "R&D PLM System Live Synced",
      btn_action: "Register New Project / Drawing",
      kpi_1: "Active Projects", kpi_2: "Under Design", kpi_3: "Pending Client Approval", kpi_4: "Final Revisions Deployed",
      unit_cases: "Case",
      th_1: "Project Code / Name", th_2: "Target Product / Detail Spec", th_3: "Current Revision", th_4: "Project Status", th_5: "Last Updated",
      status_1: "Designing", status_2: "Validation", status_3: "Approved", status_4: "ECO Progress"
    }
  };

  const t = dict[currentLang];

  const plmList = [
    { id: "PRJ-26-HMC", name: "차세대 EV 배터리 하우징 개발", product: "Battery Frame Extrusion", spec: "AL-6061-T6 / 정밀 가공 규격", rev: "Rev 1.2", type: "ECO-0042 반영 완료", stage: t.status_2, color: "bg-amber-100 text-amber-700 border-amber-200" },
    { id: "PRJ-26-VFS", name: "하이퐁 전용 고전압 배선 프레임", product: "High-Voltage Assembly", spec: "CU Busbar / 절연 코팅 이중화", rev: "Rev 2.0", type: "최종 도면 출도 완료", stage: t.status_3, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { id: "PRJ-26-TSL", name: "북미향 정밀 머시닝 엔드플레이트", product: "Machined End-Plate v3", spec: "AL-6082 High-Tensile CNC", rev: "Rev 0.4", type: "디자인 리비전 검토 중", stage: t.status_1, color: "bg-sky-100 text-sky-700 border-sky-200" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 🟢 프리미엄 다크 헤더 (Sky Blue 테마 상속) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-sky-500 rounded-2xl text-white shadow-lg shadow-sky-500/20">
            <FolderGit2 className="w-7 h-7" />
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
          <button className="bg-sky-500 hover:bg-sky-600 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-sky-500/20">
            <Plus size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 📊 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_1}</p>
          <h3 className="text-2xl font-black text-sky-600 mt-1">24 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_2}</p>
          <h3 className="text-2xl font-black text-indigo-500 mt-1">8 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_3}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1">3 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_4}</p>
          <h3 className="text-2xl font-black text-emerald-500 mt-1">114 {t.unit_cases}</h3>
        </div>
      </div>

      {/* 📋 메인 데이터 그리드 컨테이너 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-sky-500 outline-none" placeholder="Search Project Code or Drawing ID..." />
          </div>
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2"><Download size={14} /> Export PLM Ledger</button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5">{t.th_2}</th>
                <th className="p-5 text-center">{t.th_3}</th>
                <th className="p-5 text-center">{t.th_4}</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {plmList.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10">
                    <div className="font-black text-gray-900 group-hover:text-sky-600 transition-colors">{item.id}</div>
                    <div className="text-[11px] font-bold text-slate-500 mt-0.5">{item.name}</div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-800 font-black">{item.product}</div>
                    <div className="text-[11px] font-mono text-slate-400 mt-0.5">{item.spec}</div>
                  </td>
                  <td className="p-5 text-center">
                    <div className="text-sm font-black text-indigo-600 font-mono">{item.rev}</div>
                    <div className="text-[10px] text-gray-400 font-medium mt-0.5">{item.type}</div>
                  </td>
                  <td className="p-5 text-center">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border inline-block w-40 text-center ${item.color}`}>{item.stage}</span>
                  </td>
                  <td className="p-5 pr-8 text-right text-gray-300 group-hover:text-sky-500 transition-colors"><ChevronRight size={20} className="inline" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}