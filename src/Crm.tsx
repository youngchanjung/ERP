import { useState } from 'react';
import { Users, Search, Filter, Plus, ChevronRight, CheckCircle2, Clock, AlertTriangle, Download, Globe } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function Crm({ currentLang }: { currentLang: LangType }) {
  // 💡 1. 좌측 메뉴명과 100% 일치시킨 다국어 사전
  const dict = {
    KO: {
      menu_title: "리드타임 (Lead)",
      menu_desc: "글로벌 신규 잠재 고객 리드 및 상담 진척도, 예상 수주 파이프라인을 실시간 관제합니다.",
      lbl_sync: "글로벌 CRM 데이터 동기화 완료",
      btn_action: "신규 리드 등록",
      kpi_1: "활성 영업 리드 수",
      kpi_2: "예상 수주 총액",
      kpi_3: "이번 주 전환 성공",
      kpi_4: "협상 지연 건수",
      unit_cases: "건",
      th_1: "고객사명 / 담당자",
      th_2: "진행 단계 (Stage)",
      th_3: "예상 계약 가치",
      th_4: "최종 상호작용일",
      status_1: "상담 진행 (Lead)",
      status_2: "제안서 제출 (Proposal)",
      status_3: "최종 협상 (Negotiation)"
    },
    VN: {
      menu_title: "리드타임 (Lead)",
      menu_desc: "Giám sát thời gian thực các cơ hội khách hàng tiềm năng mới toàn cầu và tiến độ đàm phán.",
      lbl_sync: "Đồng bộ dữ liệu CRM toàn cầu thành công",
      btn_action: "Đăng ký Lead mới",
      kpi_1: "Số lượng Lead đang hoạt động",
      kpi_2: "Tổng giá trị dự kiến",
      kpi_3: "Chuyển đổi thành công tuần này",
      kpi_4: "Số vụ đàm phán bị trễ",
      unit_cases: "Vụ",
      th_1: "Tên khách hàng / Người phụ trách",
      th_2: "Giai đoạn tiến độ",
      th_3: "Giá trị dự kiến",
      th_4: "Ngày tương tác cuối",
      status_1: "Đang tiếp cận (Lead)",
      status_2: "Đã nộp đề xuất (Proposal)",
      status_3: "Thương lượng cuối (Negotiation)"
    },
    EN: {
      menu_title: "리드타임 (Lead)",
      menu_desc: "Real-time monitoring of global new potential customer leads, consultation progress, and pipelines.",
      lbl_sync: "Global CRM Data Synced",
      btn_action: "Create New Lead",
      kpi_1: "Active Sales Leads",
      kpi_2: "Est. Pipeline Value",
      kpi_3: "Converted This Week",
      kpi_4: "Delayed Negotiation Cases",
      unit_cases: "Case",
      th_1: "Account Name / Owner",
      th_2: "Sales Stage",
      th_3: "Est. Deal Value",
      th_4: "Last Contact Date",
      status_1: "Qualification",
      status_2: "Proposal Submitted",
      status_3: "Final Negotiation"
    }
  };

  const t = dict[currentLang || 'KO'];
  const currency = currentLang === 'KO' ? '₩' : currentLang === 'VN' ? '₫' : '$';

  const leads = [
    { client: "Tesla Energy (USA)", manager: "James Cook", stage: t.status_3, amount_kr: "450,000,000", amount_vn: "8,190,000,000", date: "2026-05-21", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { client: "Vingroup Sub-Plant (VN)", manager: "Nguyen Manh", stage: t.status_2, amount_kr: "180,000,000", amount_vn: "3,276,000,000", date: "2026-05-19", color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
    { client: "삼우정밀공업 (KR)", manager: "최현우 팀장", stage: t.status_1, amount_kr: "95,000,000", amount_vn: "1,729,000,000", date: "2026-05-14", color: "bg-amber-100 text-amber-700 border-amber-200" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* [1단계] 마스터 표준 통합 타이틀 바 (메뉴명 완전 일치) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-sky-500 rounded-2xl text-white shadow-lg"><Users className="w-7 h-7" /></div>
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
          <button className="bg-sky-500 hover:bg-sky-600 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg"><Plus size={18} /> {t.btn_action}</button>
        </div>
      </div>

      {/* [2단계] 마스터 표준 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_1}</p>
          <h3 className="text-2xl font-black text-sky-600 mt-1">45 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_2}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">{currency} {currentLang === 'KO' ? '725M' : currentLang === 'VN' ? '13.1B' : '528K'}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_3}</p>
          <h3 className="text-2xl font-black text-emerald-600 mt-1">4 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_4}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">1 {t.unit_cases}</h3>
        </div>
      </div>

      {/* [3단계] 마스터 표준 메인 통제 데이터 컨테이너 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-sky-500 outline-none" placeholder="Search leads..." />
          </div>
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2"><Download size={14} /> Export Excel</button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5">{t.th_2}</th>
                <th className="p-5 text-right">{t.th_3}</th>
                <th className="p-5 text-center">{t.th_4}</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {leads.map((lead, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10">
                    <div className="font-black text-gray-900 group-hover:text-sky-500 transition-colors">{lead.client}</div>
                    <div className="text-[10px] font-mono font-bold text-slate-400 mt-0.5">MGR: {lead.manager}</div>
                  </td>
                  <td className="p-5">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border inline-block w-44 text-center ${lead.color}`}>{lead.stage}</span>
                  </td>
                  <td className="p-5 text-right font-mono font-black text-slate-800">{currency} {currentLang === 'KO' ? lead.amount_kr : lead.amount_vn}</td>
                  <td className="p-5 text-center font-mono text-xs text-gray-400 font-bold">{lead.date}</td>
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