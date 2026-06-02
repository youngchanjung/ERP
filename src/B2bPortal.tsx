import { useState } from 'react';
import { 
  ShoppingBag, Search, Filter, ChevronRight, Plus, Minus, 
  Trash2, CreditCard, ClipboardList, CheckCircle2, 
  Package, Truck, Globe, Clock, BarChart3
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

export default function B2bPortal({ currentLang }: { currentLang: LangType }) {
  // 💡 1. B2B 주문 포털 전용 다국어 사전 정의 (사이드바와 메뉴명 동일화)
  const dict = {
    KO: {
      menu_title: "B2B 주문 포털",
      menu_desc: "대외 파트너사 전용 제품 발주 시스템입니다. 실시간 재고 확인 및 주문 기안을 진행합니다.",
      lbl_sync: "글로벌 재고 실시간 연동",
      btn_order: "최종 주문 확정",
      
      // KPI 카드
      kpi_active_orders: "진행 중인 주문 건수",
      kpi_shipped: "금월 출하 완료",
      kpi_credit: "여신 잔액 (Credit)",
      kpi_pending_pay: "미결제/정산 대기",
      kpi_unit_cases: "건",
      
      // 섹션 타이틀
      sec_catalog: "제품 카탈로그 및 발주",
      sec_cart: "현재 발주 장바구니",
      
      // 제품 목록
      prod_1: "압출 알루미늄 프로파일 A-Type",
      prod_2: "EV 배터리 하우징 프레임 (VN향)",
      prod_3: "엔드플레이트 정밀 가공 부품",
      
      th_item: "품목 정보",
      th_price: "단가",
      th_qty: "수량",
      th_total: "소계"
    },
    VN: {
      menu_title: "Cổng Đặt Hàng B2B",
      menu_desc: "Hệ thống đặt hàng dành riêng cho đối tác bên ngoài. Kiểm tra tồn kho thời gian thực và khởi tạo đơn hàng.",
      lbl_sync: "Đồng bộ tồn kho toàn cầu",
      btn_order: "Xác nhận đặt hàng cuối cùng",
      
      kpi_active_orders: "Số đơn hàng đang xử lý",
      kpi_shipped: "Đã xuất hàng tháng này",
      kpi_credit: "Hạn mức tín dụng (Credit)",
      kpi_pending_pay: "Đang chờ thanh toán",
      kpi_unit_cases: "Vụ",
      
      sec_catalog: "Danh mục sản phẩm & Đặt hàng",
      sec_cart: "Giỏ hàng hiện tại",
      
      prod_1: "Thanh nhôm định hình loại A",
      prod_2: "Khung hộc pin xe điện EV (VN)",
      prod_3: "Phụ kiện gia công chính xác End-plate",

      th_item: "Thông tin mặt hàng",
      th_price: "Đơn giá",
      th_qty: "Số lượng",
      th_total: "Thành tiền"
    },
    EN: {
      menu_title: "B2B Ordering Portal",
      menu_desc: "Dedicated ordering system for external partners. Real-time stock check and order placement.",
      lbl_sync: "Live Global Inventory Sync",
      btn_order: "Confirm Final Order",
      
      kpi_active_orders: "Active Order Cases",
      kpi_shipped: "Shipped This Month",
      kpi_credit: "Credit Balance",
      kpi_pending_pay: "Pending Settlement",
      kpi_unit_cases: "Case",
      
      sec_catalog: "Product Catalog",
      sec_cart: "Current Cart",
      
      prod_1: "Alu. Extrusion Profile (A-Type)",
      prod_2: "EV Battery Housing Frame (VN)",
      prod_3: "Precision End-plate Parts",

      th_item: "Item Info",
      th_price: "Unit Price",
      th_qty: "Qty",
      th_total: "Subtotal"
    }
  };

  const t = dict[currentLang || 'KO'];
  const currency = currentLang === 'KO' ? '₩' : currentLang === 'VN' ? '₫' : '$';

  // 장바구니 시뮬레이션 상태
  const [cart, setCart] = useState([
    { id: 1, name: t.prod_1, price: currentLang === 'KO' ? "45,000" : "820,000", qty: 100 },
    { id: 2, name: t.prod_2, price: currentLang === 'KO' ? "125,000" : "2,275,000", qty: 50 }
  ]);

  return (
    /* 💡 핵심: 화면 크기에 꽉 차는 flex-col 레이아웃 설정 */
    <div className="w-full h-[calc(100vh-10rem)] flex flex-col space-y-6">
      
      {/* 🟢 상단 마스터 헤더 (사이드바 메뉴명과 100% 동기화) */}
      <div className="bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-900/40">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight uppercase">
              {t.menu_title}
            </h1>
            <p className="text-slate-400 text-sm font-medium mt-1">{t.menu_desc}</p>
          </div>
        </div>
        <div className="bg-emerald-500/10 text-emerald-400 text-[10px] font-black px-4 py-2 rounded-xl border border-emerald-500/20 uppercase tracking-widest flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
          {t.lbl_sync}
        </div>
      </div>

      {/* 📊 상단 KPI 요약 대시보드 (반응형) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_active_orders}</p>
          {/* 💡 수량 단위(건, Vụ, Case) 보정 패치 완료 */}
          <h3 className="text-2xl font-black text-indigo-600 mt-1">12 {t.kpi_unit_cases}</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_shipped}</p>
          <h3 className="text-2xl font-black text-emerald-600 mt-1">1,402 EA</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_credit}</p>
          <h3 className="text-2xl font-black text-slate-800 mt-1">{currency} 420M</h3>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-wider">{t.kpi_pending_pay}</p>
          <h3 className="text-2xl font-black text-rose-500 mt-1">2 {t.kpi_unit_cases}</h3>
        </div>
      </div>

      {/* 📋 메인 주문 인터페이스 (좌측 카탈로그 / 우측 장바구니) */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* 좌측: 제품 카탈로그 (화면 꽉 차게 확장) */}
        <div className="lg:w-2/3 bg-white rounded-[32px] shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30 shrink-0">
            <h3 className="font-black text-slate-800 flex items-center gap-2">
              <Package className="w-4 h-4 text-indigo-500" /> {t.sec_catalog}
            </h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400" />
                <input type="text" className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-xs font-bold w-48 focus:ring-1 focus:ring-indigo-500 outline-none" placeholder="Search products..." />
              </div>
              <button className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50"><Filter size={16} /></button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="p-4 rounded-3xl border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all group">
                   <div className="h-40 bg-slate-100 rounded-2xl mb-4 flex items-center justify-center text-slate-300">
                     <Package size={48} />
                   </div>
                   <div className="flex justify-between items-start">
                     <div>
                        <p className="text-[10px] font-black text-indigo-500 uppercase">Category: Profile</p>
                        <h4 className="text-sm font-black text-slate-800 mt-0.5">{t[`prod_${(item % 3) + 1}` as keyof typeof t]}</h4>
                     </div>
                     <button className="p-2 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                       <Plus size={16} />
                     </button>
                   </div>
                   <div className="mt-4 flex items-center justify-between">
                     <p className="text-sm font-mono font-black text-slate-900">{currency} {currentLang === 'KO' ? "45,000" : "820,000"}</p>
                     <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg">In Stock</span>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 우측: 장바구니 및 결제 (높이 꽉 차게 고정) */}
        <div className="lg:w-1/3 bg-white rounded-[32px] shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-gray-50 bg-slate-900 text-white shrink-0">
            <h3 className="font-black flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-indigo-400" /> {t.sec_cart}
            </h3>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex-1">
                  <h5 className="text-xs font-black text-slate-800">{item.name}</h5>
                  <p className="text-[11px] font-mono font-bold text-indigo-500 mt-1">{currency} {item.price} / EA</p>
                </div>
                <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-xl border border-gray-200">
                   <button className="text-slate-400 hover:text-indigo-600"><Minus size={14} /></button>
                   <span className="text-xs font-black w-6 text-center">{item.qty}</span>
                   <button className="text-slate-400 hover:text-indigo-600"><Plus size={14} /></button>
                </div>
                <button className="text-rose-400 hover:text-rose-600"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>

          <div className="p-8 bg-gray-50 border-t border-gray-100 shrink-0">
             <div className="flex justify-between items-center mb-6">
               <p className="text-sm font-bold text-slate-500">Total Order Amount</p>
               <h2 className="text-2xl font-mono font-black text-indigo-600">{currency} 10,750,000</h2>
             </div>
             <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-sm shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-2 transition-all">
               <CreditCard size={18} /> {t.btn_order}
             </button>
          </div>
        </div>

      </div>
    </div>
  );
}