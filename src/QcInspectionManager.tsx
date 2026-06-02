import { useState } from 'react';
import { ClipboardCheck, Search, Download, Plus, ChevronRight, Layers, CheckCircle2, AlertTriangle, XCircle, Barcode, ShieldAlert, Filter } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';
type InspectionTab = 'IQC' | 'LQC' | 'OQC';

export default function QcInspectionManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const [activeTab, setActiveTab] = useState<InspectionTab>('IQC');

  const dict = {
    KO: {
      menu_title: "품질 검사 관제 센터 (IQC / LQC / OQC)",
      menu_desc: "원자재 입고(IQC), 공정 진행(LQC), 제품 출하(OQC) 단계별 품질 검사 성적서를 기록하고 불량률을 실시간 통제합니다.",
      lbl_sync: "품질 계측 시스템 및 계측기 연동 완료",
      btn_action: "신규 검사 성적서 발행",
      kpi_1: "금일 검사 수행 건수", kpi_2: "종합 합격률 (Pass Rate)", kpi_3: "현재 격리/부적합 자재", kpi_4: "고객 클레임 (PPM)",
      unit_cases: "건",
      tab_iqc: "수입 검사 (IQC)", tab_lqc: "중간/공정 검사 (LQC)", tab_oqc: "최종/출하 검사 (OQC)",
      th_1: "검사 번호 / 품목 코드", th_2: "검사 대상 / 로트 번호", th_3: "검사 수량 / 샘플링", th_4: "주요 시험 항목", th_5: "판정 결과",
      status_pass: "합격 (Pass)", status_fail: "불합격 (Fail)", status_hold: "보류 (Hold)"
    },
    VN: {
      menu_title: "Trung Tâm Kiểm Soát Chất Lượng (IQC / LQC / OQC)",
      menu_desc: "Ghi lại biên bản kiểm tra chất lượng theo từng giai đoạn: Nhập vật tư (IQC), Công đoạn SX (LQC), Xuất hàng (OQC) và kiểm soát tỷ lệ lỗi.",
      lbl_sync: "Đang kết nối hệ thống đo lường chất lượng",
      btn_action: "Phát hành biên bản kiểm tra mới",
      kpi_1: "Số vụ kiểm tra hôm nay", kpi_2: "Tỷ lệ đạt tổng hợp", kpi_3: "Vật tư không phù hợp/Cách ly", kpi_4: "Khiếu nại khách hàng (PPM)",
      unit_cases: "Vụ",
      tab_iqc: "Kiểm Tra Đầu Vào (IQC)", tab_lqc: "Kiểm Tra Công Đoạn (LQC)", tab_oqc: "Kiểm Tra Đầu Ra (OQC)",
      th_1: "Mã kiểm tra / Mã hàng", th_2: "Đối tượng kiểm tra / Số LOT", th_3: "Số lượng / Lấy mẫu", th_4: "Mục kiểm tra chính", th_5: "Kết quả đánh giá",
      status_pass: "Đạt (Pass)", status_fail: "Lỗi (Fail)", status_hold: "Tạm dừng (Hold)"
    },
    EN: {
      menu_title: "Quality Inspection Center (IQC / LQC / OQC)",
      menu_desc: "Records inspection reports for incoming materials (IQC), in-process lines (LQC), and outgoing shipments (OQC) to control defect rates.",
      lbl_sync: "Quality Measurement System Live Synced",
      btn_action: "Issue New Inspection Report",
      kpi_1: "Inspections Done (Today)", kpi_2: "Overall Pass Rate", kpi_3: "Non-Conforming Items", kpi_4: "Customer Claims (PPM)",
      unit_cases: "Cases",
      tab_iqc: "Incoming QC (IQC)", tab_lqc: "In-Process QC (LQC)", tab_oqc: "Outgoing QC (OQC)",
      th_1: "Inspection ID / Item Code", th_2: "Target Name / LOT No", th_3: "Inspect Qty / Sampling", th_4: "Key Test Parameters", th_5: "Judgment",
      status_pass: "Pass", status_fail: "Fail", status_hold: "Hold"
    }
  };

  const t = dict[currentLang];

  // 세분화된 시뮬레이션 데이터 마스터
  const inspectionData = {
    IQC: [
      { id: "IQC-2605-001", code: "MAT-AL-COIL", name: "Aluminum Sheet Coil 0.8T", target: "경남스틸(주) 입고분", lot: "LOT-AN-992", qty: "5,000 kg", sampling: "n=5 (MIL-STD-105E)", param: "두께 공차, 인장강도, 화학 성분", result: t.status_pass, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
      { id: "IQC-2605-002", code: "MAT-CU-BAR", name: "High-Pure Copper Busbar 10T", target: "(주)풍산소재 입고분", lot: "LOT-PS-114", qty: "1,500 kg", sampling: "n=3 (전수 검사)", param: "전도도(IACS), 치수 변형률", result: t.status_hold, color: "bg-amber-100 text-amber-700 border-amber-200" }
    ],
    LQC: [
      { id: "LQC-2605-042", code: "WIP-EV-FRAME", name: "EV Battery Housing Frame", target: "가공 4라인 초물/중물 검사", lot: "LOT-WIP-08A", qty: "450 EA", sampling: "n=10 (무작위 주기 샘플링)", param: "홀 중심거, 평면도, 리벳 체결력", result: t.status_pass, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
      { id: "LQC-2605-043", code: "WIP-CU-WIRE", name: "High-Voltage CU Wiring", target: "코팅 공정 종물 검사", lot: "LOT-WIP-12C", qty: "1,200 EA", sampling: "n=5 (파괴 시험)", param: "절연 파괴 전압, 에폭시 두께", result: t.status_fail, color: "bg-rose-100 text-rose-700 border-rose-200 animate-pulse" }
    ],
    OQC: [
      { id: "OQC-2605-081", code: "FG-BATT-EV01", name: "EV Battery Pack M-Series", target: "현대자동차 출하전 최종검사", lot: "FG-HD-2605", qty: "80 EA", sampling: "n=80 (전수 기능 검사)", param: "기밀성 테스팅, 고전압 절연, 외관 스크래치", result: t.status_pass, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
      { id: "OQC-2605-082", code: "FG-COIL-AL08", name: "Processed Aluminum Coil", target: "Tesla Shanghai 수출 검사", lot: "FG-TS-2605", qty: "400 kg", sampling: "n=3 (팔레트 샘플링)", param: "최종 포장 상태, 습도 바인더 확인", result: t.status_pass, color: "bg-emerald-100 text-emerald-700 border-emerald-200" }
    ]
  };

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 🟢 프리미엄 다크 헤더 (Rose/품질 테마 규격) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-rose-500 rounded-2xl text-white shadow-lg shadow-rose-500/20">
            <ClipboardCheck className="w-7 h-7" />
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
            <Plus size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 📊 품질 관리 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1">📋 {t.kpi_1}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">48 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1">🎯 {t.kpi_2}</p>
          <h3 className="text-2xl font-black text-emerald-500 mt-1">98.42 %</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><ShieldAlert size={12}/> {t.kpi_3}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">1 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1">⚠️ {t.kpi_4}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1">15 PPM</h3>
        </div>
      </div>

      {/* 🗂️ IQC / LQC / OQC 3단계 공정 분화 탭 세그먼트 */}
      <div className="flex p-1.5 bg-slate-200/60 rounded-2xl w-full max-w-2xl border border-slate-200 shrink-0 shadow-inner">
        {(['IQC', 'LQC', 'OQC'] as InspectionTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-xs font-black rounded-xl transition-all duration-300 uppercase tracking-wider ${
              activeTab === tab 
                ? 'bg-slate-900 text-white shadow-xl scale-[1.02]' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab === 'IQC' && t.tab_iqc}
            {tab === 'LQC' && t.tab_lqc}
            {tab === 'OQC' && t.tab_oqc}
          </button>
        ))}
      </div>

      {/* 📋 메인 데이터 그리드 컨테이너 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-rose-500 outline-none" placeholder="Search Inspection ID or LOT..." />
          </div>
          <div className="flex items-center gap-2">
            <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2"><Filter size={14} /> Filter</button>
            <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2"><Download size={14} /> Export Quality Log</button>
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
              {inspectionData[activeTab].map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10">
                    <div className="font-black text-gray-900 group-hover:text-rose-600 transition-colors">{item.id}</div>
                    <div className="text-[11px] font-mono font-black text-slate-400 mt-0.5">{item.code}</div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-800 font-black">{item.name}</div>
                    <div className="text-[11px] font-bold text-slate-400 mt-0.5 flex items-center gap-1 text-indigo-600">
                      <Barcode size={12}/> {item.lot} ({item.target})
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-900 font-mono font-black text-sm">{item.qty}</div>
                    <div className="text-[10px] text-slate-400 font-bold mt-0.5">{item.sampling}</div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-600 font-bold text-xs max-w-xs truncate" title={item.param}>
                      {item.param}
                    </div>
                  </td>
                  <td className="p-5 text-center">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border inline-block w-32 text-center ${item.color}`}>{item.result}</span>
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