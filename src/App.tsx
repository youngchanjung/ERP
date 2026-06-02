import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom'; 
import { 
  LayoutDashboard, Users, UserCheck, ShoppingCart, Building2, Factory, 
  Wrench, Layers, ShieldCheck, GitBranch, Barcode, Scale, Truck, 
  FileBarChart, Monitor, Settings, ChevronDown, AlertOctagon,
  FileCheck, Container, Zap, Calendar, Bell, Key, FileText, TrendingUp, 
  ClipboardList, Calculator, ScanLine, Boxes, Activity, 
  Package, Star, Coins, Briefcase, BrainCircuit, Database, PlusCircle, Search, FilePlus2,
  Sparkles, Bot, Send, X, Clock, Wallet, Award, FileSpreadsheet, Contact, PieChart, 
  Book, BookOpen, List, Archive, Percent, Landmark, FileBadge, BookMarked, Microscope, Smartphone,
  FileSignature, Plane, Receipt, FlaskConical, ClipboardCheck
} from 'lucide-react';

// 공통 / 대시보드
import Dashboard from './Dashboard';

// 영업 / CRM
import CustomerRegistration from './CustomerRegistration'; 
import SalesOrderRegistration from './SalesOrderRegistration';
import QuotationManager from './QuotationManager'; 
import ProjectPlmManager from './ProjectPlmManager';
import SalesOrder from './SalesOrder';      
import SalesShipping from './SalesShipping';  
import SalesCredit from './SalesCredit';    
import WorkOrder from './WorkOrder';         

// 인사 / 경영
import HRManagement from './HRManagement';
import HrStatus from './HrStatus'; 
import Attendance from './Attendance'; 
import Worksheet from './Worksheet'; 
import Payroll from './Payroll';
import Performance from './Performance';
import Approval from './Approval'; 
import NotificationHub from './NotificationHub';

// 전자결재 모듈
import WorkDraftManager from './WorkDraftManager';
import OvertimeRequestManager from './OvertimeRequestManager';
import OfficialDispatchManager from './OfficialDispatchManager';
import TripExpenseManager from './TripExpenseManager';
import ExpenseResolutionManager from './ExpenseResolutionManager';

// 구매 / SCM
import Procurement from './Procurement';
import SmartOrderManager from './SmartOrderManager'; 
import OcrInboundManager from './OcrInboundManager'; 
import RawMaterialWms from './RawMaterialWms';
import NewVendorRegistration from './NewVendorRegistration';
import Logistics from './Logistics';
import LoadingDock from './LoadingDock';
import PriceManagement from './PriceManagement';
import PrManagement from './PrManagement';

// 생산 / 기술
import FactoryManager from './FactoryManager';
import AndonBoard from './AndonBoard';
import WipManager from './WipManager';         
import FgInventoryManager from './FgInventoryManager';
import LotTraceability from './LotTraceability';
import EfficiencyReport from './EfficiencyReport';
import EnergyManagement from './EnergyManagement';
import ProjectScheduler from './ProjectScheduler';
import DrawingVaultManager from './DrawingVaultManager';
import MobileWms from './MobileWms'; 

// 품질 / 자산 
import QaCenter from './QaCenter';                               
import QcAssurance from './QcAssurance';                         
import SupplierEvaluation from './SupplierEvaluation';           
import QualityRegulations from './QualityRegulations';           
import EquipmentMaintenance from './EquipmentMaintenance';
import SparePartsManager from './SparePartsManager';
import CalibrationManager from './CalibrationManager';
import LabelUtility from './LabelUtility';

// 재무 / 결산
import AccountingManager from './AccountingManager';
import GeneralLedger from './GeneralLedger';                
import AccountLedger from './AccountLedger';                
import FixedAssetRegister from './FixedAssetRegister';      
import FundManagement from './FundManagement';              
import VatManagement from './VatManagement';                
import CorporateTaxManagement from './CorporateTaxManagement'; 
import FinancialStatements from './FinancialStatements';    
import IntegratedInventory from './IntegratedInventory'; 

// 💡 연구개발 및 물품검수 (신규 연결)
import GoodsInspectionManager from './GoodsInspectionManager';
import RndFundDraftManager from './RndFundDraftManager';
import RndTripRequestManager from './RndTripRequestManager';
import RndTripExpenseManager from './RndTripExpenseManager';
import RndOvertimeManager from './RndOvertimeManager';
import RndMeetingPreManager from './RndMeetingPreManager';
import RndMeetingExpenseManager from './RndMeetingExpenseManager';
import GovRndManager from './GovRndManager'; 

// 법규 / 표준 / 시스템 관리
import LawVnBuild from './LawVnBuild';
import LawVnTcvn from './LawVnTcvn';
import LawVnQcvn from './LawVnQcvn';
import CodeRegistration from './CodeRegistration'; 
import NewQuotationWizard from './NewQuotationWizard';
import SystemSettings from './SystemSettings';
import UserManagement from './UserManagement';

type LangType = 'KO' | 'VN' | 'EN';
type AiModel = 'GEMINI' | 'GPT-4';

function NavDropdownItem({ to, icon, label }: any) {
  return (
    <Link to={to} className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-950 rounded-xl transition-all group whitespace-nowrap">
      <div className="p-1.5 bg-slate-100 rounded-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors text-slate-500">{icon}</div>
      <span>{label}</span>
    </Link>
  );
}

function NavCategory({ title, icon, color, active, children }: any) {
  return (
    <div className="relative group shrink-0 z-50">
      <button className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl transition-all duration-200 ${
        active ? 'bg-indigo-50 border border-indigo-200/60 text-indigo-700 shadow-sm font-black' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
      }`}>
        <div className={active ? "text-indigo-600" : color}>{icon}</div>
        <span className="text-[13px] font-bold tracking-tight">{title}</span>
        <ChevronDown size={13} className={`transition-transform duration-200 group-hover:rotate-180 ${active ? "text-indigo-400" : "text-slate-400"}`} />
      </button>
      
      <div className="absolute left-0 top-[100%] pt-1 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-[100]">
        <div className="bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-2xl p-2 min-w-[260px] max-h-[70vh] flex flex-col gap-0.5 overflow-y-auto custom-scrollbar">
          <div className={`px-4 py-2 mb-1 border-b border-slate-100 text-[10px] font-black tracking-wider sticky top-0 bg-white/95 z-10 ${color}`}>{title} MODULE MENU</div>
          {children}
        </div>
      </div>
    </div>
  );
}

function LangBtn({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return <button onClick={onClick} className={`px-2.5 py-1.5 rounded-lg text-[11px] font-black transition-all ${active ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-400 hover:text-slate-800'}`}>{label}</button>;
}

const ReadyScreen = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200 p-10 animate-in fade-in zoom-in-95 duration-500">
    <div className="p-4 bg-white rounded-full shadow-sm mb-4"><Settings size={48} className="text-slate-300 animate-[spin_4s_linear_infinite]" /></div>
    <h2 className="text-2xl font-black text-slate-700 mb-2">[{title}]</h2>
    <p className="text-sm font-bold text-slate-500">해당 기능은 현재 개발 준비 중입니다.</p>
  </div>
);

function MainApp() {
  const [currentLang, setCurrentLang] = useState<LangType>('KO');
  const [activeTab, setActiveTab] = useState<string>('');
  const location = useLocation(); 

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [aiModel, setAiModel] = useState<AiModel>('GEMINI');
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([{ role: 'ai', text: 'IUES 전사 지능형 AI 가동 중입니다. 실시간 분석 쿼리를 인풋해 주십시오.' }]);

  useEffect(() => {
    const path = location.pathname;
    if (['/customer-registration', '/new-quote-wizard', '/quote', '/sales-order-registration', '/sales-order', '/work-order', '/validation-specs', '/sales-shipping', '/sales-credit'].includes(path)) setActiveTab('sales');
    else if (['/hr-management', '/hr-status', '/attendance', '/worksheet', '/payroll', '/performance', '/notification'].includes(path)) setActiveTab('hr');
    else if (['/approval', '/e-approval/work-draft', '/e-approval/overtime', '/e-approval/dispatch', '/e-approval/trip', '/e-approval/expense'].includes(path)) setActiveTab('e-approval');
    else if (['/new-vendor', '/price-management', '/pr-management', '/smart-po', '/ocr-inbound', '/raw-material-wms', '/logistics', '/loading-dock'].includes(path)) setActiveTab('scm');
    else if (['/factory', '/andon', '/lot', '/wip-manager', '/fg-inventory', '/efficiency', '/energy', '/scheduler', '/drawing-vault', '/mobile-wms'].includes(path)) setActiveTab('mfg');
    else if (['/qa', '/qc-assurance', '/supplier-evaluation', '/quality-regulations', '/tpm', '/spare-parts', '/calibration', '/label'].includes(path)) setActiveTab('quality');
    else if (['/rnd/inspection', '/rnd/fund-draft', '/rnd/trip-request', '/rnd/trip-expense', '/rnd/overtime', '/rnd/meeting-pre', '/rnd/meeting-expense', '/gov-rnd'].includes(path)) setActiveTab('rnd');
    else if (['/', '/accounting', '/general-ledger', '/account-ledger', '/fixed-assets', '/fund-management', '/vat-management', '/corporate-tax', '/financial-statements', '/integrated-inventory'].includes(path)) setActiveTab('finance');
    else if (['/law-vn-build', '/law-vn-tcvn', '/law-vn-qcvn'].includes(path)) setActiveTab('law');
    else if (['/code-registration', '/users', '/settings'].includes(path)) setActiveTab('admin');
  }, [location]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const newMsg = { role: 'user', text: inputText };
    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setTimeout(() => setMessages(prev => [...prev, { role: 'ai', text: `[${aiModel} 지식엔진 연산] 요청하신 "${newMsg.text}"에 부합하는 ERP 데이터 분석 인덱싱을 완료하였습니다.` }]), 1000);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#f4f6f9] font-sans text-slate-900 relative">
      <header className="bg-white border-b border-slate-200 text-slate-800 shrink-0 z-50 relative shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-md shadow-indigo-600/10 group-hover:scale-105 transition-transform text-white"><Monitor size={18} /></div>
            <h1 className="text-lg font-black tracking-tight italic uppercase text-slate-900">IUES <span className="text-indigo-600">ERP</span></h1>
          </Link>
          <div className="flex items-center gap-5">
            <div className="flex items-center bg-slate-100 rounded-xl border border-slate-200/80 p-0.5 shadow-inner">
              <button onClick={() => { setAiModel('GEMINI'); setIsChatOpen(true); }} className={`flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wide transition-all ${aiModel === 'GEMINI' && isChatOpen ? 'bg-white text-blue-600 shadow-sm border border-slate-200/30' : 'text-slate-500 hover:text-slate-800'}`}><Sparkles size={13} /> GEMINI</button>
              <button onClick={() => { setAiModel('GPT-4'); setIsChatOpen(true); }} className={`flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wide transition-all ${aiModel === 'GPT-4' && isChatOpen ? 'bg-white text-emerald-600 shadow-sm border border-slate-200/30' : 'text-slate-500 hover:text-slate-800'}`}><Bot size={13} /> GPT-4</button>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200/60">
              <LangBtn active={currentLang === 'KO'} onClick={() => setCurrentLang('KO')} label="KR" />
              <LangBtn active={currentLang === 'VN'} onClick={() => setCurrentLang('VN')} label="VN" />
              <LangBtn active={currentLang === 'EN'} onClick={() => setCurrentLang('EN')} label="EN" />
            </div>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="w-8.5 h-8.5 bg-indigo-50 rounded-full border border-indigo-100 flex items-center justify-center font-black text-xs text-indigo-600 shadow-inner">JD</div>
              <div className="hidden sm:block text-left">
                <p className="text-[11.5px] font-black text-slate-800 leading-none">John Doe</p>
                <p className="text-[9px] font-black text-slate-400 mt-1 uppercase tracking-wider">Admin</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 bg-white/90 backdrop-blur min-h-[56px] flex items-center relative z-40">
          <div className="max-w-[1800px] mx-auto px-6 w-full flex flex-wrap items-center gap-1 py-1">
            
            <NavCategory title="영업 / CRM" icon={<Users size={16}/>} color="text-sky-500" active={activeTab === 'sales'}>
              <NavDropdownItem to="/customer-registration" icon={<PlusCircle size={15}/>} label="거래처 등록" />
              <NavDropdownItem to="/new-quote-wizard" icon={<Calculator size={15}/>} label="신규 견적서 발행" />
              <NavDropdownItem to="/quote" icon={<Calculator size={15}/>} label="공식 견적서 관리" />
              <NavDropdownItem to="/sales-order-registration" icon={<FilePlus2 size={15}/>} label="신규 수주 계약 등록" />
              <NavDropdownItem to="/sales-order" icon={<FileText size={15}/>} label="수주 계약 원장" />
              <NavDropdownItem to="/work-order" icon={<ClipboardList size={15}/>} label="영업 작업 지시서" />
              <NavDropdownItem to="/sales-shipping" icon={<Container size={15}/>} label="제품 출하 지시 관제" />
              <NavDropdownItem to="/sales-credit" icon={<TrendingUp size={15}/>} label="여신 및 미수금" />
            </NavCategory>

            <NavCategory title="경영 관리" icon={<UserCheck size={16}/>} color="text-purple-500" active={activeTab === 'hr'}>
              <NavDropdownItem to="/hr-management" icon={<UserCheck size={15}/>} label="인사 관리" />
              <NavDropdownItem to="/hr-status" icon={<Contact size={15}/>} label="인사 현황" />
              <NavDropdownItem to="/attendance" icon={<Clock size={15}/>} label="근태 관리" />
              <NavDropdownItem to="/worksheet" icon={<FileSpreadsheet size={15}/>} label="워크 시트" />
              <NavDropdownItem to="/payroll" icon={<Wallet size={15}/>} label="급여 관리" />
              <NavDropdownItem to="/performance" icon={<Award size={15}/>} label="성과 관리" />
              <NavDropdownItem to="/notification" icon={<Bell size={15}/>} label="알림 관제 허브" />
            </NavCategory>

            <NavCategory title="전자결재" icon={<FileSignature size={16}/>} color="text-pink-500" active={activeTab === 'e-approval'}>
              <NavDropdownItem to="/approval" icon={<FileCheck size={15}/>} label="전자결재 종합" />
              <div className="my-1 border-t border-slate-100"></div>
              <NavDropdownItem to="/e-approval/work-draft" icon={<FileText size={15}/>} label="업무기안" />
              <NavDropdownItem to="/e-approval/overtime" icon={<Clock size={15}/>} label="연장근무신청서" />
              <NavDropdownItem to="/e-approval/dispatch" icon={<Send size={15}/>} label="공문 발신" />
              <NavDropdownItem to="/e-approval/trip" icon={<Plane size={15}/>} label="출장보고 및 정산서" />
              <NavDropdownItem to="/e-approval/expense" icon={<Receipt size={15}/>} label="지출결의서" />
            </NavCategory>

            <NavCategory title="구매 / SCM" icon={<ShoppingCart size={16}/>} color="text-amber-500" active={activeTab === 'scm'}>
              <NavDropdownItem to="/new-vendor" icon={<PlusCircle size={15}/>} label="신규 거래처 등록" />
              <NavDropdownItem to="/price-management" icon={<FileSpreadsheet size={15}/>} label="단가 및 견적 관리" />
              <NavDropdownItem to="/pr-management" icon={<ClipboardList size={15}/>} label="구매 요청(PR) 관리" />
              <NavDropdownItem to="/smart-po" icon={<ShoppingCart size={15}/>} label="스마트 발주 (PO)" />
              <NavDropdownItem to="/ocr-inbound" icon={<ScanLine size={15}/>} label="OCR 입고 처리" />
              <NavDropdownItem to="/raw-material-wms" icon={<Boxes size={15}/>} label="원자재 WMS" />
              <NavDropdownItem to="/logistics" icon={<Truck size={15}/>} label="물류 및 정산 시스템" />
              <NavDropdownItem to="/loading-dock" icon={<Container size={15}/>} label="상/하차 도크 관제" />
            </NavCategory>

            <NavCategory title="생산 / 기술" icon={<Factory size={16}/>} color="text-emerald-500" active={activeTab === 'mfg'}>
              <NavDropdownItem to="/factory" icon={<Factory size={15}/>} label="생산 관제 센터" />
              <NavDropdownItem to="/andon" icon={<AlertOctagon size={15}/>} label="안돈 상황판 (Andon)" />
              <NavDropdownItem to="/lot" icon={<GitBranch size={15}/>} label="LOT 추적 시스템" />
              <NavDropdownItem to="/wip-manager" icon={<Activity size={15}/>} label="생산 재공품(WIP)" />
              <NavDropdownItem to="/fg-inventory" icon={<Package size={15}/>} label="완제품 재고(FG)" />
              <NavDropdownItem to="/efficiency" icon={<FileBarChart size={15}/>} label="OEE 효율 리포트" />
              <NavDropdownItem to="/energy" icon={<Zap size={15}/>} label="에너지 관리(EMS)" />
              <NavDropdownItem to="/scheduler" icon={<Calendar size={15}/>} label="생산 프로젝트 일정" />
              <NavDropdownItem to="/drawing-vault" icon={<Database size={15}/>} label="도면/문서 보관소" />
              <div className="my-1 border-t border-slate-100"></div>
              <NavDropdownItem to="/mobile-wms" icon={<Smartphone size={15}/>} label="모바일 WMS (PDA/태블릿)" />
            </NavCategory>

            <NavCategory title="품질 / 자산" icon={<ShieldCheck size={16}/>} color="text-rose-500" active={activeTab === 'quality'}>
              <NavDropdownItem to="/qa" icon={<ShieldCheck size={15}/>} label="품질 검사 및 NCR (부적합보고)" />
              <NavDropdownItem to="/qc-assurance" icon={<FileBadge size={15}/>} label="QC 품질 보증서" />
              <NavDropdownItem to="/supplier-evaluation" icon={<Star size={15}/>} label="협력사 평가 및 작업지침서" />
              <NavDropdownItem to="/quality-regulations" icon={<BookMarked size={15}/>} label="품질 규정 (문서관리)" />
              <NavDropdownItem to="/tpm" icon={<Wrench size={15}/>} label="설비 보전 (TPM)" />
              <NavDropdownItem to="/spare-parts" icon={<Layers size={15}/>} label="예비부품 관리" />
              <NavDropdownItem to="/calibration" icon={<Scale size={15}/>} label="계측기 교정 관리" />
              <NavDropdownItem to="/label" icon={<Barcode size={15}/>} label="라벨 발행 유틸리티" />
            </NavCategory>

            <NavCategory title="재무 / 결산" icon={<Coins size={16}/>} color="text-violet-500" active={activeTab === 'finance'}>
              <NavDropdownItem to="/" icon={<LayoutDashboard size={15}/>} label="전사 통합 관제" />
              <NavDropdownItem to="/accounting" icon={<Calculator size={15}/>} label="회계 전표 관리" />
              <NavDropdownItem to="/general-ledger" icon={<BookOpen size={15}/>} label="총계정원장" />
              <NavDropdownItem to="/account-ledger" icon={<List size={15}/>} label="계정별 원장" />
              <NavDropdownItem to="/fixed-assets" icon={<Archive size={15}/>} label="고정자산관리대장" />
              <NavDropdownItem to="/fund-management" icon={<Wallet size={15}/>} label="자금 관리" />
              <NavDropdownItem to="/vat-management" icon={<Percent size={15}/>} label="부가세 관리" />
              <NavDropdownItem to="/corporate-tax" icon={<Landmark size={15}/>} label="법인세 관리" />
              <NavDropdownItem to="/financial-statements" icon={<PieChart size={15}/>} label="재무제표" />
              <NavDropdownItem to="/integrated-inventory" icon={<Boxes size={15}/>} label="통합재고" />
            </NavCategory>

            <NavCategory title="연구개발" icon={<FlaskConical size={16}/>} color="text-cyan-500" active={activeTab === 'rnd'}>
              <NavDropdownItem to="/rnd/inspection" icon={<ClipboardCheck size={15}/>} label="물품검수조서" />
              <NavDropdownItem to="/rnd/fund-draft" icon={<FileText size={15}/>} label="연구비 기안" />
              <NavDropdownItem to="/rnd/trip-request" icon={<Plane size={15}/>} label="연구활동비(출장신청서)" />
              <NavDropdownItem to="/rnd/trip-expense" icon={<Receipt size={15}/>} label="연구활동비(출장비)" />
              <NavDropdownItem to="/rnd/overtime" icon={<Clock size={15}/>} label="연구인력지원비(야근 및 특근)" />
              <NavDropdownItem to="/rnd/meeting-pre" icon={<Users size={15}/>} label="연구활동비(회의비 사전결재)" />
              <NavDropdownItem to="/rnd/meeting-expense" icon={<Receipt size={15}/>} label="연구활동비(회의비)" />
              <div className="my-1 border-t border-slate-100"></div>
              <NavDropdownItem to="/gov-rnd" icon={<Microscope size={15}/>} label="정부 R&D 예산/정산 (IRIS/RCMS)" />
            </NavCategory>

            <NavCategory title="법규 / 표준" icon={<Scale size={16}/>} color="text-teal-500" active={activeTab === 'law'}>
              <NavDropdownItem to="/law-vn-build" icon={<Building2 size={15}/>} label="베트남 건축법" />
              <NavDropdownItem to="/law-vn-tcvn" icon={<Book size={15}/>} label="베트남 TCVN (표준)" />
              <NavDropdownItem to="/law-vn-qcvn" icon={<Book size={15}/>} label="베트남 QCVN (규범)" />
            </NavCategory>

            <NavCategory title="시스템 / 관리" icon={<Settings size={16}/>} color="text-slate-600" active={activeTab === 'admin'}>
              <NavDropdownItem to="/code-registration" icon={<Barcode size={15}/>} label="공통 코드 관리" />
              <NavDropdownItem to="/users" icon={<Key size={15}/>} label="사용자 권한 관리" />
              <NavDropdownItem to="/settings" icon={<Settings size={15}/>} label="종합 환경 설정" />
            </NavCategory>
            
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1800px] mx-auto p-4 lg:p-6 flex flex-col overflow-hidden relative z-10">
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-200/80 p-6 flex-1 flex flex-col overflow-y-auto custom-scrollbar">
          <Routes>
            <Route path="/" element={<Dashboard currentLang={currentLang} />} />
            
            <Route path="/customer-registration" element={<CustomerRegistration currentLang={currentLang} />} />
            <Route path="/new-quote-wizard" element={<NewQuotationWizard currentLang={currentLang} />} /> 
            <Route path="/quote" element={<QuotationManager currentLang={currentLang} />} /> 
            <Route path="/sales-order-registration" element={<SalesOrderRegistration currentLang={currentLang} />} />
            <Route path="/sales-order" element={<SalesOrder currentLang={currentLang} />} />
            <Route path="/work-order" element={<WorkOrder currentLang={currentLang} />} /> 
            <Route path="/sales-shipping" element={<SalesShipping currentLang={currentLang} />} />
            <Route path="/sales-credit" element={<SalesCredit currentLang={currentLang} />} />
            <Route path="/plm" element={<ProjectPlmManager currentLang={currentLang} />} />
            
            <Route path="/new-vendor" element={<NewVendorRegistration currentLang={currentLang} />} />
            <Route path="/price-management" element={<PriceManagement currentLang={currentLang} />} /> 
            <Route path="/pr-management" element={<PrManagement currentLang={currentLang} />} /> 
            <Route path="/smart-po" element={<SmartOrderManager currentLang={currentLang} />} />
            <Route path="/ocr-inbound" element={<OcrInboundManager currentLang={currentLang} />} />
            <Route path="/raw-material-wms" element={<RawMaterialWms currentLang={currentLang} />} />
            <Route path="/logistics" element={<Logistics currentLang={currentLang} />} />
            <Route path="/loading-dock" element={<LoadingDock currentLang={currentLang} />} />
            
            <Route path="/mobile-wms" element={<MobileWms />} /> 
            <Route path="/factory" element={<FactoryManager currentLang={currentLang} />} />
            <Route path="/andon" element={<AndonBoard currentLang={currentLang} />} />
            <Route path="/lot" element={<LotTraceability currentLang={currentLang} />} />
            <Route path="/wip-manager" element={<WipManager currentLang={currentLang} />} />
            <Route path="/fg-inventory" element={<FgInventoryManager currentLang={currentLang} />} />
            <Route path="/efficiency" element={<EfficiencyReport currentLang={currentLang} />} />
            <Route path="/energy" element={<EnergyManagement currentLang={currentLang} />} />
            <Route path="/scheduler" element={<ProjectScheduler currentLang={currentLang} />} />
            <Route path="/drawing-vault" element={<DrawingVaultManager currentLang={currentLang} />} />
            
            <Route path="/qa" element={<QaCenter currentLang={currentLang} />} />
            <Route path="/qc-assurance" element={<QcAssurance currentLang={currentLang} />} />
            <Route path="/supplier-evaluation" element={<SupplierEvaluation currentLang={currentLang} />} />
            <Route path="/quality-regulations" element={<QualityRegulations />} />
            <Route path="/tpm" element={<EquipmentMaintenance currentLang={currentLang} />} />
            <Route path="/spare-parts" element={<SparePartsManager currentLang={currentLang} />} />
            <Route path="/calibration" element={<CalibrationManager currentLang={currentLang} />} />
            <Route path="/label" element={<LabelUtility currentLang={currentLang} />} />
            
            <Route path="/hr-management/*" element={<HRManagement currentLang={currentLang} />} />
            <Route path="/hr-status" element={<HrStatus currentLang={currentLang} />} /> 
            <Route path="/attendance" element={<Attendance currentLang={currentLang} />} /> 
            <Route path="/worksheet" element={<Worksheet currentLang={currentLang} />} /> 
            <Route path="/payroll" element={<Payroll currentLang={currentLang} />} />
            <Route path="/performance" element={<Performance currentLang={currentLang} />} /> 
            <Route path="/notification" element={<NotificationHub currentLang={currentLang} />} />
            
            {/* 전자결재 종합 및 하위 메뉴 라우트 */}
            <Route path="/approval" element={<Approval currentLang={currentLang} />} />
            <Route path="/e-approval/work-draft" element={<WorkDraftManager currentLang={currentLang} />} />
            <Route path="/e-approval/overtime" element={<OvertimeRequestManager currentLang={currentLang} />} />
            <Route path="/e-approval/dispatch" element={<OfficialDispatchManager currentLang={currentLang} />} />
            <Route path="/e-approval/trip" element={<TripExpenseManager currentLang={currentLang} />} />
            <Route path="/e-approval/expense" element={<ExpenseResolutionManager currentLang={currentLang} />} />

            {/* 재무 / 결산 라우트 */}
            <Route path="/accounting" element={<AccountingManager currentLang={currentLang} />} />
            <Route path="/general-ledger" element={<GeneralLedger currentLang={currentLang} />} />
            <Route path="/account-ledger" element={<AccountLedger currentLang={currentLang} />} />
            <Route path="/fixed-assets" element={<FixedAssetRegister currentLang={currentLang} />} />
            <Route path="/fund-management" element={<FundManagement currentLang={currentLang} />} />
            <Route path="/vat-management" element={<VatManagement currentLang={currentLang} />} />
            <Route path="/corporate-tax" element={<CorporateTaxManagement currentLang={currentLang} />} />
            <Route path="/financial-statements" element={<FinancialStatements currentLang={currentLang} />} />
            <Route path="/integrated-inventory" element={<IntegratedInventory currentLang={currentLang} />} />
            
            {/* 법규 라우트 */}
            <Route path="/law-vn-build" element={<LawVnBuild currentLang={currentLang} />} />
            <Route path="/law-vn-tcvn" element={<LawVnTcvn currentLang={currentLang} />} />
            <Route path="/law-vn-qcvn" element={<LawVnQcvn currentLang={currentLang} />} />

            {/* 💡 연구개발 라우트 (신규 컴포넌트 실제 연결 완료) */}
            <Route path="/rnd/inspection" element={<GoodsInspectionManager currentLang={currentLang} />} />
            <Route path="/rnd/fund-draft" element={<RndFundDraftManager currentLang={currentLang} />} />
            <Route path="/rnd/trip-request" element={<RndTripRequestManager currentLang={currentLang} />} />
            <Route path="/rnd/trip-expense" element={<RndTripExpenseManager currentLang={currentLang} />} />
            <Route path="/rnd/overtime" element={<RndOvertimeManager currentLang={currentLang} />} />
            <Route path="/rnd/meeting-pre" element={<RndMeetingPreManager currentLang={currentLang} />} />
            <Route path="/rnd/meeting-expense" element={<RndMeetingExpenseManager currentLang={currentLang} />} />
            <Route path="/gov-rnd" element={<GovRndManager />} />

            {/* 시스템 라우트 */}
            <Route path="/code-registration" element={<CodeRegistration currentLang={currentLang} />} />
            <Route path="/settings" element={<SystemSettings currentLang={currentLang} />} />
            <Route path="/users" element={<UserManagement currentLang={currentLang} />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>

      {/* AI 챗봇 영역 */}
      {isChatOpen && (
        <>
          <div className="fixed inset-0 bg-slate-900/10 backdrop-blur-[2px] z-40 transition-opacity" onClick={() => setIsChatOpen(false)}></div>
          <aside className="fixed right-0 top-16 bottom-0 w-[420px] flex flex-col bg-white border-l border-slate-200 overflow-hidden z-50 animate-in slide-in-from-right-full duration-200 shadow-2xl">
            <div className={`p-5 flex items-center justify-between border-b ${aiModel === 'GEMINI' ? 'bg-blue-50/60 border-blue-100' : 'bg-emerald-50/60 border-emerald-100'}`}>
              <div className="flex items-center gap-2">
                {aiModel === 'GEMINI' ? <Sparkles className="text-blue-600" size={18}/> : <Bot className="text-emerald-600" size={18}/>}
                <span className={`font-black uppercase tracking-wider text-sm ${aiModel === 'GEMINI' ? 'text-blue-700' : 'text-emerald-700'}`}>
                  {aiModel} Intelligent Control
                </span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-full p-1.5 shadow-sm"><X size={15}/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar bg-slate-50/30">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'ai' && <div className={`w-7 h-7 rounded-full flex items-center justify-center mr-2.5 shrink-0 mt-0.5 shadow-sm ${aiModel === 'GEMINI' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'}`}>{aiModel === 'GEMINI' ? <Sparkles size={13}/> : <Bot size={13}/>}</div>}
                  <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs font-bold shadow-sm leading-relaxed ${msg.role === 'user' ? 'bg-slate-800 text-white rounded-tr-sm' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm'}`}>{msg.text}</div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-white border-t border-slate-200 shrink-0">
              <form onSubmit={handleSendMessage} className="relative">
                <input type="text" value={inputText} onChange={e => setInputText(e.target.value)} placeholder="ERP 마스터 데이터 질의..." className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-4 pr-12 text-xs font-bold focus:outline-none focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-all" />
                <button type="submit" disabled={!inputText.trim()} className={`absolute right-1.5 top-1.5 p-2 rounded-lg transition-colors ${inputText.trim() ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}><Send size={14}/></button>
              </form>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <MainApp />
    </BrowserRouter>
  );
}