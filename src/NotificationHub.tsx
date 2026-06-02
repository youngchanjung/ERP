import { useState } from 'react';
import { 
  Bell, BellOff, Info, AlertTriangle, CheckCircle2, ShieldAlert, 
  Search, Filter, ChevronRight, MailOpen, Trash2, CheckSquare, Globe, Clock
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function NotificationHub({ currentLang }: { currentLang: LangType }) {
  // 💡 1. 통합 알림 센터 전용 다국어 사전 정의
  const dict = {
    KO: {
      title: "통합 알림 관제 센터",
      desc: "글로벌 공정 경보, 결재 요청, 품질 NCR 상태 변화 등 모든 동기화 알림 피드를 실시간 모니터링합니다.",
      lbl_all_read: "모든 알림 읽음 처리",
      search_placeholder: "알림 내용, 송신 부서, 키워드 검색...",
      
      // KPI 카드
      kpi_unread: "미확인 신규 알림",
      kpi_system: "시스템 경보 발생",
      kpi_approval: "결재/승인 요청 대기",
      kpi_quality: "품질/자재 통지",
      kpi_unit_cases: "건",
      
      // 필터 탭
      tab_all: "전체 알림",
      tab_critical: "긴급/경보",
      tab_workflow: "결재/워크플로",

      // 알림 메시지 샘플 매핑 (다국어화)
      msg_1: "[생산 관제] 베트남 하이퐁 압출 2라인 피크 전력 임계치 초과 - 제어 필요",
      msg_2: "[품질 검사] LOT-EV-20260521-14 치수 공차 초과 부적합(NCR) 봉쇄 발생",
      msg_3: "[전자 결재] '베트남 공장 소모품 구매 품의' 문서의 결재 차례입니다.",
      msg_4: "[시스템] 주간 글로벌 데이터베이스 증분 백업 성공 완료",

      // 부서명 매핑
      dept_mes: "제조MES팀",
      dept_qa: "품질보증QA",
      dept_fin: "재무관리팀",
      dept_it: "IT전략팀"
    },
    VN: {
      title: "Trung tâm Kiểm soát Thông báo Tích hợp",
      desc: "Giám sát thời gian thực tất cả các nguồn cấp thông báo đồng bộ bao gồm cảnh báo quy trình toàn cầu, yêu cầu phê duyệt và thay đổi trạng thái QA NCR.",
      lbl_all_read: "Đánh dấu tất cả là đã đọc",
      search_placeholder: "Tìm kiếm nội dung thông báo, bộ phận gửi, từ khóa...",
      
      kpi_unread: "Thông báo mới chưa đọc",
      kpi_system: "Cảnh báo hệ thống phát sinh",
      kpi_approval: "Yêu cầu phê duyệt đang chờ",
      kpi_quality: "Thông báo chất lượng / vật tư",
      kpi_unit_cases: "Vụ",
      
      tab_all: "Tất cả thông báo",
      tab_critical: "Khẩn cấp / Cảnh báo",
      tab_workflow: "Phê duyệt / Quy trình",

      msg_1: "[Kiểm soát SX] Dây chuyền đùn 2 Hải Phòng vượt quá ngưỡng điện năng đỉnh - Cần kiểm tra",
      msg_2: "[Kiểm tra chất lượng] Phát sinh phong tỏa không đạt (NCR) đối với LOT-EV-20260521-14 do vượt dung sai",
      msg_3: "[Phê duyệt điện tử] Đến lượt bạn duyệt tài liệu 'Tờ trình mua văn phòng phẩm nhà máy VN'",
      msg_4: "[Hệ thống] Sao lưu tăng dần cơ sở dữ liệu đám mây toàn cầu hàng tuần thành công",

      dept_mes: "Đội SX MES",
      dept_qa: "Đội Quản lý QA",
      dept_fin: "Đội Tài chính",
      dept_it: "Đội Chiến lược IT"
    },
    EN: {
      title: "Integrated Notification Hub",
      desc: "Real-time monitoring of all synchronized notification feeds including global process alerts, approval requests, and QA NCR status updates.",
      lbl_all_read: "Mark All as Read",
      search_placeholder: "Search notification content, department, keywords...",
      
      kpi_unread: "Unread New Notifications",
      kpi_system: "System Alerts Triggered",
      kpi_approval: "Pending Approvals",
      kpi_quality: "Quality / Material Notices",
      kpi_unit_cases: "Case",
      
      tab_all: "All Feeds",
      tab_critical: "Critical / Alerts",
      tab_workflow: "Workflow / Approvals",

      msg_1: "[MES Control] Haiphong Extrusion Line 2 exceeded peak power threshold - Control required",
      msg_2: "[Quality Inspection] Non-Conformance Report (NCR) lock triggered for LOT-EV-20260521-14",
      msg_3: "[E-Approval] Your approval is requested for 'VN Factory Consumables Purchase Request'",
      msg_4: "[System] Weekly global database incremental cloud backup completed successfully",

      dept_mes: "Manufacturing",
      dept_qa: "QA Team",
      dept_fin: "Finance",
      dept_it: "IT Strategy"
    }
  };

  const t = dict[currentLang || 'KO'];
  const [activeTab, setActiveTab] = useState<'all' | 'critical' | 'workflow'>('all');

  // 실시간 알림 피드 동적 데이터 시뮬레이션 구조
  const notificationList = [
    { id: "NOTI-01", type: "critical", msg: t.msg_1, dept: t.dept_mes, time: "3 min ago", isRead: false, icon: <ShieldAlert className="w-5 h-5 text-rose-600" />, bg: "bg-rose-50/70 border-rose-100" },
    { id: "NOTI-02", type: "critical", msg: t.msg_2, dept: t.dept_qa, time: "12 min ago", isRead: false, icon: <AlertTriangle className="w-5 h-5 text-amber-600" />, bg: "bg-amber-50/70 border-amber-100 animate-pulse" },
    { id: "NOTI-03", type: "workflow", msg: t.msg_3, dept: t.dept_fin, time: "45 min ago", isRead: false, icon: <Clock className="w-5 h-5 text-indigo-600" />, bg: "bg-indigo-50/70 border-indigo-100" },
    { id: "NOTI-04", type: "system", msg: t.msg_4, dept: t.dept_it, time: "2 hours ago", isRead: true, icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />, bg: "bg-white border-gray-100" }
  ];

  // 탭 필터링 로직
  const filteredNotifys = notificationList.filter(item => {
    if (activeTab === 'critical') return item.type === 'critical';
    if (activeTab === 'workflow') return item.type === 'workflow';
    return true;
  });

  return (
    /* 💡 핵심 수정 포인트: 하드코딩된 크기를 탈피하고 가로/세로 화면 크기에 꽉 차도록 확장 레이아웃 설계 */
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-5">
      
      {/* 🟢 상단 타이틀 통합 관제 바 */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-gray-800 flex items-center tracking-tight">
            <Bell className="w-7 h-7 mr-3 text-indigo-600 animate-bounce" /> {t.title}
          </h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">{t.desc}</p>
        </div>
        <button className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-black px-4 py-2.5 rounded-xl text-xs transition-all flex items-center shrink-0 border border-indigo-100">
          <CheckSquare className="w-4 h-4 mr-2" /> {t.lbl_all_read}
        </button>
      </div>

      {/* 📊 동기화 알림 통계 유닛 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-xs uppercase tracking-wider">{t.kpi_unread}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">3 {t.kpi_unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-xs uppercase tracking-wider">{t.kpi_system}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1">2 {t.kpi_unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-xs uppercase tracking-wider">{t.kpi_approval}</p>
          <h3 className="text-2xl font-black text-indigo-600 mt-1">1 {t.kpi_unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-xs uppercase tracking-wider">{t.kpi_quality}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">0 {t.kpi_unit_cases}</h3>
        </div>
      </div>

      {/* 📋 화면 크기에 맞춰 동적으로 늘어나는 메인 피드 컨테이너 박스 */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        
        {/* 상단 탭 및 탐색 툴바 */}
        <div className="p-5 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
            <button onClick={() => setActiveTab('all')} className={`flex-1 sm:flex-none px-5 py-2 rounded-lg text-xs font-black transition-all ${activeTab === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>{t.tab_all}</button>
            <button onClick={() => setActiveTab('critical')} className={`flex-1 sm:flex-none px-5 py-2 rounded-lg text-xs font-black transition-all ${activeTab === 'critical' ? 'bg-white text-rose-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>{t.tab_critical}</button>
            <button onClick={() => setActiveTab('workflow')} className={`flex-1 sm:flex-none px-5 py-2 rounded-lg text-xs font-black transition-all ${activeTab === 'workflow' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>{t.tab_workflow}</button>
          </div>
          
          <div className="relative w-full sm:w-80">
            <Search className="w-3.5 h-3.5 absolute left-3.5 top-2.5 text-gray-400" />
            <input type="text" placeholder={t.search_placeholder} className="w-full p-2 pl-9 pr-4 bg-white border border-gray-200 rounded-xl text-xs font-bold focus:outline-none focus:border-indigo-500" />
          </div>
        </div>

        {/* 💡 알림 목록 리스트 스크롤 영역 (flex-1과 overflow-y-auto를 부여하여 높이가 자동 커스텀 조절됨) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar">
          {filteredNotifys.map((item) => (
            <div key={item.id} className={`p-4 rounded-2xl border transition-all duration-200 flex items-start gap-4 hover:shadow-md ${item.bg}`}>
              <div className="p-2.5 bg-white rounded-xl shadow-sm border border-gray-100 shrink-0">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-slate-800 text-white rounded font-sans tracking-wider">{item.dept}</span>
                  <span className="text-[10px] text-gray-400 font-mono font-bold">{item.id}</span>
                  {!item.isRead && <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>}
                </div>
                <p className="text-sm font-black text-slate-800 mt-1.5 truncate tracking-tight">{item.msg}</p>
              </div>
              <div className="flex flex-col items-end justify-between h-full gap-2 text-right shrink-0">
                <span className="text-[11px] font-bold text-gray-400 flex items-center gap-1">
                  <Clock size={12} /> {item.time}
                </span>
                <div className="flex gap-1 opacity-60 group-hover:opacity-100">
                  <button className="text-gray-400 hover:text-indigo-600 p-1 hover:bg-white rounded-lg border border-transparent hover:border-gray-100"><MailOpen size={14} /></button>
                  <button className="text-gray-400 hover:text-rose-600 p-1 hover:bg-white rounded-lg border border-transparent hover:border-gray-100"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}

          {filteredNotifys.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-gray-300 space-y-2 py-20">
              <BellOff size={48} className="stroke-1 text-gray-200" />
              <p className="text-sm font-bold text-gray-400">새로운 알림이 존재하지 않습니다.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}