import { useState } from 'react';
import { FileBarChart, Search, Filter, Plus, ChevronRight, TrendingUp, AlertTriangle, Download, Calculator } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function CostAccounting({ currentLang }: { currentLang: LangType }) {
  const dict = {
    KO: {
      menu_title: "제조 원가 계산",
      menu_desc: "글로벌 사업장의 자재비, 인건비, 제조경비를 종합하여 실시간 제품 단위 원가(Unit Cost)를 산출합니다.",
      lbl_sync: "글로벌 생산/원가 ERP 동기화",
      btn_action: "원가 마감 시뮬레이션",
      kpi_1: "당월 누적 총 제조원가", kpi_2: "전월 대비 원가 증감률", kpi_3: "표준 원가 초과 품목", kpi_4: "원가 변동 경보",
      unit_cases: "건",
      th_1: "제품 코드 / 명칭", th_2: "직접 재료비 (Material)", th_3: "노무비 / 제조 간접비", th_4: "단위 원가 (Unit Cost)",
      status_1: "정상 (Normal)", status_2: "경고 (Warning)", status_3: "초과 (Exceeded)"
    },
    VN: {
      menu_title: "Tính Giá Thành Sản Xuất",
      menu_desc: "Tổng hợp chi phí vật tư, nhân công, và chi phí chung để tính toán giá thành đơn vị (Unit Cost) thời gian thực.",
      lbl_sync: "Đồng bộ ERP giá thành toàn cầu",
      btn_action: "Chạy mô phỏng giá thành",
      kpi_1: "Tổng chi phí SX lũy kế tháng", kpi_2: "Tỷ lệ tăng/giảm so với tháng trước", kpi_3: "Mặt hàng vượt giá tiêu chuẩn", kpi_4: "Cảnh báo biến động giá",
      unit_cases: "Vụ",
      th_1: "Mã SP / Tên sản phẩm", th_2: "Chi phí NVL trực tiếp", th_3: "Nhân công / Chi phí chung", th_4: "Giá thành đơn vị",
      status_1: "Bình thường (Normal)", status_2: "Cảnh báo (Warning)", status_3: "Vượt mức (Exceeded)"
    },
    EN: {
      menu_title: "Manufacturing Costing",
      menu_desc: "Aggregates material, labor, and overhead costs to calculate real-time Unit Costs across global facilities.",
      lbl_sync: "Global Costing ERP Synced",
      btn_action: "Run Cost Simulation",
      kpi_1: "Monthly Total Mfg. Cost", kpi_2: "MoM Cost Fluctuation", kpi_3: "Over-Standard Items", kpi_4: "Cost Variance Alerts",
      unit_cases: "Case",
      th_1: "Item Code / Product", th_2: "Direct Material", th_3: "Labor / Overhead", th_4: "Unit Cost",
      status_1: "Normal", status_2: "Warning", status_3: "Exceeded"
    }
  };

  const t = dict[currentLang || 'KO'];
  const currency = currentLang === 'KO' ? '₩' : currentLang === 'VN' ? '₫' : '$';

  const costData = [
    { code: "PRD-AL-6061", name: "EV Battery Housing Frame", mat_kr: "145,000", mat_vn: "2,639,000", lab_kr: "45,000", lab_vn: "819,000", total_kr: "190,000", total_vn: "3,458,000", status: t.status_1, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { code: "PRD-AL-END", name: "Machined End-Plate", mat_kr: "55,000", mat_vn: "1,001,000", lab_kr: "28,000", lab_vn: "509,000", total_kr: "83,000", total_vn: "1,510,000", status: t.status_2, color: "bg-amber-100 text-amber-700 border-amber-200" },
    { code: "PRD-ST-BLT", name: "Specialty Stainless Bolt", mat_kr: "1,200", mat_vn: "21,800", lab_kr: "800", lab_vn: "14,500", total_kr: "2,000", total_vn: "36,300", status: t.status_3, color: "bg-rose-100 text-rose-700 border-rose-200 animate-pulse" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 프리미엄 다크 헤더 (Violet 테마) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-violet-500 rounded-2xl text-white shadow-lg shadow-violet-500/20">
            <FileBarChart className="w-7 h-7" />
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
          <button className="bg-violet-500 hover:bg-violet-600 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-violet-500/20">
            <Calculator size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_1}</p>
          <h3 className="text-2xl font-black text-violet-600 mt-1">{currency} {currentLang === 'KO' ? '2,840M' : currentLang === 'VN' ? '51.6B' : '2.08M'}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_2}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1 flex items-center gap-1"><TrendingUp size={20} /> +4.2%</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_3}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1">2 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_4}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">1 {t.unit_cases}</h3>
        </div>
      </div>

      {/* 메인 데이터 그리드 컨테이너 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-violet-500 outline-none" placeholder="Search products or BOM..." />
          </div>
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2"><Download size={14} /> Export</button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5 text-right">{t.th_2}</th>
                <th className="p-5 text-right">{t.th_3}</th>
                <th className="p-5 text-right">{t.th_4}</th>
                <th className="p-5 text-center">Status</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {costData.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10">
                    <div className="font-black text-gray-900 group-hover:text-violet-600 transition-colors">{item.name}</div>
                    <div className="text-[10px] font-mono font-bold text-violet-400 mt-0.5">{item.code}</div>
                  </td>
                  <td className="p-5 text-right font-mono font-black text-slate-500">{currency} {currentLang === 'KO' ? item.mat_kr : item.mat_vn}</td>
                  <td className="p-5 text-right font-mono font-black text-slate-500">{currency} {currentLang === 'KO' ? item.lab_kr : item.lab_vn}</td>
                  <td className="p-5 text-right font-mono font-black text-slate-900 text-base">{currency} {currentLang === 'KO' ? item.total_kr : item.total_vn}</td>
                  <td className="p-5 text-center">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border inline-block w-32 text-center ${item.color}`}>{item.status}</span>
                  </td>
                  <td className="p-5 pr-8 text-right text-gray-300 group-hover:text-violet-500 transition-colors"><ChevronRight size={20} className="inline" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}