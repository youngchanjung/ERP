import { useState } from 'react';
import { Container, Truck, Search, Filter, Plus, ChevronRight, CheckCircle2, Clock, AlertTriangle, Download, Globe } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function LoadingDock({ currentLang }: { currentLang: LangType }) {
  // 💡 좌측 메뉴명과 100% 일치시킨 프리미엄 다국어 사전
  const dict = {
    KO: {
      menu_title: "상/하차 도크 관제 시스템",
      menu_desc: "글로벌 물류 하역장 도크의 실시간 배정 상태, 차량 입출고 현황 및 정체 리스크를 관제합니다.",
      lbl_sync: "하역장 도크 센서 실시간 연동 중",
      btn_action: "신규 배정 스케줄 등록",
      kpi_1: "현재 가동 도크 수",
      kpi_2: "입고 대기 차량",
      kpi_3: "출고 대기 차량",
      kpi_4: "도크 정체 경보",
      unit_cases: "건",
      unit_docks: "개",
      th_1: "도크 번호 / 배정 차량",
      th_2: "작업 유형 / 품목",
      th_3: "진행률 (Progress)",
      th_4: "예상 작업 마감시간",
      status_1: "상차 진행 중 (Loading)",
      status_2: "하차 완료 (Completed)",
      status_3: "승인 대기 (Pending)"
    },
    VN: {
      menu_title: "상/하차 도크 관제 시스템",
      menu_desc: "Giám sát thời gian thực trạng thái phân bổ cầu bốc dỡ (Dock), tình trạng xe ra vào và rủi ro ùn tắc.",
      lbl_sync: "Đang kết nối cảm biến cầu bốc dỡ",
      btn_action: "Đăng ký lịch phân bổ mới",
      kpi_1: "Số cầu đang hoạt động",
      kpi_2: "Xe đang chờ nhập kho",
      kpi_3: "Xe đang chờ xuất kho",
      kpi_4: "Cảnh báo ùn tắc cầu nạp",
      unit_cases: "Vụ",
      unit_docks: "Cầu",
      th_1: "Mã số Cầu / Xe phân bổ",
      th_2: "Loại tác vụ / Mặt hàng",
      th_3: "Tiến độ (Progress)",
      th_4: "Thời gian dự kiến xong",
      status_1: "Đang bốc hàng (Loading)",
      status_2: "Đã dỡ hàng xong (Completed)",
      status_3: "Chờ phê duyệt (Pending)"
    },
    EN: {
      menu_title: "상/하차 도크 관제 시스템",
      menu_desc: "Real-time monitoring of loading dock assignments, vehicle inbound/outbound status, and congestion risks.",
      lbl_sync: "Dock IoT Sensors Live Connected",
      btn_action: "Schedule New Dock",
      kpi_1: "Active Loading Docks",
      kpi_2: "Inbound Pending Trucks",
      kpi_3: "Outbound Pending Trucks",
      kpi_4: "Dock Congestion Alerts",
      unit_cases: "Case",
      unit_docks: "Dock",
      th_1: "Dock No. / Assigned Vehicle",
      th_2: "Task Type / Material",
      th_3: "Progress",
      th_4: "Est. Completion Time",
      status_1: "Loading",
      status_2: "Delivered & Passed",
      status_3: "Pending Gate-In"
    }
  };

  const t = dict[currentLang || 'KO'];

  // 실시간 도크 관제 시뮬레이션 데이터 구조
  const dockList = [
    { dockNo: "DOCK-01", truckNo: "29C-882.14 (HP)", type: currentLang === 'KO' ? "원자재 하차" : "Unloading", item: "알루미늄 빌릿 (Billet)", progress: 85, time: "16:20", stage: t.status_1, color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
    { dockNo: "DOCK-03", truckNo: "경기82사 4410 (HQ)", type: currentLang === 'KO' ? "완제품 상차" : "Loading", item: "EV 하우징 프레임", progress: 100, time: "15:10", stage: t.status_2, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { dockNo: "DOCK-05", truckNo: "15B-993.45 (HP)", type: currentLang === 'KO' ? "자재 대기" : "Pending", item: "도장용 분체 도료", progress: 0, time: "17:00", stage: t.status_3, color: "bg-amber-100 text-amber-700 border-amber-200 animate-pulse" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      
      {/* [1단계] 통합 프리미엄 다크 헤더 디자인 */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-amber-500 rounded-2xl text-white shadow-lg shadow-amber-500/20">
            <Container className="w-7 h-7" />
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
          <button className="bg-amber-500 hover:bg-amber-600 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-amber-500/20">
            <Plus size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* [2단계] 마스터 표준 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_1}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1">3 / 8 {t.unit_docks}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_2}</p>
          {/* 💡 사장님 수량 단위 보정 표준(건, Vụ, Case) 매핑 적용 */}
          <h3 className="text-2xl font-black text-slate-800 mt-1">5 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_3}</p>
          <h3 className="text-2xl font-black text-indigo-600 mt-1">2 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_4}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">1 {t.unit_cases}</h3>
        </div>
      </div>

      {/* [3단계] 마스터 표준 메인 통제 데이터 컨테이너 (내부 스크롤 피팅 구조) */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-amber-500 outline-none" placeholder="Search docks or trucks..." />
          </div>
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2">
            <Download size={14} /> Export Excel
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5">{t.th_2}</th>
                <th className="p-5">{t.th_3}</th>
                <th className="p-5 text-center">{t.th_4}</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {dockList.map((dock, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10">
                    <div className="font-black text-gray-900 group-hover:text-amber-500 transition-colors">{dock.dockNo}</div>
                    <div className="text-[11px] font-mono font-black text-amber-500 mt-0.5">{dock.truckNo}</div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-800 font-black">{dock.type}</div>
                    <div className="text-[11px] text-gray-400 font-bold mt-0.5">Item: <span className="text-slate-600 font-medium">{dock.item}</span></div>
                  </td>
                  <td className="p-5 w-52">
                    <div className="flex justify-between text-[10px] font-black text-slate-400 mb-1.5 uppercase">
                      <span>{dock.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${dock.progress}%` }}></div>
                    </div>
                  </td>
                  <td className="p-5 text-center">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border inline-block w-44 text-center ${dock.color}`}>
                      {dock.stage}
                    </span>
                  </td>
                  <td className="p-5 pr-8 text-right text-gray-300 group-hover:text-amber-500 transition-colors">
                    <ChevronRight size={20} className="inline" />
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