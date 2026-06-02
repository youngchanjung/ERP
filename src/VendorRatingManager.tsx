import { useState } from 'react';
import { Star, Search, Plus, ChevronRight, Download, Award, TrendingDown, Clock, ShieldAlert, BarChart2 } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function VendorRatingManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const dict = {
    KO: {
      menu_title: "거래처 점수/평가 관리 (Vendor Rating)",
      menu_desc: "협력사별 품질 불량률(PPM), 납기 준수율 등을 종합 평가하여 등급을 산정하고 공급망의 건전성을 관리합니다.",
      lbl_sync: "IQC 품질 데이터 및 창고 입고 데이터 연동 중",
      btn_action: "정기 평가 등급 재산출",
      kpi_1: "평가 대상 협력사", kpi_2: "평균 품질 불량률", kpi_3: "평균 납기 준수율", kpi_4: "C/D 등급 (집중 관리)",
      unit_companies: "개사", unit_cases: "곳",
      th_1: "협력사 코드 / 명칭", th_2: "평가 기간 / 담당", th_3: "품질 지수 (불량률)", th_4: "납기 지수 (준수율)", th_5: "종합 점수 / 등급",
      status_s: "최우수 (S Grade)", status_a: "우수 (A Grade)", status_b: "보통 (B Grade)", status_c: "주의/개선 (C Grade)"
    },
    VN: {
      menu_title: "Quản Lý Đánh Giá/Điểm Nhà Cung Cấp",
      menu_desc: "Đánh giá toàn diện tỷ lệ lỗi chất lượng (PPM), tỷ lệ giao hàng đúng hạn để xếp loại và quản lý độ tin cậy của chuỗi cung ứng.",
      lbl_sync: "Đang kết nối dữ liệu IQC và nhập kho",
      btn_action: "Tính lại xếp loại định kỳ",
      kpi_1: "NCC được đánh giá", kpi_2: "Tỷ lệ lỗi TB", kpi_3: "Tỷ lệ đúng hạn TB", kpi_4: "Hạng C/D (Cần QL chặt)",
      unit_companies: "Công ty", unit_cases: "Nơi",
      th_1: "Mã NCC / Tên NCC", th_2: "Kỳ đánh giá / Phụ trách", th_3: "Chỉ số chất lượng (Lỗi)", th_4: "Chỉ số giao hàng (Đúng hạn)", th_5: "Điểm tổng / Xếp loại",
      status_s: "Xuất sắc (Hạng S)", status_a: "Tốt (Hạng A)", status_b: "Khá (Hạng B)", status_c: "Cần cải thiện (Hạng C)"
    },
    EN: {
      menu_title: "Vendor Rating & Evaluation",
      menu_desc: "Evaluates vendor performance based on defect rates (PPM) and on-time delivery metrics to assign grades and ensure supply chain health.",
      lbl_sync: "IQC & Warehouse Receipt Data Live",
      btn_action: "Recalculate Periodic Grades",
      kpi_1: "Evaluated Vendors", kpi_2: "Avg Defect Rate", kpi_3: "Avg On-Time Delivery", kpi_4: "C/D Grades (Watchlist)",
      unit_companies: "Vendors", unit_cases: "Vendors",
      th_1: "Vendor Code / Name", th_2: "Evaluation Period", th_3: "Quality Index (Defect)", th_4: "Delivery Index (On-Time)", th_5: "Total Score / Grade",
      status_s: "Excellent (S Grade)", status_a: "Good (A Grade)", status_b: "Fair (B Grade)", status_c: "Warning (C Grade)"
    }
  };

  const t = dict[currentLang];

  const vendorList = [
    { id: "VEN-KR-0012", name: "경남스틸(주)", period: "2026.01 ~ 2026.05", defect: "0.01% (15 PPM)", delivery: "99.8%", score: "98.5", grade: "S", stage: t.status_s, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { id: "VEN-VN-0145", name: "SABIC Vietnam", period: "2026.01 ~ 2026.05", defect: "0.15% (150 PPM)", delivery: "95.5%", score: "91.2", grade: "A", stage: t.status_a, color: "bg-sky-100 text-sky-700 border-sky-200" },
    { id: "VEN-KR-0088", name: "(주)풍산소재", period: "2026.01 ~ 2026.05", defect: "0.85% (850 PPM)", delivery: "88.0%", score: "82.5", grade: "B", stage: t.status_b, color: "bg-amber-100 text-amber-700 border-amber-200" },
    { id: "VEN-CN-0231", name: "Shanghai Fasteners Ltd.", period: "2026.01 ~ 2026.05", defect: "2.40% (2400 PPM)", delivery: "75.5%", score: "68.0", grade: "C", stage: t.status_c, color: "bg-rose-100 text-rose-700 border-rose-200 animate-pulse" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 🟢 프리미엄 다크 헤더 (Rose/품질 테마 규격) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-rose-500 rounded-2xl text-white shadow-lg shadow-rose-500/20">
            <Star className="w-7 h-7" />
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
          <button className="bg-rose-500 hover:bg-rose-600 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-rose-500/20">
            <BarChart2 size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 📊 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><Award size={12}/> {t.kpi_1}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">124 {t.unit_companies}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><TrendingDown size={12}/> {t.kpi_2}</p>
          <h3 className="text-2xl font-black text-emerald-500 mt-1">0.12 %</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><Clock size={12}/> {t.kpi_3}</p>
          <h3 className="text-2xl font-black text-sky-600 mt-1">94.5 %</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><ShieldAlert size={12}/> {t.kpi_4}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">8 {t.unit_cases}</h3>
        </div>
      </div>

      {/* 📋 메인 데이터 그리드 컨테이너 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-rose-500 outline-none" placeholder="Search Vendor Name or Code..." />
          </div>
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2"><Download size={14} /> Export Rating Report</button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5">{t.th_2}</th>
                <th className="p-5 text-right">{t.th_3}</th>
                <th className="p-5 text-right">{t.th_4}</th>
                <th className="p-5 text-center">{t.th_5}</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {vendorList.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10">
                    <div className="font-black text-gray-900 group-hover:text-rose-600 transition-colors">{item.id}</div>
                    <div className="text-[11px] font-bold text-slate-500 mt-0.5">{item.name}</div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-800 font-bold text-xs">{item.period}</div>
                  </td>
                  <td className="p-5 text-right">
                    <span className={`font-mono font-black text-sm ${item.grade === 'C' ? 'text-rose-600' : 'text-slate-700'}`}>{item.defect}</span>
                  </td>
                  <td className="p-5 text-right">
                    <span className={`font-mono font-black text-sm ${item.grade === 'C' ? 'text-rose-600' : 'text-slate-700'}`}>{item.delivery}</span>
                  </td>
                  <td className="p-5 text-center">
                    <div className="flex flex-col items-center justify-center gap-1">
                      <span className="text-lg font-black text-slate-900 font-mono tracking-tighter">{item.score} <span className="text-xs text-slate-400 font-bold ml-1">/ 100</span></span>
                      <span className={`px-3 py-1 rounded-xl text-[10px] font-black tracking-tight border ${item.color}`}>
                        {item.stage}
                      </span>
                    </div>
                  </td>
                  <td className="p-5 pr-8 text-right text-gray-300 group-hover:text-rose-500 transition-colors"><ChevronRight size={20} className="inline" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}