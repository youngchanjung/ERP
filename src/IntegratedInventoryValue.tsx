import { useState } from 'react';
import { Coins, Search, Download, RefreshCw, Layers, Package, Boxes, Activity, PieChart, ChevronRight, Filter } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function IntegratedInventoryValue({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const dict = {
    KO: {
      menu_title: "통합재고금액 관리 (Inventory Valuation)",
      menu_desc: "원자재, 재공품(WIP), 완제품(FG)의 실시간 재고 수량에 표준 원가를 곱하여 회사의 총 재고 자산 가치를 통합 관제합니다.",
      lbl_sync: "WMS 및 재무 원가 회계 모듈 연동 중",
      btn_action: "재고 자산 가치 실시간 재계산",
      kpi_total: "총 재고 자산 합계", kpi_raw: "원자재 재고 금액", kpi_wip: "재공품 재고 금액", kpi_fg: "완제품 재고 금액",
      chart_title: "재고 자산 구성 비중 (Asset Distribution)",
      th_1: "자산 구분", th_2: "품목 코드 / 명칭", th_3: "현재 재고 (수량)", th_4: "단위 원가 (Unit Cost)", th_5: "총 재고 금액 (Total Value)", th_6: "최근 실사일",
      type_raw: "원자재 (RAW)", type_wip: "재공품 (WIP)", type_fg: "완제품 (FG)"
    },
    VN: {
      menu_title: "Quản Lý Tổng Giá Trị Tồn Kho",
      menu_desc: "Quản lý tổng giá trị tài sản tồn kho bằng cách nhân số lượng thực tế của Nguyên vật liệu, Bán thành phẩm (WIP) và Thành phẩm (FG) với giá thành chuẩn.",
      lbl_sync: "Đang đồng bộ WMS & Kế toán giá thành",
      btn_action: "Tính lại giá trị tồn kho",
      kpi_total: "Tổng giá trị tài sản tồn kho", kpi_raw: "Giá trị Nguyên vật liệu", kpi_wip: "Giá trị Bán thành phẩm", kpi_fg: "Giá trị Thành phẩm",
      chart_title: "Tỷ trọng cấu trúc tài sản tồn kho",
      th_1: "Phân loại", th_2: "Mã / Tên mặt hàng", th_3: "Tồn kho (SL)", th_4: "Đơn giá", th_5: "Tổng giá trị", th_6: "Ngày kiểm kê cuối",
      type_raw: "Vật tư (RAW)", type_wip: "Bán TP (WIP)", type_fg: "Thành phẩm (FG)"
    },
    EN: {
      menu_title: "Integrated Inventory Valuation",
      menu_desc: "Consolidates total inventory asset value by multiplying real-time quantities of Raw Materials, WIP, and Finished Goods by their standard costs.",
      lbl_sync: "WMS & Financial Costing Synced",
      btn_action: "Recalculate Asset Valuation",
      kpi_total: "Total Inventory Asset Value", kpi_raw: "Raw Material Value", kpi_wip: "WIP Value", kpi_fg: "Finished Goods Value",
      chart_title: "Inventory Asset Distribution",
      th_1: "Category", th_2: "Item Code / Name", th_3: "Current Stock", th_4: "Unit Cost", th_5: "Total Inventory Value", th_6: "Last Audited",
      type_raw: "Raw Material", type_wip: "WIP", type_fg: "Finished Goods"
    }
  };

  const t = dict[currentLang];

  // 통합 재고 시뮬레이션 데이터
  const inventoryList = [
    { type: 'RAW', id: "MAT-AL-COIL01", name: "Aluminum Sheet Coil 0.8T", qty: "4,500", uom: "kg", cost: "₩ 12,000", total: "₩ 54,000,000", date: "2026-05-20" },
    { type: 'RAW', id: "MAT-CU-BAR04", name: "High-Pure Copper Busbar", qty: "1,200", uom: "kg", cost: "₩ 35,000", total: "₩ 42,000,000", date: "2026-05-21" },
    { type: 'WIP', id: "LOT-2605-A012", name: "EV Battery Frame (가공중)", qty: "450", uom: "EA", cost: "₩ 45,500", total: "₩ 20,475,000", date: "2026-05-22" },
    { type: 'WIP', id: "LOT-2605-B008", name: "High-Voltage Wire (코팅대기)", qty: "1,200", uom: "EA", cost: "₩ 15,200", total: "₩ 18,240,000", date: "2026-05-22" },
    { type: 'FG', id: "FG-BATT-EV01", name: "EV Battery Pack M-Series", qty: "150", uom: "EA", cost: "₩ 850,000", total: "₩ 127,500,000", date: "2026-05-21" },
    { type: 'FG', id: "FG-FRAME-ST", name: "Structure Housing Frame", qty: "320", uom: "EA", cost: "₩ 120,000", total: "₩ 38,400,000", date: "2026-05-21" }
  ];

  // 카테고리별 렌더링 헬퍼 함수
  const getCategoryStyle = (type: string) => {
    switch (type) {
      case 'RAW': return { label: t.type_raw, color: "bg-amber-100 text-amber-700 border-amber-200", icon: <Boxes size={14} className="mr-1 inline" /> };
      case 'WIP': return { label: t.type_wip, color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: <Activity size={14} className="mr-1 inline" /> };
      case 'FG': return { label: t.type_fg, color: "bg-sky-100 text-sky-700 border-sky-200", icon: <Package size={14} className="mr-1 inline" /> };
      default: return { label: type, color: "bg-slate-100 text-slate-700", icon: null };
    }
  };

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 🟢 프리미엄 다크 헤더 (Violet 테마) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-violet-600 rounded-2xl text-white shadow-lg shadow-violet-600/20">
            <Coins className="w-7 h-7" />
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
            <RefreshCw size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 📊 정량 KPI 보드 (합계 및 3구분) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 shrink-0">
        <div className="bg-violet-600 p-5 rounded-3xl shadow-lg border border-violet-500 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-20 group-hover:scale-110 transition-transform"><Coins size={80}/></div>
          <p className="text-violet-200 font-black text-[11px] uppercase tracking-wider relative z-10">{t.kpi_total}</p>
          <h3 className="text-2xl lg:text-3xl font-black text-white mt-1 tracking-tighter relative z-10">₩ 1,250.5 M</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><Boxes size={12}/> {t.kpi_raw}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1 tracking-tighter">₩ 450.0 M</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><Activity size={12}/> {t.kpi_wip}</p>
          <h3 className="text-2xl font-black text-emerald-500 mt-1 tracking-tighter">₩ 320.5 M</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><Package size={12}/> {t.kpi_fg}</p>
          <h3 className="text-2xl font-black text-sky-500 mt-1 tracking-tighter">₩ 480.0 M</h3>
        </div>
      </div>

      {/* 📈 시각적 자산 구성 비율 바 (Progress Bar) */}
      <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-6 shrink-0">
        <h2 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2 mb-4">
          <PieChart size={18} className="text-violet-500" /> {t.chart_title}
        </h2>
        <div className="w-full h-6 rounded-full flex overflow-hidden shadow-inner">
          <div className="bg-amber-500 h-full flex items-center justify-center text-[10px] font-black text-white" style={{ width: '36%' }}>RAW (36%)</div>
          <div className="bg-emerald-500 h-full flex items-center justify-center text-[10px] font-black text-white" style={{ width: '25.6%' }}>WIP (25.6%)</div>
          <div className="bg-sky-500 h-full flex items-center justify-center text-[10px] font-black text-white" style={{ width: '38.4%' }}>FG (38.4%)</div>
        </div>
      </div>

      {/* 📋 메인 데이터 그리드 컨테이너 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-violet-500 outline-none" placeholder="Search Item Code or Category..." />
          </div>
          <div className="flex gap-2">
            <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2"><Filter size={14} /> Filter</button>
            <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2"><Download size={14} /> Export Valuation Excel</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5">{t.th_2}</th>
                <th className="p-5 text-right">{t.th_3}</th>
                <th className="p-5 text-right">{t.th_4}</th>
                <th className="p-5 text-right text-violet-600">{t.th_5}</th>
                <th className="p-5 text-center">{t.th_6}</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {inventoryList.map((item, idx) => {
                const style = getCategoryStyle(item.type);
                return (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="p-5 pl-10">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-tight border inline-block ${style.color}`}>
                        {style.icon} {style.label}
                      </span>
                    </td>
                    <td className="p-5">
                      <div className="font-black text-gray-900 group-hover:text-violet-600 transition-colors">{item.id}</div>
                      <div className="text-[11px] font-bold text-slate-500 mt-0.5">{item.name}</div>
                    </td>
                    <td className="p-5 text-right">
                      <span className="font-mono font-black text-slate-800">{item.qty}</span>
                      <span className="text-[10px] text-slate-400 ml-1">{item.uom}</span>
                    </td>
                    <td className="p-5 text-right font-mono text-slate-500 text-xs">{item.cost}</td>
                    <td className="p-5 text-right bg-violet-50/30">
                      <span className="font-mono font-black text-violet-700 text-[15px]">{item.total}</span>
                    </td>
                    <td className="p-5 text-center text-[11px] font-bold text-slate-400">
                      {item.date}
                    </td>
                    <td className="p-5 pr-8 text-right text-gray-300 group-hover:text-violet-600 transition-colors"><ChevronRight size={20} className="inline" /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}