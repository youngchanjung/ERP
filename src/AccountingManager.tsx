import { useState, useRef } from 'react';
import { 
  Calculator, FileText, Plus, Save, 
  CheckCircle, History, Search, Paperclip, Building2,
  AlertCircle, RefreshCw, Landmark, Bot, AlertTriangle,
  BookOpen, Trash2, Receipt, Upload, Edit3, XCircle, FileSignature, SaveAll
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '회계 전표 관리', desc: '국세청 연동 세금계산서, 회계 전표 관리 및 계정과목 마스터 시스템',
    tabManual: '회계 전표 입력', tabSalesTax: '매출 세금계산서 발행', tabAuto: '세무/카드 연동', 
    tabLedger: '전표 원장 조회', tabMaster: '계정과목 관리',
    aiAnalyze: 'AI 증빙 분석 중...', date: '기표 일자', type: '전표 유형', descInput: '적요 (Description)', 
    debit: '차변 (Debit)', credit: '대변 (Credit)', attach: '증빙 첨부 (AI 자동 완성)', save: '전표 저장 및 상신',
    msgDiff: '대차 차액이 발생했습니다. 차변과 대변 금액을 동일하게 맞춰주세요.',
    typeGen: '일반대체전표', typeTax: '매입매출전표',
    accAsset: '자산', accLiab: '부채', accEquity: '자본', accRev: '수익', accSga: '비용(판관)', accMfg: '비용(제조)',
    ledgerTitle: '회계 전표 원장 (조회 및 통제)',
  },
  EN: { 
    title: 'Accounting Slips Management', desc: 'NTS Tax Invoices, Journal Entries, and Account Master System', 
    tabManual: 'Slip Entry', tabSalesTax: 'Sales Tax Invoice', tabAuto: 'Tax/Card Sync', 
    tabLedger: 'General Ledger', tabMaster: 'Account Master',
    aiAnalyze: 'AI Analyzing...', date: 'Date', type: 'Slip Type', descInput: 'Description', 
    debit: 'Debit', credit: 'Credit', attach: 'Attach Proof (AI)', save: 'Save & Submit',
    msgDiff: 'Debit and Credit amounts do not match. Please balance them.',
    typeGen: 'General Slip', typeTax: 'Tax Slip',
    accAsset: 'Assets', accLiab: 'Liabilities', accEquity: 'Equity', accRev: 'Revenue', accSga: 'SG&A Expenses', accMfg: 'Mfg Expenses',
    ledgerTitle: 'General Ledger (Inquiry & Control)',
  },
  VN: { 
    title: 'Quản lý Phiếu kế toán', desc: 'Hóa đơn Thuế NTS, Phiếu kế toán và Hệ thống Tài khoản', 
    tabManual: 'Nhập phiếu', tabSalesTax: 'HĐ GTGT Bán ra', tabAuto: 'Đồng bộ Thuế/Thẻ', 
    tabLedger: 'Sổ cái chung', tabMaster: 'Tài khoản',
    aiAnalyze: 'AI đang phân tích...', date: 'Ngày', type: 'Loại phiếu', descInput: 'Diễn giải', 
    debit: 'Nợ', credit: 'Có', attach: 'Đính kèm chứng từ (AI)', save: 'Lưu & Trình duyệt',
    msgDiff: 'Số tiền Nợ và Có không khớp. Vui lòng cân bằng lại.',
    typeGen: 'Phiếu chung', typeTax: 'Phiếu thuế',
    accAsset: 'Tài sản', accLiab: 'Nợ phải trả', accEquity: 'Vốn CSH', accRev: 'Doanh thu', accSga: 'CP Bán hàng & QLDN', accMfg: 'CP Sản xuất',
    ledgerTitle: 'Sổ cái chung (Truy vấn & Kiểm soát)',
  }
};

type AccountType = '자산' | '부채' | '자본' | '수익' | '비용(판관)' | '비용(제조)';
interface AccountMaster { code: string; name: string; type: AccountType; }
interface SlipLine { id: string; code: string; name: string; amount: number; }
interface JournalEntry {
  id: string; date: string; type: string; description: string; totalAmount: number;
  drAccounts: SlipLine[]; crAccounts: SlipLine[];
  proofAttached: boolean; fileName?: string; 
  status: '작성중' | '승인대기' | '전표확정' | '수정결재중' | '삭제결재중';
  source: 'MANUAL' | 'HOMETAX' | 'CARD' | 'PAYROLL' | 'AI' | 'SALES_CRM';
  aiWarning?: string | null; 
}

interface Customer { bizNo: string; name: string; ceo: string; address: string; bizType: string; bizItem: string; }
interface CrmOrder { id: string; customerId: string; date: string; itemName: string; qty: number; unitPrice: number; supplyAmt: number; vat: number; totalAmt: number; status: '미발행' | '발행완료'; }

export default function AccountingManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [activeTab, setActiveTab] = useState<'SLIP_ENTRY' | 'SALES_TAX' | 'AUTO_SYNC' | 'LEDGER' | 'ACCOUNT_MASTER'>('SLIP_ENTRY');

  // 💡 [수정] 표준재무제표증명(K-GAAP) 기반 계정과목 마스터 데이터 완전 확장
  const [accounts, setAccounts] = useState<AccountMaster[]>([
    // 자산 (100~200번대)
    { code: '101', name: '현금', type: '자산' }, { code: '103', name: '보통예금', type: '자산' }, { code: '104', name: '단기예금', type: '자산' },
    { code: '108', name: '외상매출금', type: '자산' }, { code: '110', name: '받을어음', type: '자산' }, { code: '114', name: '단기대여금', type: '자산' },
    { code: '120', name: '미수금', type: '자산' }, { code: '131', name: '선급금', type: '자산' }, { code: '134', name: '가지급금', type: '자산' },
    { code: '135', name: '부가세대급금', type: '자산' }, { code: '136', name: '미수수익', type: '자산' }, { code: '137', name: '선급비용', type: '자산' },
    { code: '146', name: '상품', type: '자산' }, { code: '150', name: '제품', type: '자산' }, { code: '153', name: '원재료', type: '자산' },
    { code: '154', name: '반제품', type: '자산' }, { code: '155', name: '재공품', type: '자산' }, 
    { code: '201', name: '토지', type: '자산' }, { code: '202', name: '건물', type: '자산' }, { code: '204', name: '구축물', type: '자산' },
    { code: '206', name: '기계장치', type: '자산' }, { code: '208', name: '차량운반구', type: '자산' }, { code: '212', name: '비품', type: '자산' },
    { code: '230', name: '소프트웨어', type: '자산' }, { code: '241', name: '장기매출채권', type: '자산' },

    // 부채 (250~290번대)
    { code: '251', name: '외상매입금', type: '부채' }, { code: '252', name: '지급어음', type: '부채' }, { code: '253', name: '미지급금', type: '부채' },
    { code: '254', name: '예수금(원천세등)', type: '부채' }, { code: '255', name: '부가세예수금', type: '부채' }, { code: '257', name: '가수금', type: '부채' },
    { code: '258', name: '미지급법인세', type: '부채' }, { code: '259', name: '선수금', type: '부채' }, { code: '260', name: '단기차입금', type: '부채' },
    { code: '261', name: '미지급비용', type: '부채' }, { code: '264', name: '유동성장기차입금', type: '부채' }, { code: '293', name: '장기차입금', type: '부채' },
    { code: '295', name: '퇴직급여충당부채', type: '부채' },

    // 자본 (300번대)
    { code: '311', name: '자본금', type: '자본' }, { code: '321', name: '자본잉여금', type: '자본' }, { code: '351', name: '이익준비금', type: '자본' }, 
    { code: '377', name: '미처분이익잉여금', type: '자본' }, { code: '381', name: '기타포괄손익누계액', type: '자본' },

    // 수익 (400번대, 영업외수익 포함)
    { code: '401', name: '상품매출', type: '수익' }, { code: '404', name: '제품매출', type: '수익' }, { code: '411', name: '용역매출', type: '수익' }, 
    { code: '414', name: '기타매출(스크랩매출)', type: '수익' }, { code: '901', name: '이자수익', type: '수익' }, { code: '903', name: '임대료', type: '수익' },
    { code: '904', name: '외환차익', type: '수익' }, { code: '906', name: '기타잡이익', type: '수익' },

    // 비용-제조원가 (500번대)
    { code: '501', name: '원재료비', type: '비용(제조)' }, { code: '502', name: '부재료비', type: '비용(제조)' }, { code: '504', name: '급여(제조)', type: '비용(제조)' },
    { code: '506', name: '퇴직급여(제조)', type: '비용(제조)' }, { code: '508', name: '복리후생비(제조)', type: '비용(제조)' }, { code: '511', name: '여비교통비(제조)', type: '비용(제조)' },
    { code: '513', name: '기업업무추진비(제조)', type: '비용(제조)' }, { code: '514', name: '통신비(제조)', type: '비용(제조)' }, { code: '515', name: '전력비(제조)', type: '비용(제조)' },
    { code: '516', name: '가스/수도/유류비(제조)', type: '비용(제조)' }, { code: '517', name: '세금과공과(제조)', type: '비용(제조)' }, { code: '518', name: '감가상각비(제조)', type: '비용(제조)' },
    { code: '519', name: '지급임차료(제조)', type: '비용(제조)' }, { code: '520', name: '수선비(제조)', type: '비용(제조)' }, { code: '521', name: '보험료(제조)', type: '비용(제조)' },
    { code: '522', name: '차량유지비(제조)', type: '비용(제조)' }, { code: '525', name: '교육훈련비(제조)', type: '비용(제조)' }, { code: '530', name: '소모품비(제조)', type: '비용(제조)' },
    { code: '531', name: '지급수수료(제조)', type: '비용(제조)' }, { code: '533', name: '외주가공비(제조)', type: '비용(제조)' }, { code: '534', name: '운임(제조)', type: '비용(제조)' },
    { code: '535', name: '검사비외(제조)', type: '비용(제조)' },

    // 비용-판관비 (800~900번대, 영업외비용 포함)
    { code: '801', name: '급여(판관)', type: '비용(판관)' }, { code: '806', name: '퇴직급여(판관)', type: '비용(판관)' }, { code: '811', name: '복리후생비(판관)', type: '비용(판관)' },
    { code: '812', name: '여비교통비(판관)', type: '비용(판관)' }, { code: '813', name: '기업업무추진비(접대비)', type: '비용(판관)' }, { code: '814', name: '통신비(판관)', type: '비용(판관)' },
    { code: '815', name: '수도광열비(판관)', type: '비용(판관)' }, { code: '817', name: '세금과공과(판관)', type: '비용(판관)' }, { code: '818', name: '유형자산감가상각비(판관)', type: '비용(판관)' },
    { code: '819', name: '무형자산상각비(판관)', type: '비용(판관)' }, { code: '820', name: '지급임차료(판관)', type: '비용(판관)' }, { code: '821', name: '수선비(판관)', type: '비용(판관)' },
    { code: '822', name: '보험료(판관)', type: '비용(판관)' }, { code: '824', name: '운반비(판관)', type: '비용(판관)' }, { code: '825', name: '교육훈련비(판관)', type: '비용(판관)' },
    { code: '826', name: '도서인쇄비(판관)', type: '비용(판관)' }, { code: '830', name: '소모품비(판관)', type: '비용(판관)' }, { code: '831', name: '지급수수료(판관)', type: '비용(판관)' },
    { code: '832', name: '차량유지비(판관)', type: '비용(판관)' }, { code: '835', name: '대손상각비(판관)', type: '비용(판관)' }, 
    { code: '931', name: '이자비용(영업외)', type: '비용(판관)' }, { code: '932', name: '외환차손(영업외)', type: '비용(판관)' }, { code: '933', name: '외화환산손실(영업외)', type: '비용(판관)' },
    { code: '938', name: '기타잡손실(영업외)', type: '비용(판관)' }, { code: '998', name: '법인세비용', type: '비용(판관)' }
  ]);

  const [customers] = useState<Customer[]>([
    { bizNo: '123-45-67890', name: '(주)A테크', ceo: '김에이', address: '서울시 강남구 테헤란로 123', bizType: '제조', bizItem: '금속가공' },
    { bizNo: '234-56-78901', name: '동국알미늄', ceo: '이동국', address: '경기도 안산시 단원구 산단로 45', bizType: '제조', bizItem: '알루미늄' }
  ]);

  const [crmOrders, setCrmOrders] = useState<CrmOrder[]>([
    { id: 'ORD-2605-001', customerId: '123-45-67890', date: '2026-05-25', itemName: 'CR 1.0T 철판 외 2건', qty: 10, unitPrice: 1000000, supplyAmt: 10000000, vat: 1000000, totalAmt: 11000000, status: '미발행' },
    { id: 'ORD-2605-002', customerId: '234-56-78901', date: '2026-05-26', itemName: 'AL 프로파일 50x50', qty: 50, unitPrice: 100000, supplyAmt: 5000000, vat: 500000, totalAmt: 5500000, status: '미발행' }
  ]);

  const [entries, setEntries] = useState<JournalEntry[]>([
    { id: 'SLIP-202605-001', date: '2026-05-15', type: '매입매출', description: '5월분 공장 임대료 지급', totalAmount: 2000000, drAccounts: [{ id: 'dr1', code: '519', name: '지급임차료(제조)', amount: 2000000 }], crAccounts: [{ id: 'cr1', code: '103', name: '보통예금', amount: 2000000 }], proofAttached: true, fileName: '세금계산서_임대료.pdf', status: '전표확정', source: 'MANUAL' },
    { id: 'SLIP-202605-002', date: '2026-05-20', type: '일반대체', description: '임원 기업업무추진비(접대비) 법인카드 결제', totalAmount: 150000, drAccounts: [{ id: 'dr2', code: '813', name: '기업업무추진비(접대비)', amount: 150000 }], crAccounts: [{ id: 'cr2', code: '253', name: '미지급금', amount: 150000 }], proofAttached: true, fileName: '카드전표.pdf', status: '승인대기', source: 'CARD' }
  ]);

  const [editingSlipId, setEditingSlipId] = useState<string | null>(null);
  const getInitialLines = (prefix: string): SlipLine[] => [{ id: `${prefix}_1`, code: '', name: '', amount: 0 }, { id: `${prefix}_2`, code: '', name: '', amount: 0 }, { id: `${prefix}_3`, code: '', name: '', amount: 0 }];
  const [newSlipDate, setNewSlipDate] = useState(new Date().toISOString().split('T')[0]);
  const [newSlipType, setNewSlipType] = useState('일반대체');
  const [newSlipDesc, setNewSlipDesc] = useState('');
  const [drLines, setDrLines] = useState<SlipLine[]>(getInitialLines('dr'));
  const [crLines, setCrLines] = useState<SlipLine[]>(getInitialLines('cr'));

  const [ntsForm, setNtsForm] = useState({ orderId: '', buyer: null as Customer | null, itemName: '', qty: 0, unitPrice: 0, supplyAmt: 0, vat: 0 });
  const [supplier, setSupplier] = useState({ bizNo: '123-81-45678', name: '(주)IUES 글로벌', ceo: '김대표', address: '경기도 안산시 단원구 동산로 123', bizType: '제조, 도소매', bizItem: '소프트웨어' });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiWarning, setAiWarning] = useState<string | null>(null);
  
  const [newAcc, setNewAcc] = useState<AccountMaster>({ code: '', name: '', type: '비용(판관)' });

  const [ledgerStartDate, setLedgerStartDate] = useState('');
  const [ledgerEndDate, setLedgerEndDate] = useState('');
  const [ledgerSearch, setLedgerSearch] = useState('');

  const formatNum = (num: any) => {
    if (num === undefined || num === null || isNaN(num)) return '0';
    return Number(num).toLocaleString('ko-KR');
  };

  const drSum = drLines.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  const crSum = crLines.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

  // 계정 타입 다국어 변환기
  const getAccTypeTranslation = (type: AccountType) => {
    switch(type) {
      case '자산': return t.accAsset;
      case '부채': return t.accLiab;
      case '자본': return t.accEquity;
      case '수익': return t.accRev;
      case '비용(판관)': return t.accSga;
      case '비용(제조)': return t.accMfg;
      default: return type;
    }
  };

  const handleAddAccount = () => {
    if(!newAcc.code || !newAcc.name) return alert('계정코드와 과목명을 입력하세요.');
    setAccounts([...accounts, newAcc].sort((a,b) => a.code.localeCompare(b.code)));
    setNewAcc({ code: '', name: '', type: '비용(판관)' });
    alert('계정과목이 추가되었습니다.');
  };
  const handleRemoveAccount = (code: string) => setAccounts(accounts.filter(a => a.code !== code));

  const handleLineChange = (type: 'DR' | 'CR', id: string, field: keyof SlipLine, value: any) => {
    const updateFn = (lines: SlipLine[]) => lines.map(line => {
      if(line.id === id) {
        let updated = { ...line, [field]: value };
        if(field === 'code') { const matched = accounts.find(a => a.code === value); updated.name = matched ? matched.name : ''; }
        return updated;
      } return line;
    });
    if(type === 'DR') setDrLines(updateFn(drLines)); else setCrLines(updateFn(crLines));
  };

  const handleEditSlip = (slip: JournalEntry) => {
    if (slip.status === '전표확정') {
      if(window.confirm('결재가 완료된 전표입니다. 수정을 위해서는 재기안(결재 상신)이 필요합니다. 기안하시겠습니까?')) {
        setEntries(prev => prev.map(e => e.id === slip.id ? { ...e, status: '수정결재중' } : e));
        alert('전표 수정 요청이 전자결재로 상신되었습니다.');
      }
      return;
    }
    setEditingSlipId(slip.id); setNewSlipDate(slip.date); setNewSlipType(slip.type); setNewSlipDesc(slip.description);
    setDrLines([...slip.drAccounts, ...getInitialLines('dr').slice(slip.drAccounts.length)]);
    setCrLines([...slip.crAccounts, ...getInitialLines('cr').slice(slip.crAccounts.length)]);
    setActiveTab('SLIP_ENTRY');
  };

  const handleDeleteSlip = (id: string, status: string) => {
    if (status === '전표확정') {
      if(window.confirm('결재가 완료된 전표는 즉시 삭제할 수 없습니다. 삭제 기안을 상신하시겠습니까?')) {
        setEntries(prev => prev.map(e => e.id === id ? { ...e, status: '삭제결재중' } : e));
        alert('전표 삭제 요청이 전자결재로 상신되었습니다.');
      }
    } else {
      if(window.confirm('이 전표를 삭제하시겠습니까?')) setEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  const handleSaveSlip = () => {
    if(!newSlipDesc) return alert(t.descInput + '을 입력하세요.');
    if(drSum === 0 || drSum !== crSum) return alert(t.msgDiff);

    const validDr = drLines.filter(l => l.code && l.amount > 0);
    const validCr = crLines.filter(l => l.code && l.amount > 0);

    const entry: JournalEntry = {
      id: editingSlipId || `SLIP-${Date.now().toString().slice(-6)}`, date: newSlipDate, type: newSlipType, description: newSlipDesc, totalAmount: drSum,
      drAccounts: validDr, crAccounts: validCr,
      proofAttached: !!attachedFile, fileName: attachedFile?.name, status: '승인대기', source: 'MANUAL'
    };

    if (editingSlipId) setEntries(entries.map(e => e.id === editingSlipId ? entry : e));
    else setEntries([entry, ...entries]);

    alert('전표가 저장 및 상신되었습니다.');
    setEditingSlipId(null); setNewSlipDesc(''); setDrLines(getInitialLines('dr')); setCrLines(getInitialLines('cr')); setAttachedFile(null);
  };

  const handleSelectOrderForNts = (orderId: string) => {
    const order = crmOrders.find(o => o.id === orderId);
    if(order) {
      const buyer = customers.find(c => c.bizNo === order.customerId) || null;
      setNtsForm({ orderId: order.id, buyer, itemName: order.itemName, qty: order.qty, unitPrice: order.unitPrice, supplyAmt: order.supplyAmt, vat: order.vat });
    }
  };

  const handleSaveSupplierInfo = () => alert('세금계산서 발행용 공급자(자사) 정보가 저장되었습니다.');

  const handleIssueNtsInvoice = () => {
    if(!ntsForm.orderId) return alert('발행할 수주/미수금 내역을 선택해주세요.');
    setCrmOrders(prev => prev.map(o => o.id === ntsForm.orderId ? { ...o, status: '발행완료' } : o));
    
    const entry: JournalEntry = {
      id: `SLIP-TAX-${Date.now().toString().slice(-4)}`, date: new Date().toISOString().split('T')[0], type: '매입매출',
      description: `[매출] ${ntsForm.buyer?.name} 제품 판매`, totalAmount: ntsForm.supplyAmt + ntsForm.vat,
      drAccounts: [{ id: `dr_${Date.now()}`, code: '108', name: '외상매출금', amount: ntsForm.supplyAmt + ntsForm.vat }],
      crAccounts: [{ id: `cr1_${Date.now()}`, code: '404', name: '제품매출', amount: ntsForm.supplyAmt }, { id: `cr2_${Date.now()}`, code: '255', name: '부가세예수금', amount: ntsForm.vat }],
      proofAttached: true, fileName: `${ntsForm.orderId}_국세청승인.xml`, status: '전표확정', source: 'SALES_CRM'
    };
    setEntries([entry, ...entries]);
    alert('세금계산서 발행 승인 완료. 매출 전표가 자동 확정 기표되었습니다.');
    setNtsForm({ orderId: '', buyer: null, itemName: '', qty: 0, unitPrice: 0, supplyAmt: 0, vat: 0 });
    setActiveTab('LEDGER');
  };

  const filteredEntries = entries.filter(entry => {
    const matchStart = ledgerStartDate ? entry.date >= ledgerStartDate : true;
    const matchEnd = ledgerEndDate ? entry.date <= ledgerEndDate : true;
    const matchSearch = ledgerSearch ? (entry.description.includes(ledgerSearch) || entry.id.includes(ledgerSearch)) : true;
    return matchStart && matchEnd && matchSearch;
  });

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* 💡 카테고리명 & 메뉴명 일치 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><Calculator size={24}/></div>
          <div><h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1><p className="text-xs text-[#64748b] mt-1">{t.desc}</p></div>
        </div>
        <div className="flex flex-wrap bg-slate-100 p-1 rounded-xl gap-1">
          <button onClick={() => setActiveTab('SLIP_ENTRY')} className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${activeTab === 'SLIP_ENTRY' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><FileText size={14}/> {t.tabManual}</button>
          <button onClick={() => setActiveTab('SALES_TAX')} className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${activeTab === 'SALES_TAX' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Receipt size={14}/> {t.tabSalesTax}</button>
          <button onClick={() => setActiveTab('LEDGER')} className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${activeTab === 'LEDGER' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><History size={14}/> {t.tabLedger}</button>
          <button onClick={() => setActiveTab('ACCOUNT_MASTER')} className={`px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${activeTab === 'ACCOUNT_MASTER' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><BookOpen size={14}/> {t.tabMaster}</button>
        </div>
      </div>

      <input type="file" ref={fileInputRef} className="hidden" accept=".pdf, .jpg, .png" onChange={(e) => {
        if (e.target.files && e.target.files[0]) {
          setAttachedFile(e.target.files[0]);
          setIsAiAnalyzing(true);
          setTimeout(() => { 
            setIsAiAnalyzing(false); 
            setNewSlipType('일반대체');
            setNewSlipDesc('부서 통신비/전화요금 (AI 분석)');
            const newDr = [...drLines]; newDr[0] = { ...newDr[0], code: '814', name: '통신비(판관)', amount: 85000 };
            const newCr = [...crLines]; newCr[0] = { ...newCr[0], code: '253', name: '미지급금', amount: 85000 };
            setDrLines(newDr); setCrLines(newCr);
            setAiWarning('✅ AI 분석: 85,000원 금액 및 [814. 통신비(판관)] 계정을 자동 매핑했습니다.');
          }, 1500);
        }
      }} />

      {/* 💡 탭 1: 회계 전표 입력 (좌우 분할) */}
      {activeTab === 'SLIP_ENTRY' && (
        <div className="flex flex-col xl:flex-row flex-1 overflow-hidden min-h-0 gap-6 animate-in slide-in-from-right-4">
          <div className="xl:w-2/3 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col p-6 overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center mb-6 border-b-2 border-slate-800 pb-3">
              <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.tabManual} {editingSlipId && <span className="text-rose-500 text-sm ml-2">- Edit Mode</span>}</h1>
              {editingSlipId && <button onClick={() => { setEditingSlipId(null); setNewSlipDesc(''); setDrLines(getInitialLines('dr')); setCrLines(getInitialLines('cr')); }} className="text-xs bg-slate-100 px-3 py-1 rounded-lg font-bold hover:bg-slate-200">Cancel Edit</button>}
            </div>
            
            <div className="space-y-6 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="space-y-1.5"><label className="text-xs font-bold text-slate-700">{t.date}</label><input type="date" value={newSlipDate} onChange={e => setNewSlipDate(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:border-violet-500 outline-none font-bold" /></div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">{t.type}</label>
                  <select value={newSlipType} onChange={e => setNewSlipType(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:border-violet-500 outline-none font-bold">
                    <option value="일반대체">{t.typeGen}</option>
                    <option value="매입매출">{t.typeTax}</option>
                  </select>
                </div>
                <div className="col-span-2 space-y-1.5"><label className="text-xs font-bold text-slate-700">{t.descInput} <span className="text-rose-500">*</span></label><input type="text" value={newSlipDesc} onChange={e => setNewSlipDesc(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:border-violet-500 outline-none font-bold" placeholder="전표 거래 내역 요약 입력" /></div>
              </div>

              <div className="space-y-4">
                {/* 차변 */}
                <div className="border border-indigo-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-indigo-50 px-4 py-2 border-b border-indigo-100 font-black text-indigo-700 text-sm flex justify-between">{t.debit}</div>
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500 font-bold"><tr><th className="px-4 py-2 w-1/2">{t.accName}</th><th className="px-4 py-2 text-right">{t.amount}</th></tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {drLines.map((line) => (
                        <tr key={line.id}>
                          <td className="p-2 pl-4"><select value={line.code} onChange={e => handleLineChange('DR', line.id, 'code', e.target.value)} className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold outline-none focus:border-indigo-500"><option value="">Select Account...</option>{accounts.map(a => <option key={a.code} value={a.code}>[{a.code}] {a.name}</option>)}</select></td>
                          <td className="p-2 pr-4"><input type="number" value={line.amount || ''} onChange={e => handleLineChange('DR', line.id, 'amount', Number(e.target.value))} className="w-full border border-slate-300 rounded p-1.5 text-sm text-right font-black text-indigo-600 outline-none focus:border-indigo-500" placeholder="0" /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="bg-slate-50 px-4 py-2 border-t border-slate-200 flex justify-between items-center"><span className="text-xs font-bold text-slate-500">Total</span><span className="font-black text-indigo-700">{formatNum(drSum)}</span></div>
                </div>

                {/* 대변 */}
                <div className="border border-rose-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-rose-50 px-4 py-2 border-b border-rose-100 font-black text-rose-700 text-sm flex justify-between">{t.credit}</div>
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500 font-bold"><tr><th className="px-4 py-2 w-1/2">{t.accName}</th><th className="px-4 py-2 text-right">{t.amount}</th></tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {crLines.map((line) => (
                        <tr key={line.id}>
                          <td className="p-2 pl-4"><select value={line.code} onChange={e => handleLineChange('CR', line.id, 'code', e.target.value)} className="w-full border border-slate-300 rounded p-1.5 text-xs font-bold outline-none focus:border-rose-500"><option value="">Select Account...</option>{accounts.map(a => <option key={a.code} value={a.code}>[{a.code}] {a.name}</option>)}</select></td>
                          <td className="p-2 pr-4"><input type="number" value={line.amount || ''} onChange={e => handleLineChange('CR', line.id, 'amount', Number(e.target.value))} className="w-full border border-slate-300 rounded p-1.5 text-sm text-right font-black text-rose-600 outline-none focus:border-rose-500" placeholder="0" /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="bg-slate-50 px-4 py-2 border-t border-slate-200 flex justify-between items-center"><span className="text-xs font-bold text-slate-500">Total</span><span className="font-black text-rose-700">{formatNum(crSum)}</span></div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-4 flex justify-end">
              <button onClick={handleSaveSlip} className="px-8 py-3 bg-violet-600 hover:bg-violet-700 rounded-xl text-white font-black text-sm transition-colors shadow-sm flex items-center gap-2"><Save size={18}/> {t.save}</button>
            </div>
          </div>

          <div className="xl:w-1/3 flex flex-col gap-4 min-h-0">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 shrink-0">
              <h3 className="text-sm font-black text-slate-800 mb-3 flex items-center gap-2"><Paperclip size={16}/> {t.attach}</h3>
              <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center cursor-pointer hover:bg-slate-50 transition-colors">
                {isAiAnalyzing ? <div className="flex flex-col items-center gap-2 text-amber-600"><Bot size={28} className="animate-pulse" /><span className="text-xs font-bold">{t.aiAnalyze}</span></div> : attachedFile ? <div className="flex flex-col items-center gap-2 text-emerald-600"><CheckCircle size={28} /><span className="text-xs font-bold">{attachedFile.name}</span></div> : <div className="flex flex-col items-center gap-2 text-slate-400"><Upload size={28} /><span className="text-xs font-bold">Click to upload Proof</span></div>}
              </div>
              {!isAiAnalyzing && aiWarning && (
                <div className={`mt-3 p-3 rounded-lg border text-xs font-bold leading-relaxed bg-emerald-50 border-emerald-200 text-emerald-700`}>{aiWarning}</div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex-1 flex flex-col min-h-0">
              <h3 className="text-sm font-black text-slate-800 mb-3 flex items-center gap-2"><History size={16}/> Recent Slips</h3>
              <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                {entries.slice(0, 5).map(entry => (
                  <div key={entry.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <div className="flex justify-between items-center mb-1"><span className="text-[10px] font-bold text-slate-500">{entry.date}</span><span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${entry.status === '전표확정' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{entry.status}</span></div>
                    <p className="text-xs font-bold text-slate-800 truncate mb-1">{entry.description}</p>
                    <p className="text-xs font-black text-violet-600 text-right">{formatNum(entry.totalAmount)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 💡 탭 2: 국세청(NTS) 매출 세금계산서 발행 */}
      {activeTab === 'SALES_TAX' && (
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden min-h-0 gap-6 animate-in slide-in-from-right-4">
          <div className="md:w-1/3 bg-white rounded-2xl shadow-sm border border-slate-200 p-5 flex flex-col">
            <h3 className="text-sm font-black text-slate-800 mb-3 flex items-center gap-2"><Building2 size={16}/> 미발행 수주/매출 내역 (CRM 연동)</h3>
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
              {crmOrders.map(order => (
                <div key={order.id} onClick={() => handleSelectOrderForNts(order.id)} className={`p-4 rounded-xl border cursor-pointer transition-colors ${ntsForm.orderId === order.id ? 'bg-red-50 border-red-300' : 'bg-white border-slate-200 hover:bg-slate-50'} ${order.status === '발행완료' && 'opacity-50 pointer-events-none'}`}>
                  <div className="flex justify-between items-center mb-2"><span className="text-xs font-bold text-slate-500">{order.date}</span><span className={`text-[10px] font-bold px-2 py-0.5 rounded ${order.status === '미발행' ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>{order.status}</span></div>
                  <h4 className="font-black text-slate-800 text-sm mb-1">{customers.find(c=>c.bizNo===order.customerId)?.name || '알수없음'}</h4>
                  <p className="text-xs text-slate-600 truncate">{order.itemName}</p>
                  <p className="text-right font-black text-red-600 mt-2 text-sm">{formatNum(order.totalAmt)} 원</p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:w-2/3 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col p-8 overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-slate-800">국세청(NTS) 세금계산서 작성</h2>
              <button onClick={handleSaveSupplierInfo} className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors"><SaveAll size={14}/> 공급자 정보 저장</button>
            </div>
            
            <div className="max-w-4xl mx-auto w-full border-2 border-red-500 p-1 relative bg-white">
              <div className="flex justify-between items-center mb-1"><h1 className="text-2xl font-black text-red-600 tracking-widest pl-2">[별지 제11호 서식]</h1><h1 className="text-3xl font-black text-red-600 tracking-widest text-center flex-1">전 자 세 금 계 산 서</h1><span className="text-red-500 font-bold border border-red-500 px-2 py-1 text-sm mr-2">(공급자 보관용)</span></div>
              <div className="flex border-t-2 border-b-2 border-red-500">
                <div className="w-1/2 flex border-r-2 border-red-500">
                  <div className="w-8 flex items-center justify-center bg-red-100 text-red-700 font-bold writing-vertical-rl text-sm border-r border-red-300">공 급 자</div>
                  <div className="flex-1 flex flex-col text-[11px] text-red-900 font-bold">
                    <div className="flex border-b border-red-300"><div className="w-20 bg-red-50 p-1.5 border-r border-red-300 flex items-center">등록번호</div><div className="flex-1"><input type="text" value={supplier.bizNo} onChange={e=>setSupplier({...supplier, bizNo:e.target.value})} className="w-full h-full px-1.5 bg-transparent border-none outline-none focus:bg-red-50 font-black text-sm tracking-widest" /></div></div>
                    <div className="flex border-b border-red-300"><div className="w-20 bg-red-50 p-1.5 border-r border-red-300 flex items-center">상 호</div><div className="flex-1"><input type="text" value={supplier.name} onChange={e=>setSupplier({...supplier, name:e.target.value})} className="w-full h-full px-1.5 bg-transparent border-none outline-none focus:bg-red-50" /></div><div className="w-12 bg-red-50 p-1.5 border-l border-r border-red-300 flex items-center">성명</div><div className="flex-1"><input type="text" value={supplier.ceo} onChange={e=>setSupplier({...supplier, ceo:e.target.value})} className="w-full h-full px-1.5 bg-transparent border-none outline-none focus:bg-red-50" /></div></div>
                    <div className="flex border-b border-red-300"><div className="w-20 bg-red-50 p-1.5 border-r border-red-300 flex items-center">사업장주소</div><div className="flex-1"><input type="text" value={supplier.address} onChange={e=>setSupplier({...supplier, address:e.target.value})} className="w-full h-full px-1.5 bg-transparent border-none outline-none focus:bg-red-50 truncate" /></div></div>
                    <div className="flex"><div className="w-20 bg-red-50 p-1.5 border-r border-red-300 flex items-center">업 태</div><div className="flex-1"><input type="text" value={supplier.bizType} onChange={e=>setSupplier({...supplier, bizType:e.target.value})} className="w-full h-full px-1.5 bg-transparent border-none outline-none focus:bg-red-50" /></div><div className="w-12 bg-red-50 p-1.5 border-l border-r border-red-300 flex items-center">종목</div><div className="flex-1"><input type="text" value={supplier.bizItem} onChange={e=>setSupplier({...supplier, bizItem:e.target.value})} className="w-full h-full px-1.5 bg-transparent border-none outline-none focus:bg-red-50" /></div></div>
                  </div>
                </div>
                <div className="w-1/2 flex">
                  <div className="w-8 flex items-center justify-center bg-blue-100 text-blue-700 font-bold writing-vertical-rl text-sm border-r border-blue-300">공급받는자</div>
                  <div className="flex-1 flex flex-col text-[11px] text-blue-900 font-bold">
                    <div className="flex border-b border-blue-300"><div className="w-20 bg-blue-50 p-1.5 border-r border-blue-300">등록번호</div><div className="flex-1 p-1.5 font-black text-sm tracking-widest">{ntsForm.buyer?.bizNo || ''}</div></div>
                    <div className="flex border-b border-blue-300"><div className="w-20 bg-blue-50 p-1.5 border-r border-blue-300">상 호</div><div className="flex-1 p-1.5">{ntsForm.buyer?.name || ''}</div><div className="w-12 bg-blue-50 p-1.5 border-l border-r border-blue-300">성명</div><div className="flex-1 p-1.5">{ntsForm.buyer?.ceo || ''}</div></div>
                    <div className="flex border-b border-blue-300"><div className="w-20 bg-blue-50 p-1.5 border-r border-blue-300">사업장주소</div><div className="flex-1 p-1.5 truncate">{ntsForm.buyer?.address || ''}</div></div>
                    <div className="flex"><div className="w-20 bg-blue-50 p-1.5 border-r border-blue-300">업 태</div><div className="flex-1 p-1.5">{ntsForm.buyer?.bizType || ''}</div><div className="w-12 bg-blue-50 p-1.5 border-l border-r border-blue-300">종목</div><div className="flex-1 p-1.5">{ntsForm.buyer?.bizItem || ''}</div></div>
                  </div>
                </div>
              </div>
              <div className="flex border-b-2 border-red-500 text-[12px] font-black text-center text-red-900">
                <div className="flex-1 flex flex-col border-r border-red-300"><div className="bg-red-50 p-1 border-b border-red-300">작성년월일</div><div className="p-1.5 tracking-widest">{new Date().toISOString().split('T')[0]}</div></div>
                <div className="flex-1 flex flex-col border-r border-red-300"><div className="bg-red-50 p-1 border-b border-red-300">공급가액</div><div className="p-1.5 text-right pr-4">{formatNum(ntsForm.supplyAmt)}</div></div>
                <div className="flex-1 flex flex-col border-r border-red-300"><div className="bg-red-50 p-1 border-b border-red-300">세액</div><div className="p-1.5 text-right pr-4">{formatNum(ntsForm.vat)}</div></div>
                <div className="flex-1 flex flex-col"><div className="bg-red-50 p-1 border-b border-red-300">비고</div><div className="p-1.5">영수 [ ] 청구 [ O ]</div></div>
              </div>
              <table className="w-full text-center text-[11px] font-bold text-red-900">
                <thead className="bg-red-50 border-b-2 border-red-500">
                  <tr><th className="p-1 border-r border-red-300 w-12">월/일</th><th className="p-1 border-r border-red-300">품목</th><th className="p-1 border-r border-red-300 w-16">규격</th><th className="p-1 border-r border-red-300 w-16">수량</th><th className="p-1 border-r border-red-300 w-24">단가</th><th className="p-1 border-r border-red-300 w-28">공급가액</th><th className="p-1 w-24">세액</th></tr>
                </thead>
                <tbody className="border-b-2 border-red-500">
                  <tr>
                    <td className="p-1.5 border-r border-red-300 text-slate-700">05/27</td>
                    <td className="p-1.5 border-r border-red-300 text-left pl-2 text-slate-800">{ntsForm.itemName}</td>
                    <td className="p-1.5 border-r border-red-300 text-slate-700">EA</td>
                    <td className="p-1.5 border-r border-red-300 text-slate-700">{formatNum(ntsForm.qty)}</td>
                    <td className="p-1.5 border-r border-red-300 text-right pr-2 text-slate-700">{formatNum(ntsForm.unitPrice)}</td>
                    <td className="p-1.5 border-r border-red-300 text-right pr-2 text-slate-700">{formatNum(ntsForm.supplyAmt)}</td>
                    <td className="p-1.5 text-right pr-2 text-slate-700">{formatNum(ntsForm.vat)}</td>
                  </tr>
                  <tr><td className="p-3 border-r border-red-300"></td><td className="border-r border-red-300"></td><td className="border-r border-red-300"></td><td className="border-r border-red-300"></td><td className="border-r border-red-300"></td><td className="border-r border-red-300"></td><td></td></tr>
                  <tr><td className="p-3 border-r border-red-300"></td><td className="border-r border-red-300"></td><td className="border-r border-red-300"></td><td className="border-r border-red-300"></td><td className="border-r border-red-300"></td><td className="border-r border-red-300"></td><td></td></tr>
                </tbody>
              </table>
              <div className="flex border-b border-red-500 text-[12px] font-black text-center text-red-900 bg-red-50">
                <div className="w-1/4 p-1.5 border-r border-red-300">합계금액</div><div className="w-1/4 p-1.5 border-r border-red-300 text-right pr-4">{formatNum(ntsForm.totalAmt)}</div>
                <div className="w-1/4 p-1.5 border-r border-red-300">현금</div><div className="w-1/4 p-1.5">외상미수금</div>
              </div>
            </div>
            <div className="pt-6 mt-4 flex justify-end">
              <button onClick={handleIssueNtsInvoice} disabled={!ntsForm.orderId} className="px-8 py-3 bg-red-600 disabled:bg-slate-300 hover:bg-red-700 rounded-xl text-white font-black text-sm transition-colors shadow-sm flex items-center gap-2"><FileSignature size={18}/> 국세청 전송 및 매출 전표 기표</button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 탭 3: 전표 원장 (기간 조회 필터) */}
      {activeTab === 'LEDGER' && (
        <div className="flex flex-col flex-1 overflow-hidden min-h-0 gap-4 animate-in slide-in-from-right-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-hidden flex flex-col min-h-0">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-[#f8fafc]">
              <h3 className="text-sm font-bold text-slate-800">{t.ledgerTitle}</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                  <input type="date" value={ledgerStartDate} onChange={e=>setLedgerStartDate(e.target.value)} className="border border-slate-300 rounded p-1.5 outline-none focus:border-violet-500" />
                  <span>~</span>
                  <input type="date" value={ledgerEndDate} onChange={e=>setLedgerEndDate(e.target.value)} className="border border-slate-300 rounded p-1.5 outline-none focus:border-violet-500" />
                </div>
                <div className="relative w-56">
                  <input type="text" value={ledgerSearch} onChange={e=>setLedgerSearch(e.target.value)} placeholder="적요 검색..." className="w-full pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-violet-500" />
                  <Search size={14} className="absolute left-3 top-2 text-slate-400"/>
                </div>
              </div>
            </div>
            <div className="overflow-y-auto custom-scrollbar flex-1 p-4 space-y-4">
              {filteredEntries.map(entry => (
                <div key={entry.id} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm relative group">
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
                    <button onClick={() => handleEditSlip(entry)} className="p-1 text-slate-400 hover:text-indigo-600 rounded hover:bg-indigo-50"><Edit3 size={14}/></button>
                    <button onClick={() => handleDeleteSlip(entry.id, entry.status)} className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50"><XCircle size={14}/></button>
                  </div>
                  <div className="bg-slate-50 p-3 flex justify-between items-center border-b border-slate-200">
                    <div className="flex items-center gap-3"><span className="text-xs font-bold text-slate-500">{entry.date}</span><span className="text-sm font-black text-slate-800">{entry.description}</span><span className="px-2 py-0.5 bg-slate-200 text-slate-600 rounded text-[10px] font-bold">{entry.source}</span></div>
                    <div className="flex items-center gap-3 mr-16"><span className="text-sm font-black text-slate-800">총계: {formatNum(entry.totalAmount)}</span><span className={`px-2 py-1 rounded text-xs font-bold border ${entry.status === '전표확정' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : entry.status.includes('결재중') ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-amber-50 text-amber-600 border-amber-200'}`}>{entry.status}</span></div>
                  </div>
                  <div className="grid grid-cols-2 divide-x divide-slate-200">
                    <div className="p-3 bg-white"><p className="text-[10px] font-black text-indigo-600 mb-2 border-b border-indigo-50 pb-1">{t.debit}</p>{entry.drAccounts.map((acc, idx) => (<div key={idx} className="flex justify-between text-xs mb-1"><span className="text-slate-600 font-bold">[{acc.code}] {acc.name}</span><span className="font-black text-slate-800">{formatNum(acc.amount)}</span></div>))}</div>
                    <div className="p-3 bg-white"><p className="text-[10px] font-black text-rose-600 mb-2 border-b border-rose-50 pb-1">{t.credit}</p>{entry.crAccounts.map((acc, idx) => (<div key={idx} className="flex justify-between text-xs mb-1"><span className="text-slate-600 font-bold">[{acc.code}] {acc.name}</span><span className="font-black text-slate-800">{formatNum(acc.amount)}</span></div>))}</div>
                  </div>
                </div>
              ))}
              {filteredEntries.length === 0 && <div className="text-center py-20 text-slate-400 font-bold text-sm">조건에 일치하는 전표가 없습니다.</div>}
            </div>
          </div>
        </div>
      )}

      {/* 💡 탭 4: 계정 과목 마스터 관리 */}
      {activeTab === 'ACCOUNT_MASTER' && (
        <div className="flex flex-col flex-1 overflow-hidden min-h-0 gap-4 animate-in slide-in-from-right-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-hidden flex flex-col p-6">
            <h2 className="text-lg font-black text-slate-800 mb-4 border-b border-slate-200 pb-2">계정과목 관리 마스터 (차변/대변 연동용)</h2>
            <div className="flex gap-4 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex-1 space-y-1.5"><label className="text-xs font-bold text-slate-600">계정 코드</label><input type="text" value={newAcc.code} onChange={e => setNewAcc({...newAcc, code: e.target.value})} className="w-full border border-slate-300 rounded p-2 text-sm focus:border-violet-500 outline-none" placeholder="예: 811" /></div>
              <div className="flex-1 space-y-1.5"><label className="text-xs font-bold text-slate-600">계정 과목명</label><input type="text" value={newAcc.name} onChange={e => setNewAcc({...newAcc, name: e.target.value})} className="w-full border border-slate-300 rounded p-2 text-sm focus:border-violet-500 outline-none" placeholder="예: 복리후생비" /></div>
              <div className="flex-1 space-y-1.5">
                <label className="text-xs font-bold text-slate-600">분류 (Type)</label>
                <select value={newAcc.type} onChange={e => setNewAcc({...newAcc, type: e.target.value as AccountType})} className="w-full border border-slate-300 rounded p-2 text-sm focus:border-violet-500 outline-none">
                  <option value="자산">{getAccTypeTranslation('자산')}</option>
                  <option value="부채">{getAccTypeTranslation('부채')}</option>
                  <option value="자본">{getAccTypeTranslation('자본')}</option>
                  <option value="수익">{getAccTypeTranslation('수익')}</option>
                  <option value="비용(판관)">{getAccTypeTranslation('비용(판관)')}</option>
                  <option value="비용(제조)">{getAccTypeTranslation('비용(제조)')}</option>
                </select>
              </div>
              <div className="flex items-end"><button onClick={handleAddAccount} className="px-6 py-2 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-lg text-sm transition-colors flex items-center gap-2"><Plus size={16}/> 등록</button></div>
            </div>
            <div className="overflow-y-auto custom-scrollbar flex-1 border border-slate-200 rounded-xl">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200 sticky top-0"><tr><th className="py-2.5 px-4">계정 분류</th><th className="py-2.5 px-4">계정 코드</th><th className="py-2.5 px-4">계정 과목명</th><th className="py-2.5 px-4 text-center">관리</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {accounts.map(acc => (
                    <tr key={acc.code} className="hover:bg-slate-50">
                      <td className="py-2 px-4"><span className={`px-2 py-0.5 rounded text-[10px] font-black border ${acc.type === '자산'?'bg-blue-50 text-blue-600 border-blue-200':acc.type === '부채'?'bg-rose-50 text-rose-600 border-rose-200':acc.type.includes('비용')?'bg-amber-50 text-amber-600 border-amber-200':'bg-emerald-50 text-emerald-600 border-emerald-200'}`}>{getAccTypeTranslation(acc.type)}</span></td>
                      <td className="py-2 px-4 font-bold text-slate-500">{acc.code}</td>
                      <td className="py-2 px-4 font-black text-slate-800">{acc.name}</td>
                      <td className="py-2 px-4 text-center"><button onClick={() => handleRemoveAccount(acc.code)} className="text-rose-400 hover:text-rose-600 p-1 bg-white border border-rose-100 rounded shadow-sm"><Trash2 size={14}/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}