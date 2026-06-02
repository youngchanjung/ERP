import { useState } from 'react';
// 💡 AlertTriangle 아이콘이 완벽하게 추가된 import 구문입니다.
import { BrainCircuit, Sparkles, Download, Search, ChevronRight, FileText, BarChart4, PieChart, TrendingUp, Presentation, Calendar, AlertTriangle } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function IntelligentReport({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const dict = {
    KO: {
      menu_title: "지능형 리포트 (AI Executive Report)",
      menu_desc: "전사 ERP 데이터를 종합 분석하여 경영진을 위한 핵심 인사이트와 맞춤형 요약 리포트를 자동 생성합니다.",
      lbl_sync: "AI 데이터 분석 엔진 활성화 완료",
      btn_action: "새 AI 맞춤형 리포트 생성",
      kpi_1: "이번 달 생성된 리포트", kpi_2: "경영 위험 감지 (Risk)", kpi_3: "긍정적 지표 (Positive)", kpi_4: "데이터 분석 커버리지",
      unit_cases: "건",
      ai_title: "AI 일일 경영 브리핑 (Executive Summary)",
      ai_content_1: "이번 주 생산 효율(OEE)은 전주 대비 4.2% 상승한 88.5%를 기록했으며, 베트남 하이퐁 공장의 수율 개선이 주요 요인입니다.",
      ai_content_2: "단, 구리(Cu) 원자재의 글로벌 LME 단가 상승으로 인해 다음 달 예상 제조 원가가 약 2.1% 증가할 리스크가 감지되었습니다. 스마트 발주서의 안전 재고 비율 상향을 권장합니다.",
      th_1: "리포트 ID / 제목", th_2: "분석 대상 / 카테고리", th_3: "생성 일시 / 요청자", th_4: "주요 키워드", th_5: "포맷",
      format_pdf: "PDF 보고서", format_ppt: "PPTX 브리핑", format_xls: "Excel 데이터"
    },
    VN: {
      menu_title: "Báo Cáo Thông Minh (AI Report)",
      menu_desc: "Phân tích toàn bộ dữ liệu ERP để tự động tạo thông tin chi tiết cốt lõi và báo cáo tóm tắt tùy chỉnh cho ban giám đốc.",
      lbl_sync: "Động cơ phân tích dữ liệu AI đã kích hoạt",
      btn_action: "Tạo báo cáo AI tùy chỉnh mới",
      kpi_1: "Báo cáo đã tạo tháng này", kpi_2: "Rủi ro QL được phát hiện", kpi_3: "Chỉ số tích cực", kpi_4: "Độ phủ phân tích dữ liệu",
      unit_cases: "Vụ",
      ai_title: "Tóm tắt Điều hành Hàng ngày bằng AI",
      ai_content_1: "Hiệu suất sản xuất (OEE) tuần này tăng 4.2% so với tuần trước đạt 88.5%, chủ yếu do cải thiện tỷ lệ đạt tại nhà máy Hải Phòng.",
      ai_content_2: "Tuy nhiên, do giá đồng (Cu) LME toàn cầu tăng, dự báo chi phí sản xuất tháng tới sẽ tăng khoảng 2.1%. Khuyến nghị tăng tỷ lệ tồn kho an toàn trong Đơn đặt hàng thông minh.",
      th_1: "Mã Báo Cáo / Tiêu đề", th_2: "Đối tượng / Phân loại", th_3: "Thời gian tạo / Người YC", th_4: "Từ khóa chính", th_5: "Định dạng",
      format_pdf: "Báo cáo PDF", format_ppt: "Tóm tắt PPTX", format_xls: "Dữ liệu Excel"
    },
    EN: {
      menu_title: "Intelligent Report (AI Executive)",
      menu_desc: "Comprehensively analyzes ERP data to auto-generate core insights and customized summary reports for management.",
      lbl_sync: "AI Data Analytics Engine Activated",
      btn_action: "Generate New AI Report",
      kpi_1: "Reports Generated (MTD)", kpi_2: "Detected Risks", kpi_3: "Positive Indicators", kpi_4: "Data Analysis Coverage",
      unit_cases: "Reports",
      ai_title: "AI Daily Executive Briefing",
      ai_content_1: "This week's OEE rose by 4.2% to 88.5%, primarily driven by yield improvements at the Vietnam Hai Phong plant.",
      ai_content_2: "However, due to rising global LME Copper prices, next month's expected manufacturing cost is projected to increase by 2.1%. Recommending an upward adjustment in safety stock via Smart PO.",
      th_1: "Report ID / Title", th_2: "Target / Category", th_3: "Generated At / Requester", th_4: "Key Tags", th_5: "Format",
      format_pdf: "PDF Report", format_ppt: "PPTX Brief", format_xls: "Excel Data"
    }
  };

  const t = dict[currentLang];

  const reportList = [
    { id: "REP-2605-014", title: "5월 3주차 전사 생산 및 원가 분석 리포트", category: "제조 / 재무 통합", date: "2026-05-22 08:30", requester: "System (Auto)", tags: ["OEE 향상", "원가 상승 경고"], format: t.format_pdf, icon: <FileText size={14}/>, color: "bg-rose-100 text-rose-700 border-rose-200" },
    { id: "REP-2605-013", title: "베트남 하이퐁 공장 품질 불량(PPM) 원인 분석", category: "품질 관제 (QA)", date: "2026-05-20 14:15", requester: "최품질 이사", tags: ["도금 불량", "협력사 귀책"], format: t.format_ppt, icon: <Presentation size={14}/>, color: "bg-amber-100 text-amber-700 border-amber-200" },
    { id: "REP-2605-011", title: "주요 원자재(AL/CU) 안전 재고 및 발주 시뮬레이션", category: "공급망 (SCM)", date: "2026-05-18 10:00", requester: "박구매 팀장", tags: ["MOQ 최적화", "LME 연동"], format: t.format_xls, icon: <BarChart4 size={14}/>, color: "bg-emerald-100 text-emerald-700 border-emerald-200" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 🟢 상단 헤더 */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-violet-600 rounded-2xl text-white shadow-lg shadow-violet-600/20">
            <BrainCircuit className="w-7 h-7" />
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
            <Sparkles size={18} className="animate-pulse" /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 📊 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><FileText size={12}/> {t.kpi_1}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">24 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><TrendingUp size={12}/> {t.kpi_2}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">2 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><Sparkles size={12}/> {t.kpi_3}</p>
          <h3 className="text-2xl font-black text-emerald-500 mt-1">5 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><PieChart size={12}/> {t.kpi_4}</p>
          <h3 className="text-2xl font-black text-violet-600 mt-1">98.5 %</h3>
        </div>
      </div>

      {/* ✨ AI 경영 브리핑 패널 (Highlight) */}
      <div className="bg-gradient-to-br from-violet-900 to-slate-900 rounded-[32px] shadow-xl border border-violet-800 p-6 shrink-0 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-violet-500/20 blur-3xl rounded-full"></div>
        <h2 className="text-sm font-black text-violet-300 uppercase tracking-wider flex items-center gap-2 mb-4 relative z-10">
          <BrainCircuit size={18} className="text-violet-400" /> {t.ai_title}
        </h2>
        <div className="space-y-3 relative z-10">
          <div className="bg-slate-900/50 border border-slate-700/50 p-4 rounded-2xl flex items-start gap-3">
            <span className="bg-emerald-500/20 text-emerald-400 p-1.5 rounded-lg mt-0.5"><TrendingUp size={16}/></span>
            <p className="text-slate-300 text-sm leading-relaxed">{t.ai_content_1}</p>
          </div>
          <div className="bg-slate-900/50 border border-slate-700/50 p-4 rounded-2xl flex items-start gap-3">
            {/* 💡 문제의 AlertTriangle 아이콘 사용 부분입니다 */}
            <span className="bg-amber-500/20 text-amber-400 p-1.5 rounded-lg mt-0.5"><AlertTriangle size={16}/></span>
            <p className="text-slate-300 text-sm leading-relaxed">{t.ai_content_2}</p>
          </div>
        </div>
      </div>

      {/* 📋 리포트 히스토리 데이터 그리드 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden min-h-[250px]">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-violet-500 outline-none" placeholder="Search Report Title or ID..." />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5">{t.th_2}</th>
                <th className="p-5">{t.th_3}</th>
                <th className="p-5">{t.th_4}</th>
                <th className="p-5 text-center">{t.th_5}</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {reportList.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10 w-1/3">
                    <div className="font-black text-gray-900 group-hover:text-violet-600 transition-colors truncate">{item.title}</div>
                    <div className="text-[10px] font-mono font-bold text-slate-400 mt-0.5">{item.id}</div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-700 font-bold text-xs">{item.category}</div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-600 font-mono text-[11px] font-bold flex items-center gap-1.5"><Calendar size={12} className="text-slate-400"/> {item.date}</div>
                    <div className="text-[10px] text-slate-400 mt-1">요청: {item.requester}</div>
                  </td>
                  <td className="p-5">
                    <div className="flex gap-1.5 flex-wrap">
                      {item.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded-md">{tag}</span>
                      ))}
                    </div>
                  </td>
                  <td className="p-5 text-center">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border mx-auto inline-flex items-center gap-1.5 justify-center w-28 ${item.color}`}>
                      {item.icon} {item.format}
                    </span>
                  </td>
                  <td className="p-5 pr-8 text-right text-gray-300 group-hover:text-violet-600 transition-colors cursor-pointer">
                    <Download size={18} className="inline hover:scale-110 transition-transform" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}