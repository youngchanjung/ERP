import { useState } from 'react';
import { Settings, Search, Calculator, ChevronRight, Download, RefreshCcw, DollarSign, Globe } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function Simulator({ currentLang }: { currentLang: LangType }) {
  const dict = {
    KO: {
      menu_title: "한-베 통합 견적 시뮬레이터",
      menu_desc: "한국 안산 본사와 베트남 하이퐁 공장의 제조 원가를 통합하여 실시간 견적을 시뮬레이션합니다.",
      lbl_sync: "양국 법인 원가 DB 실시간 연동 중",
      btn_action: "견적 결과 생성",
      kpi_1: "최종 예상 견적액", kpi_2: "한국 제조원가 비중", kpi_3: "베트남 제조원가 비중", kpi_4: "예상 영업 이익률",
      label_kor: "안산 본사 (HQ) 입력 지역", label_vn: "하이퐁 공장 (VN) 입력 지역"
    },
    VN: {
      menu_title: "한-베 통합 견적 시뮬레이터",
      menu_desc: "Mô phỏng báo giá thời gian thực bằng cách hợp nhất chi phí sản xuất tại HQ Ansan và nhà máy Hải Phòng.",
      lbl_sync: "Đang đồng bộ DB chi phí hai quốc gia",
      btn_action: "Tạo kết quả báo giá",
      kpi_1: "Tổng báo giá dự kiến", kpi_2: "Tỷ trọng chi phí HQ", kpi_3: "Tỷ trọng chi phí VN", kpi_4: "Biên lợi nhuận dự kiến",
      label_kor: "Khu vực nhập HQ Ansan", label_vn: "Khu vực nhập nhà máy Hải Phòng"
    },
    EN: {
      menu_title: "한-베 통합 견적 시뮬레이터",
      menu_desc: "Simulates real-time quotations by integrating manufacturing costs from Ansan HQ and Hai Phong plant.",
      lbl_sync: "Bilateral Cost DB Live Synced",
      btn_action: "Generate Quotation",
      kpi_1: "Total Estimated Quote", kpi_2: "HQ Cost Weight", kpi_3: "VN Cost Weight", kpi_4: "Est. Operating Margin",
      label_kor: "Ansan HQ Input Area", label_vn: "Hai Phong Plant Input Area"
    }
  };

  const t = dict[currentLang || 'KO'];
  const currency = currentLang === 'KO' ? '₩' : currentLang === 'VN' ? '₫' : '$';

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 🟢 프리미엄 다크 헤더 */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-600/20">
            <Settings className="w-7 h-7" />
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
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20">
            <Calculator size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 📊 결과 요약 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100"><p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_1}</p><h3 className="text-2xl font-black text-blue-600 mt-1">{currency} 1,240M</h3></div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100"><p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_2}</p><h3 className="text-2xl font-black text-slate-800 mt-1">45%</h3></div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100"><p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_3}</p><h3 className="text-2xl font-black text-orange-500 mt-1">55%</h3></div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100"><p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_4}</p><h3 className="text-2xl font-black text-emerald-600 mt-1">12.4%</h3></div>
      </div>

      {/* 🖥️ 통합 견적 입력 분할 그리드 */}
      <div className="flex-1 grid grid-cols-2 gap-6 overflow-hidden">
        {/* 한국 입력 지역 */}
        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 p-8 flex flex-col">
          <h2 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-6 border-b border-slate-100 pb-4">{t.label_kor}</h2>
          <div className="space-y-4">
            <input type="text" className="w-full p-4 bg-slate-50 rounded-2xl text-xs font-bold border border-slate-200" placeholder="Material Cost (KR)" />
            <input type="text" className="w-full p-4 bg-slate-50 rounded-2xl text-xs font-bold border border-slate-200" placeholder="Labor Cost (KR)" />
            <div className="flex justify-between items-center bg-slate-100 p-4 rounded-2xl font-black text-xs text-slate-600">
              <span>Subtotal HQ</span> <span>{currency} 558,000,000</span>
            </div>
          </div>
        </div>

        {/* 베트남 입력 지역 */}
        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 p-8 flex flex-col">
          <h2 className="text-sm font-black text-orange-500 uppercase tracking-widest mb-6 border-b border-orange-100 pb-4">{t.label_vn}</h2>
          <div className="space-y-4">
            <input type="text" className="w-full p-4 bg-orange-50 rounded-2xl text-xs font-bold border border-orange-100" placeholder="Material Cost (VN)" />
            <input type="text" className="w-full p-4 bg-orange-50 rounded-2xl text-xs font-bold border border-orange-100" placeholder="Labor Cost (VN)" />
            <div className="flex justify-between items-center bg-orange-100 p-4 rounded-2xl font-black text-xs text-orange-600">
              <span>Subtotal VN</span> <span>{currency} 682,000,000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}