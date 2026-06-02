import { useState } from 'react';
import { Building2, Search, Filter, Plus, ChevronRight, CheckCircle2, ShieldCheck, Award, Download, Globe, MessageSquare } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function VendorPortal({ currentLang }: { currentLang: LangType }) {
  // 💡 좌측 메뉴명과 100% 동기화한 프리미엄 다국어 사전
  const dict = {
    KO: {
      menu_title: "협력사 상생 포털",
      menu_desc: "글로벌 협력사 등록 현황, 정기 품질 평가 및 동반 성장 지원 프로그램을 통합 관리합니다.",
      lbl_sync: "글로벌 협력사 네트워크 연동 중",
      btn_action: "신규 협력사 등록 심사",
      kpi_1: "총 등록 협력사 수",
      kpi_2: "신규 등록 심사 대기",
      kpi_3: "품질 인증 갱신 대상",
      kpi_4: "상생 협력 등급 우수",
      unit_cases: "건",
      unit_vendors: "개사",
      th_1: "협력사명 / 구분",
      th_2: "주요 공급 품목",
      th_3: "품질/공정 등급",
      th_4: "최종 평가일",
      status_1: "정상 거래 (Active)",
      status_2: "심사 진행 (Auditing)",
      status_3: "인증 만료 경고 (Expired)"
    },
    VN: {
      menu_title: "협력사 상생 포털",
      menu_desc: "Quản lý tích hợp tình trạng đăng ký nhà cung cấp toàn cầu, đánh giá chất lượng định kỳ và các chương trình hỗ trợ cùng phát triển.",
      lbl_sync: "Đang kết nối mạng lưới đối tác toàn cầu",
      btn_action: "Thẩm định đăng ký mới",
      kpi_1: "Tổng số nhà cung cấp",
      kpi_2: "Hồ sơ chờ thẩm định",
      kpi_3: "Đối tượng gia hạn chứng nhận",
      kpi_4: "Xếp hạng hợp tác xuất sắc",
      unit_cases: "Vụ",
      unit_vendors: "Công ty",
      th_1: "Tên đối tác / Phân loại",
      th_2: "Mặt hàng cung cấp chính",
      th_3: "Xếp hạng chất lượng",
      th_4: "Ngày đánh giá cuối",
      status_1: "Đang giao dịch (Active)",
      status_2: "Đang thẩm định (Auditing)",
      status_3: "Cảnh báo hết hạn (Expired)"
    },
    EN: {
      menu_title: "협력사 상생 포털",
      menu_desc: "Integrated management of global vendor registration, periodic quality audits, and shared growth programs.",
      lbl_sync: "Global Partner Network Connected",
      btn_action: "Vendor Audit Request",
      kpi_1: "Total Registered Vendors",
      kpi_2: "Pending Registration Audit",
      kpi_3: "Cert. Renewal Required",
      kpi_4: "ESG/Partnership Grade A",
      unit_cases: "Case",
      unit_vendors: "Vendors",
      th_1: "Vendor Name / Type",
      th_2: "Primary Supply Items",
      th_3: "Audit / Quality Grade",
      th_4: "Last Audit Date",
      status_1: "Active",
      status_2: "Auditing",
      status_3: "Cert. Expired"
    }
  };

  const t = dict[currentLang || 'KO'];

  const vendorList = [
    { name: "Alcoa Aluminum Corp.", type: "Tier-1", item: "알루미늄 압출 빌렛", grade: "A+", date: "2026-04-15", stage: t.status_1, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { name: "Vina Logistics Group", type: "Tier-2", item: "국제 복합 운송 서비스", grade: "B", date: "2026-05-10", stage: t.status_2, color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
    { name: "Hanseong Precision", type: "Tier-1", item: "금형 정밀 가공 부품", grade: "C", date: "2025-11-20", stage: t.status_3, color: "bg-rose-100 text-rose-700 border-rose-200 animate-pulse" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* [1단계] 통합 프리미엄 다크 헤더 */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-amber-500 rounded-2xl text-white shadow-lg shadow-amber-500/20">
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
          <button className="bg-amber-500 hover:bg-amber-600 text-white font-black px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-amber-500/20">
            <Award size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* [2단계] 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_1}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1">428 {t.unit_vendors}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_2}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">12 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_3}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">8 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_4}</p>
          <h3 className="text-2xl font-black text-indigo-600 mt-1">156 {t.unit_vendors}</h3>
        </div>
      </div>

      {/* [3단계] 메인 데이터 컨테이너 */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-amber-500 outline-none" placeholder="Search vendors or items..." />
          </div>
          <div className="flex gap-2">
            <button className="bg-white border border-gray-200 p-2.5 rounded-xl text-gray-400 hover:bg-gray-50"><Filter size={16} /></button>
            <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 flex items-center gap-2"><Download size={14} /> Export List</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-white shadow-sm">
              <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                <th className="p-5 pl-10">{t.th_1}</th>
                <th className="p-5">{t.th_2}</th>
                <th className="p-5 text-center">{t.th_3}</th>
                <th className="p-5 text-center">{t.th_4}</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
              {vendorList.map((vendor, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5 pl-10">
                    <div className="font-black text-gray-900 group-hover:text-amber-500 transition-colors">{vendor.name}</div>
                    <div className="text-[11px] font-bold text-slate-400 mt-0.5">Classification: {vendor.type}</div>
                  </td>
                  <td className="p-5">
                    <div className="text-slate-800 font-black">{vendor.item}</div>
                  </td>
                  <td className="p-5 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border inline-block w-40 text-center ${vendor.color}`}>{vendor.stage}</span>
                      <span className="text-[10px] font-black text-indigo-500">Grade: {vendor.grade}</span>
                    </div>
                  </td>
                  <td className="p-5 text-center font-mono text-xs text-gray-400 font-bold">{vendor.date}</td>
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