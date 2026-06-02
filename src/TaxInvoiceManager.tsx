import { useState } from 'react';
import { FileText, Search, Download, Plus, ChevronRight, DollarSign, Scale, Calendar, AlertCircle, CheckCircle2, Building2, CreditCard } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';
type ViewMode = 'INVOICE' | 'PAYABLE';

export default function TaxInvoiceManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const [viewMode, setViewMode] = useState<ViewMode>('INVOICE');

  const dict = {
    KO: {
      menu_title: "미지급금 및 세금계산서 관리",
      menu_desc: "매입·매출 세금계산서 발행 내역을 검증하고, 협력사별 미지급금(AP) 잔액과 지급 일정 및 자금 흐름을 통제합니다.",
      lbl_sync: "국세청 홈택스 및 ERP 회계 원장 실시간 연동 중",
      btn_action: "신규 전표 / 전자세금계산서 등록",
      kpi_1: "당월 총 미지급 잔액 (AP)", kpi_2: "금주 지급 예정 금액", kpi_3: "세금계산서 승인 대기", kpi_4: "매입·매출 세액 합계",
      tab_invoice: "전자 세금계산서 내역", tab_payable: "협력사별 미지급금 원장",
      th_1: "발행 번호 / 전표 코드", th_2: "거래처 / 품목명", th_3: "공급가액 (Net)", th_4: "세액 (VAT)", th_5: "합격 금액 / 마감일", th_6: "상태",
      th_p1: "협력사 코드 / 거래처명", th_p2: "총 매입 금액", th_p3: "기지급 금액", th_p4: "미지급 잔액 (AP)", th_p5: "최근 지급 예정일", th_p6: "리스크 등급",
      status_1: "발행 완료 (Approved)", status_2: "국세청 전송 승인 대기", status_3: "마감 미완료 (Draft)",
      risk_normal: "안정 (Normal)", risk_warning: "기일 도래 (Due)", risk_danger: "연체 경고 (Overdue)"
    },
    VN: {
      menu_title: "Quản Lý Hóa Đơn & Khoản Phải Trả (AP)",
      menu_desc: "Xác minh lịch sử phát hành hóa đơn thuế mua/bán, theo dõi số dư khoản phải trả (AP) và lịch thanh toán theo từng nhà cung cấp.",
      lbl_sync: "Đang đồng bộ thời gian thực với Tổng cục Thuế & Sổ cái kế toán",
      btn_action: "Đăng ký chứng từ / Hóa đơn mới",
      kpi_1: "Tổng số dư khoản phải trả (AP)", kpi_2: "Số tiền dự kiến thanh toán tuần này", kpi_3: "Hóa đơn thuế chờ duyệt", kpi_4: "Tổng thuế mua và bán",
      tab_invoice: "Lịch sử hóa đơn thuế điện tử", tab_payable: "Sổ cái khoản phải trả theo NCC",
      th_1: "Mã hóa đơn / Mã chứng từ", th_2: "Đối tác / Tên mặt hàng", th_3: "Giá trị cung cấp", th_4: "Thuế (VAT)", th_5: "Tổng tiền / Hạn chót", th_6: "Trạng thái",
      th_p1: "Mã nhà cung cấp / Tên đối tác", th_p2: "Tổng số tiền mua", th_p3: "Số tiền đã thanh toán", th_p4: "Số dư phải trả (AP)", th_p5: "Hạn thanh toán gần nhất", th_p6: "Mức độ rủi ro",
      status_1: "Đã phát hành (Approved)", status_2: "Chờ truyền dữ liệu thuế", status_3: "Chưa chốt sổ (Draft)",
      risk_normal: "An toàn (Normal)", risk_warning: "Đến hạn (Due)", risk_danger: "Quá hạn (Overdue)"
    },
    EN: {
      menu_title: "Tax Invoice & Accounts Payable (AP)",
      menu_desc: "Verifies buying/selling tax invoice records and tracks accounts payable (AP) balances and payment schedules by supplier.",
      lbl_sync: "Tax Authority & Accounting Ledger Live Synced",
      btn_action: "Register New Voucher / Invoice",
      kpi_1: "Total AP Balance MTD", kpi_2: "Scheduled Payments (Weekly)", kpi_3: "Pending Invoices Approval", kpi_4: "Total Net VAT Value",
      tab_invoice: "E-Tax Invoice Ledger", tab_payable: "AP Ledger by Supplier",
      th_1: "Invoice ID / Voucher Code", th_2: "Client / Item Description", th_3: "Net Supply Value", th_4: "Tax Amount (VAT)", th_5: "Total / Due Date", th_6: "Status",
      th_p1: "Vendor ID / Supplier Name", th_p2: "Total Purchased", th_p3: "Total Paid", th_p4: "Outstanding AP", th_p5: "Next Due Date", th_p6: "Risk Grade",
      status_1: "Approved", status_2: "Pending Tax Sending", status_3: "Draft Ledger",
      risk_normal: "Normal", risk_warning: "Due Soon", risk_danger: "Overdue"
    }
  };

  const t = dict[currentLang];

  // 1. 세금계산서 시뮬레이션 데이터
  const invoiceList = [
    { id: "TX-2026-00421", type: "매입 (Purchase)", client: "경남스틸(주)", item: "Aluminum Sheet Coil 외 3건", net: "₩ 150,000,000", vat: "₩ 15,000,000", total: "₩ 165,000,000", date: "2026-05-31", stage: t.status_1, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { id: "TX-2026-00422", type: "매출 (Sales)", client: "Hyundai Motors", item: "EV Battery Housing Frame", net: "₩ 420,000,000", vat: "₩ 42,000,000", total: "₩ 462,000,000", date: "2026-06-10", stage: t.status_2, color: "bg-amber-100 text-amber-700 border-amber-200" },
    { id: "TX-2026-00423", type: "매입 (Purchase)", client: "(주)풍산소재", item: "Copper Busbar 10T 자재 공급", net: "₩ 85,000,000", vat: "₩ 8,500,000", total: "₩ 93,500,000", date: "2026-05-25", stage: t.status_1, color: "bg-emerald-100 text-emerald-700 border-emerald-200" }
  ];

  // 2. 미지급금(AP) 시뮬레이션 데이터
  const payableList = [
    { id: "VEN-KR-0012", name: "경남스틸(주)", totalBuy: "₩ 450,000,000", paid: "₩ 300,000,000", balance: "₩ 150,000,000", nextDue: "2026-05-31", risk: t.risk_normal, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { id: "VEN-KR-0088", name: "(주)풍산소재", totalBuy: "₩ 280,000,000", paid: "₩ 120,000,000", balance: "₩ 160,000,000", nextDue: "2026-05-25", risk: t.risk_warning, color: "bg-amber-100 text-amber-700 border-amber-200" },
    { id: "VEN-CN-0231", name: "Shanghai Fasteners Ltd.", totalBuy: "₩ 85,000,000", paid: "₩ 45,000,000", balance: "₩ 40,000,000", nextDue: "2026-04-30", risk: t.risk_danger, color: "bg-rose-100 text-rose-700 border-rose-200 animate-pulse" }
  ];

  return (
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      {/* 🟢 프리미엄 다크 헤더 (Slate & Violet 테마 규격) */}
      <div className="bg-slate-900 p-6 rounded-[32px] shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-violet-600 rounded-2xl text-white shadow-lg shadow-violet-600/20">
            <FileText className="w-7 h-7" />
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
            <Plus size={18} /> {t.btn_action}
          </button>
        </div>
      </div>

      {/* 📊 정량 KPI 보드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><CreditCard size={12}/> {t.kpi_1}</p>
          <h3 className="text-2xl font-black text-violet-600 mt-1">₩ 350.0M</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><Calendar size={12}/> {t.kpi_2}</p>
          <h3 className="text-2xl font-black text-amber-500 mt-1">₩ 93.5M</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1">⏱️ {t.kpi_3}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">1 {t.unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1"><Scale size={12}/> {t.kpi_4}</p>
          <h3 className="text-2xl font-black text-emerald-500 mt-1">₩ 65.5M</h3>
        </div>
      </div>

      {/* 🗂️ 세금계산서조회 / 미지급원장 화면 전환 탭 세그먼트 */}
      <div className="flex p-1.5 bg-slate-200/60 rounded-2xl w-full max-w-xl border border-slate-200 shrink-0 shadow-inner">
        {(['INVOICE', 'PAYABLE'] as ViewMode[]).map((mode) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={`flex-1 py-3 text-xs font-black rounded-xl transition-all duration-300 uppercase tracking-wider ${
              viewMode === mode 
                ? 'bg-slate-900 text-white shadow-xl scale-[1.01]' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {mode === 'INVOICE' ? t.tab_invoice : t.tab_payable}
          </button>
        ))}
      </div>

      {/* 📋 메인 데이터 그리드 레이아웃 (선택된 탭에 따라 스위칭) */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/30 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-3 text-gray-400" />
            <input type="text" className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-2xl text-xs font-bold focus:ring-1 focus:ring-violet-500 outline-none" placeholder="Search Company name, invoice code..." />
          </div>
          <button className="bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center gap-2">
            <Download size={14} /> Export Finance Report
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {viewMode === 'INVOICE' ? (
            /* 1️⃣ 전자 세금계산서 원장 뷰 */
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10 bg-white shadow-sm">
                <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                  <th className="p-5 pl-10">{t.th_1}</th>
                  <th className="p-5">{t.th_2}</th>
                  <th className="p-5 text-right">{t.th_3}</th>
                  <th className="p-5 text-right">{t.th_4}</th>
                  <th className="p-5 text-right">{t.th_5}</th>
                  <th className="p-5 text-center">{t.th_6}</th>
                  <th className="p-5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
                {invoiceList.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="p-5 pl-10">
                      <div className="font-black text-gray-900 group-hover:text-violet-600 transition-colors">{item.id}</div>
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded border mt-1 inline-block ${item.type.includes('매입') ? 'text-amber-600 bg-amber-50 border-amber-200' : 'text-sky-600 bg-sky-50 border-sky-200'}`}>{item.type}</span>
                    </td>
                    <td className="p-5">
                      <div className="text-slate-800 font-black">{item.client}</div>
                      <div className="text-[11px] font-bold text-slate-400 mt-0.5">{item.item}</div>
                    </td>
                    <td className="p-5 text-right font-mono text-slate-600 text-xs">{item.net}</td>
                    <td className="p-5 text-right font-mono text-slate-500 text-xs">{item.vat}</td>
                    <td className="p-5 text-right">
                      <div className="font-mono font-black text-slate-900">{item.total}</div>
                      <div className="text-[10px] text-rose-500 font-bold mt-0.5 flex items-center justify-end gap-1"><Calendar size={10}/> 기한: {item.date}</div>
                    </td>
                    <td className="p-5 text-center">
                      <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border inline-block w-36 text-center ${item.color}`}>{item.stage}</span>
                    </td>
                    <td className="p-5 pr-8 text-right text-gray-300 group-hover:text-violet-600 transition-colors"><ChevronRight size={20} className="inline" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            /* 2️⃣ 협력사별 미지급 잔액(AP) 원장 뷰 */
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10 bg-white shadow-sm">
                <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                  <th className="p-5 pl-10">{t.th_p1}</th>
                  <th className="p-5 text-right">{t.th_p2}</th>
                  <th className="p-5 text-right">{t.th_p3}</th>
                  <th className="p-5 text-right text-violet-600">{t.th_p4}</th>
                  <th className="p-5 text-center">{t.th_p5}</th>
                  <th className="p-5 text-center">{t.th_p6}</th>
                  <th className="p-5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm font-medium text-gray-700">
                {payableList.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="p-5 pl-10">
                      <div className="font-mono font-black text-slate-400 text-xs">{item.id}</div>
                      <div className="text-slate-900 font-black flex items-center gap-1.5 mt-0.5"><Building2 size={13} className="text-slate-400"/> {item.name}</div>
                    </td>
                    <td className="p-5 text-right font-mono text-slate-600 text-xs">{item.totalBuy}</td>
                    <td className="p-5 text-right font-mono text-emerald-600 text-xs">{item.paid}</td>
                    <td className="p-5 text-right bg-violet-50/20">
                      <span className="font-mono font-black text-violet-600 text-base">{item.balance}</span>
                    </td>
                    <td className="p-5 text-center font-mono font-bold text-slate-700 text-xs">
                      {item.nextDue}
                    </td>
                    <td className="p-5 text-center">
                      <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-tight border inline-block w-32 text-center ${item.color}`}>{item.risk}</span>
                    </td>
                    <td className="p-5 pr-8 text-right text-gray-300 group-hover:text-violet-600 transition-colors"><ChevronRight size={20} className="inline" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}