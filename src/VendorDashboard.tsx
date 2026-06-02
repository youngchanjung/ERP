import { useState } from 'react';
import { Building2, Search, Filter, CheckCircle2, Clock, AlertTriangle, Download, BarChart3, Globe, Plus } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function VendorDashboard({ currentLang }: { currentLang: LangType }) {
  const dict = {
    KO: {
      menu_title: "협력사 관리 대시보드",
      menu_desc: "공급망 협력사 전용 관제 콘솔입니다. 실시간 자재 발주(PO) 상태 및 납품 품질 실적을 모니터링합니다.",
      lbl_sync: "본사 SCM 공급망 실시간 연동 중",
      btn_action: "협력사 평가 리포트",
      kpi_1: "신규 자재 발주", kpi_2: "정시 납품 준수율", kpi_3: "품질 합격률", kpi_4: "미결제 인보이스",
      unit_cases: "건", th_1: "PO 번호 / 자재명", th_2: "수량 / 납품처", th_3: "진행 상태", th_4: "품질 점수"
    },
    VN: {
      menu_title: "Bảng Điều Khiển Nhà Cung Cấp",
      menu_desc: "Bảng điều khiển dành riêng cho nhà cung cấp. Giám sát trạng thái PO vật tư và hiệu suất chất lượng.",
      lbl_sync: "Đang kết nối SCM thời gian thực",
      btn_action: "Báo cáo đánh giá",
      kpi_1: "Đơn đặt hàng mới", kpi_2: "Tỷ lệ đúng hạn", kpi_3: "Tỷ lệ đạt chất lượng", kpi_4: "Hóa đơn chờ xử lý",
      unit_cases: "Vụ", th_1: "Mã PO / Tên vật tư", th_2: "Số lượng / Nơi giao", th_3: "Trạng thái", th_4: "Điểm QA"
    },
    EN: {
      menu_title: "Vendor Management Dashboard",
      menu_desc: "Dedicated console for supply chain partners. Monitors real-time PO status and quality performance.",
      lbl_sync: "HQ SCM Network Live Connected",
      btn_action: "Vendor Evaluation",
      kpi_1: "New Purchase Orders", kpi_2: "On-Time Delivery", kpi_3: "QA Pass Rate", kpi_4: "Pending Invoices",
      unit_cases: "Case", th_1: "PO No. / Material", th_2: "Qty / Destination", th_3: "Status", th_4: "QA Score"
    }
  };

  const t = dict[currentLang || 'KO'];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 🟢 구매 관리와 동일한 통합 다크 헤더 디자인 적용 (색상만 퍼플로 변경) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-indigo-500 rounded-2xl text-white shadow-lg shadow-indigo-500/20">
            <Building2 className="w-7 h-7" />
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
          <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
            <BarChart3 size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* KPI 보드 (통일 규격) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_1}</p>
          <h3 className="text-2xl font-black text-indigo-600 mt-1">4 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_2}</p>
          <h3 className="text-2xl font-black text-emerald-600 mt-1">94.8%</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_3}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">99.2%</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_4}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1">2 {t.unit_cases}</h3>
        </div>
      </div>

      {/* 데이터 그리드 영역 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Search PO or Vendor..." />
          </div>
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 flex items-center gap-2"><Filter size={14} /> Filter</button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="h-full border-2 border-dashed border-gray-100 rounded-3xl flex items-center justify-center text-gray-300 font-bold">
            Vendor Logistics Feed Synchronized
          </div>
        </div>
      </div>
    </div>
  );
}