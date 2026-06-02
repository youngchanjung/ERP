import { useState } from 'react';
// 💡 CheckCircle2 아이콘 임포트 누락을 해결했습니다!
import { Layers, Search, Filter, Plus, ChevronRight, DollarSign, Download, Building2, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function FinanceCenter({ currentLang }: { currentLang: LangType }) {
  const dict = {
    KO: {
      menu_title: "재무 관리 센터",
      menu_desc: "글로벌 법인 간 실시간 자금 흐름(Cash Flow), 매출/매입 채권 및 통합 재무 건전성을 관제합니다.",
      lbl_sync: "글로벌 재무 DB 동기화 완료",
      btn_action: "월 결산 전표 마감",
      kpi_1: "당월 연결 총 매출", kpi_2: "영업 이익률 (OPM)", kpi_3: "가용 현금 자산", kpi_4: "미수 채권 경보",
      unit_cases: "건",
      th_1: "법인 / 계정과목 (Account)", th_2: "전기 이월 잔액", th_3: "당기 발생 (수입/지출)", th_4: "당월 누적 잔액",
      status_1: "건전 (Healthy)", status_2: "관찰 (Watch)", status_3: "위험 (Risk)"
    },
    VN: {
      menu_title: "Trung Tâm Quản Lý Tài Chính",
      menu_desc: "Giám sát dòng tiền (Cash Flow), công nợ phải thu/phải trả và sức khỏe tài chính toàn cầu thời gian thực.",
      lbl_sync: "Đồng bộ DB tài chính toàn cầu",
      btn_action: "Chốt sổ kế toán tháng",
      kpi_1: "Tổng doanh thu hợp nhất", kpi_2: "Biên lợi nhuận HĐ (OPM)", kpi_3: "Tiền mặt khả dụng", kpi_4: "Cảnh báo nợ phải thu",
      unit_cases: "Vụ",
      th_1: "Pháp nhân / Tài khoản kế toán", th_2: "Số dư đầu kỳ", th_3: "Phát sinh trong kỳ", th_4: "Số dư cuối kỳ",
      status_1: "Lành mạnh (Healthy)", status_2: "Theo dõi (Watch)", status_3: "Rủi ro (Risk)"
    },
    EN: {
      menu_title: "Finance Center",
      menu_desc: "Monitors real-time cash flow, AR/AP, and integrated financial health across global subsidiaries.",
      lbl_sync: "Global Financial DB Synced",
      btn_action: "Close Monthly Ledger",
      kpi_1: "Consolidated Revenue", kpi_2: "Operating Margin (OPM)", kpi_3: "Available Cash", kpi_4: "AR Delinquency Alerts",
      unit_cases: "Case",
      th_1: "Entity / Account Name", th_2: "Beginning Balance", th_3: "Current Period (In/Out)", th_4: "Ending Balance",
      status_1: "Healthy", status_2: "Watch", status_3: "Risk"
    }
  };

  const t = dict[currentLang || 'KO'];
  const currency = currentLang === 'KO' ? '₩' : currentLang === 'VN' ? '₫' : '$';

  const financeData = [
    { entity: "한국 본사 (HQ)", account: "제품 매출액 (Sales Revenue)", beg_kr: "12,500M", beg_vn: "227.5B", per_kr: "+ 4,200M", per_vn: "+ 76.4B", end_kr: "16,700M", end_vn: "303.9B", status: t.status_1, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { entity: "베트남 하이퐁 (P1)", account: "제조 직접 노무비 (Direct Labor)", beg_kr: "850M", beg_vn: "15.4B", per_kr: "- 120M", per_vn: "- 2.1B", end_kr: "970M", end_vn: "17.6B", status: t.status_2, color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
    { entity: "글로벌 통합 (Global)", account: "국제 물류 운반비 (Freight Exp.)", beg_kr: "450M", beg_vn: "8.1B", per_kr: "- 280M", per_vn: "- 5.0B", end_kr: "730M", end_vn: "13.2B", status: t.status_3, color: "bg-rose-100 text-rose-700 border-rose-200 animate-pulse" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 프리미엄 다크 헤더 (Violet 테마 적용) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-violet-600 rounded-2xl text-white shadow-lg shadow-violet-600/20">
            <Layers className="w-7 h-7" />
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
            <CheckCircle2 size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_1}</p>
          <h3 className="text-2xl font-black text-violet-600 mt-1">{currency} {currentLang === 'KO' ? '16,700M' : currentLang === 'VN' ? '303.9B' : '12.2M'}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_2}</p>
          <h3 className="text-2xl font-black text-emerald-600 mt-1">18.5%</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_3}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">{currency} {currentLang === 'KO' ? '4,120M' : currentLang === 'VN' ? '74.9B' : '3.01M'}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_4}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">3 {t.unit_cases}</h3>
        </div>
      </div>

      {/* 메인 데이터 그리드 컨테이너 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-violet-600 outline-none" placeholder="Search accounts or entities..." />
          </div>
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2"><Download size={14} /> Export Trial Balance</button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5 text-right">{t.th_2}</th>
                <th className="p-5 text-right">{t.th_3}</th>
                <th className="p-5 text-right">{t.th_4}</th>
                <th className="p-5 text-center">Health Indicator</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {financeData.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10">
                    <div className="font-black text-gray-900 group-hover:text-violet-600 transition-colors">{item.account}</div>
                    <div className="flex items-center gap-1.5 mt-1 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      <Building2 size={12} className="text-violet-400" /> {item.entity}
                    </div>
                  </td>
                  <td className="p-5 text-right font-mono font-black text-slate-400">{currency} {currentLang === 'KO' ? item.beg_kr : item.beg_vn}</td>
                  <td className="p-5 text-right font-mono font-black text-indigo-600">{currentLang === 'KO' ? item.per_kr : item.per_vn}</td>
                  <td className="p-5 text-right font-mono font-black text-slate-900 text-base">{currency} {currentLang === 'KO' ? item.end_kr : item.end_vn}</td>
                  <td className="p-5 text-center">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border inline-block w-36 text-center ${item.color}`}>{item.status}</span>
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