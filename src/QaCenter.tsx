import React, { useState, useMemo, useEffect } from 'react';
import { 
  ShieldCheck, AlertOctagon, FileSignature, CheckCircle, 
  XCircle, Clock, Search, Download, Filter, FilePlus, 
  Activity, CheckSquare, AlertTriangle, Play, X, ListChecks,
  Stamp, Edit, Sparkles, Building2
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '품질 검사 및 NCR 관리', desc: '협력사 평가 기반으로 검사 방법을 결정하고, IUES AI가 보완한 체크리스트로 품질을 관리합니다.',
    searchPlaceholder: '품목명, LOT, 검사자, 협력사 검색',
    btnExport: '검사 내역 다운로드', btnNewInspect: '신규 검사 등록',
    
    kpiTotal: '총 검사 건수', kpiPendingApprv: '결재 대기중', kpiPassRate: '종합 합격률', kpiOpenNcr: '미조치 NCR',
    
    colInspectId: '검사 번호 / 일자', colType: '검사 구분', colMethod: '검사 방법', colItem: '품목 / LOT / 협력사', 
    colInspector: '검사자', colResult: '검사 결과 및 결재', colNcrStatus: 'NCR 상태', colAction: '조치 및 관리',
    
    typeIncoming: '수입 검사', typeInProcess: '중간 검사', typeFinal: '최종 검사',
    methodSampling: '표본 검사', methodFull: '전수 검사',
    
    resPass: '합격 (PASS)', resFail: '불합격 (FAIL)', resPending: '검사 대기',
    apprvNone: '결재 전', apprvPending: '결재 대기', apprvDone: '승인 완료',
    ncrNone: '해당 없음', ncrIssued: 'NCR 발행됨', ncrResolved: '조치 완료',
    filterAll: '전체 상태', filterPending: '검사/결재 대기',
    
    btnDoInspect: '검사 진행', btnApprove: '결재 승인', btnIssueNcr: 'NCR 발행', btnResolveNcr: 'NCR 조치완료', 
    btnView: '상세', btnEdit: '수정',
    
    alertApprove: '검사 결과를 최종 승인하시겠습니까?',
    alertSavedChk: '체크리스트 저장이 완료되어 결재 상신되었습니다.',
    
    // Checklist Modal
    chkTitleIncoming: '[수입검사] 규정 및 AI 보완 체크리스트',
    chkTitleInProcess: '[중간검사] 규정 및 AI 보완 체크리스트',
    chkTitleFinal: '[최종검사] 규정 및 AI 보완 체크리스트',
    chkItemPass: '양호', chkItemFail: '불량', btnSubmitChecklist: '결재 상신 (저장)',
    
    chkInc1: '[표준] 거래명세서 및 성적서(Mill Sheet) 일치 여부', chkInc2: '[표준] 외관 스크래치 및 파손 여부', chkInc3: '[표준] 입고 규격 및 치수 샘플링 확인',
    chkPro1: '[표준] CNC 가공 치수 및 주요 공차 확인', chkPro2: '[표준] 가공면 표면 조도(거칠기) 상태', chkPro3: '[표준] 도면 규격 및 가공 형상 일치 여부',
    chkFin1: '[표준] 최종 조립 상태 및 외관 검사', chkFin2: '[표준] 전원 인가 및 동작(기능) 테스트', chkFin3: '[표준] 포장 전 부속품 및 매뉴얼 누락 확인',
    
    // IUES AI Enhanced Checklist
    chkAiInc: '[IUES AI 학습] 최근 3개월 다발성 불량: 표면 미세 산화(녹) 집중 검사 요망',
    chkAiPro: '[IUES AI 학습] 설비 공구 마모 데이터 연동: 홀 가공부 진원도/내경 집중 검사 요망',
    chkAiFin: '[IUES AI 학습] 고객 VOC 이력 반영: 다국어(VN) 매뉴얼 혼입 여부 교차 검증 요망',

    // Modal Form
    modalNewTitle: '신규 품질 검사 등록', modalEditTitle: '품질 검사 정보 수정',
    lblDate: '검사 등록일', lblType: '검사 구분 선택', lblMethod: '검사 방법 (협력사 점수 연동)',
    lblVendor: '협력사 (Vendor)', lblScore: '평가 점수',
    lblItemCode: '품목 코드', lblItemName: '품목명', lblLotNo: 'LOT 번호', lblInspectorSelect: '검사자 선택',
    btnCancel: '취소', btnSaveNew: '등록 완료', btnSaveEdit: '수정 완료',
    alertMissing: '모든 필수 항목을 입력해 주세요.', 
    alertSavedNew: '신규 검사가 등록되었습니다.', alertEdited: '검사 정보가 수정되었습니다.',
    msgAutoMethod: '💡 점수 90점 이상은 [표본 검사], 미만은 [전수 검사]로 자동 지정됩니다.'
  },
  EN: { 
    title: 'Quality Inspection & NCR', desc: 'Auto-route inspection methods based on vendor scores and use IUES AI-enhanced checklists.',
    searchPlaceholder: 'Search item, LOT, inspector, vendor',
    btnExport: 'Export Data', btnNewInspect: 'New Inspection',
    
    kpiTotal: 'Total Inspections', kpiPendingApprv: 'Pending Approval', kpiPassRate: 'Pass Rate', kpiOpenNcr: 'Open NCRs',
    
    colInspectId: 'Inspect ID / Date', colType: 'Inspect Type', colMethod: 'Method', colItem: 'Item / LOT / Vendor', 
    colInspector: 'Inspector', colResult: 'Result & Approval', colNcrStatus: 'NCR Status', colAction: 'Actions',
    
    typeIncoming: 'Incoming', typeInProcess: 'In-Process', typeFinal: 'Final',
    methodSampling: 'Sampling', methodFull: '100% Full',
    
    resPass: 'PASS', resFail: 'FAIL', resPending: 'Pending',
    apprvNone: 'Draft', apprvPending: 'Pending Apprv', apprvDone: 'Approved',
    ncrNone: 'N/A', ncrIssued: 'NCR Issued', ncrResolved: 'Resolved',
    filterAll: 'All Statuses', filterPending: 'Pending Action',
    
    btnDoInspect: 'Inspect', btnApprove: 'Approve', btnIssueNcr: 'Issue NCR', btnResolveNcr: 'Resolve', 
    btnView: 'View', btnEdit: 'Edit',
    
    alertApprove: 'Do you want to finally approve this inspection result?',
    alertSavedChk: 'Inspection completed and submitted for approval.',
    
    chkTitleIncoming: '[Incoming] Standard & AI Checklist',
    chkTitleInProcess: '[In-Process] Standard & AI Checklist',
    chkTitleFinal: '[Final] Standard & AI Checklist',
    chkItemPass: 'Good', chkItemFail: 'NG', btnSubmitChecklist: 'Submit for Approval',
    
    chkInc1: '[STD] Matches Delivery Note & Mill Sheet', chkInc2: '[STD] Visual check for scratches/damage', chkInc3: '[STD] Sampling check for dimensions',
    chkPro1: '[STD] CNC dimensions & tolerance check', chkPro2: '[STD] Surface roughness check', chkPro3: '[STD] Matches drawing specifications',
    chkFin1: '[STD] Final assembly & visual inspection', chkFin2: '[STD] Power on & functional test', chkFin3: '[STD] Accessories & manual inclusion check',

    chkAiInc: '[IUES AI] Frequent defect in last 3 months: Focus on surface micro-oxidation (rust).',
    chkAiPro: '[IUES AI] Tool wear data linked: Focus on hole roundness/inner diameter.',
    chkAiFin: '[IUES AI] Past VOC history: Cross-check if VN multi-language manual is included.',

    modalNewTitle: 'Register New Inspection', modalEditTitle: 'Edit Inspection Info',
    lblDate: 'Date', lblType: 'Select Inspection Type', lblMethod: 'Inspection Method (Auto-routed)',
    lblVendor: 'Vendor', lblScore: 'Score',
    lblItemCode: 'Item Code', lblItemName: 'Item Name', lblLotNo: 'LOT No.', lblInspectorSelect: 'Select Inspector',
    btnCancel: 'Cancel', btnSaveNew: 'Save', btnSaveEdit: 'Save Changes',
    alertMissing: 'Please fill in all required fields.', 
    alertSavedNew: 'New inspection registered successfully.', alertEdited: 'Inspection info updated.',
    msgAutoMethod: '💡 Score >= 90 assigns [Sampling], otherwise [100% Full] is assigned.'
  },
  VN: { 
    title: 'Kiểm tra Chất lượng & NCR', desc: 'Tự động định tuyến phương pháp theo điểm nhà cung cấp và sử dụng danh sách AI IUES hỗ trợ.',
    searchPlaceholder: 'Tìm mặt hàng, lô, người kiểm tra, NCC',
    btnExport: 'Xuất Dữ liệu', btnNewInspect: 'Kiểm tra Mới',
    
    kpiTotal: 'Tổng Kiểm tra', kpiPendingApprv: 'Chờ Phê duyệt', kpiPassRate: 'Tỷ lệ Đạt', kpiOpenNcr: 'NCR Đang mở',
    
    colInspectId: 'Mã KT / Ngày', colType: 'Loại', colMethod: 'Phương pháp', colItem: 'Mặt hàng / LOT / NCC', 
    colInspector: 'Người kiểm tra', colResult: 'Kết quả & Duyệt', colNcrStatus: 'Trạng thái NCR', colAction: 'Hành động',
    
    typeIncoming: 'Đầu vào (IQC)', typeInProcess: 'Đang xử lý (PQC)', typeFinal: 'Cuối cùng (FQC)',
    methodSampling: 'Lấy mẫu', methodFull: 'Toàn bộ 100%',
    
    resPass: 'ĐẠT', resFail: 'KHÔNG ĐẠT', resPending: 'Đang chờ',
    apprvNone: 'Chưa duyệt', apprvPending: 'Chờ Phê duyệt', apprvDone: 'Đã Phê duyệt',
    ncrNone: 'Không', ncrIssued: 'Đã phát hành NCR', ncrResolved: 'Đã giải quyết',
    filterAll: 'Tất cả trạng thái', filterPending: 'Chờ xử lý',
    
    btnDoInspect: 'Kiểm tra', btnApprove: 'Phê duyệt', btnIssueNcr: 'Phát hành NCR', btnResolveNcr: 'Hoàn thành', 
    btnView: 'Xem', btnEdit: 'Sửa',
    
    alertApprove: 'Bạn có muốn phê duyệt kết quả kiểm tra này không?',
    alertSavedChk: 'Hoàn thành kiểm tra và đã trình phê duyệt.',
    
    chkTitleIncoming: '[IQC] Danh sách kiểm tra Tiêu chuẩn & AI',
    chkTitleInProcess: '[PQC] Danh sách kiểm tra Tiêu chuẩn & AI',
    chkTitleFinal: '[FQC] Danh sách kiểm tra Tiêu chuẩn & AI',
    chkItemPass: 'Tốt', chkItemFail: 'Lỗi', btnSubmitChecklist: 'Trình Phê duyệt',
    
    chkInc1: '[STD] Khớp với Phiếu giao hàng & Chứng nhận', chkInc2: '[STD] Kiểm tra ngoại quan xước/vỡ', chkInc3: '[STD] Kiểm tra kích thước lấy mẫu',
    chkPro1: '[STD] Kiểm tra kích thước & dung sai CNC', chkPro2: '[STD] Kiểm tra độ nhám bề mặt', chkPro3: '[STD] Khớp với thông số bản vẽ',
    chkFin1: '[STD] Lắp ráp cuối & kiểm tra ngoại quan', chkFin2: '[STD] Bật nguồn & kiểm tra chức năng', chkFin3: '[STD] Kiểm tra phụ kiện & tài liệu đi kèm',

    chkAiInc: '[IUES AI] Lỗi thường gặp 3 tháng qua: Tập trung vào oxy hóa vi mô bề mặt (rỉ sét).',
    chkAiPro: '[IUES AI] Dữ liệu mòn dao cụ: Tập trung vào độ tròn/đường kính trong của lỗ.',
    chkAiFin: '[IUES AI] Dữ liệu VOC: Kiểm tra chéo xem có kèm hướng dẫn đa ngôn ngữ (VN) không.',

    modalNewTitle: 'Đăng ký Kiểm tra Mới', modalEditTitle: 'Sửa Thông tin Kiểm tra',
    lblDate: 'Ngày', lblType: 'Chọn Loại Kiểm tra', lblMethod: 'Phương pháp (Tự động)',
    lblVendor: 'Nhà cung cấp', lblScore: 'Điểm',
    lblItemCode: 'Mã Mặt hàng', lblItemName: 'Tên Mặt hàng', lblLotNo: 'Số LOT', lblInspectorSelect: 'Chọn Người KT',
    btnCancel: 'Hủy bỏ', btnSaveNew: 'Lưu', btnSaveEdit: 'Lưu thay đổi',
    alertMissing: 'Vui lòng điền vào tất cả các trường bắt buộc.', 
    alertSavedNew: 'Đã đăng ký mục tiêu kiểm tra mới thành công.', alertEdited: 'Đã cập nhật thông tin.',
    msgAutoMethod: '💡 Điểm >= 90 chỉ định [Lấy mẫu], ngược lại chỉ định [Toàn bộ 100%].'
  }
};

type InspectType = 'INCOMING' | 'IN_PROCESS' | 'FINAL';
type InspectMethod = 'SAMPLING' | 'FULL';
type InspectResult = 'PASS' | 'FAIL' | 'PENDING';
type ApprovalStatus = 'NONE' | 'PENDING' | 'APPROVED';
type NcrStatus = 'NONE' | 'ISSUED' | 'RESOLVED';
type FilterStatus = 'All' | 'PENDING';

interface QualityRecord {
  id: string;
  date: string;
  type: InspectType;
  method: InspectMethod;
  vendorName: string;
  vendorScore: number;
  itemCode: string;
  itemName: string;
  lotNo: string;
  inspector: string;
  result: InspectResult;
  approvalStatus: ApprovalStatus;
  ncrStatus: NcrStatus;
}

// 💡 협력사 명단 및 평가 점수 (점수에 따라 검사 방법 결정)
const vendorList = [
  { id: 'V1', name: '(주)에이플러스', score: 95 }, // 우수 (SAMPLING)
  { id: 'V2', name: '현대파츠', score: 85 },     // 일반 (FULL)
  { id: 'V3', name: 'Vina CNC', score: 92 },    // 우수 (SAMPLING)
  { id: 'V4', name: '알파정밀', score: 68 },     // 경고 (FULL)
  { id: 'V5', name: '자체생산(사내)', score: 100 } // 사내 (SAMPLING)
];

const inspectorList = ['김품질 대리', '이수석 책임', '박검사 사원', '최반장', '정입고 주임', '미정'];

const initialData: QualityRecord[] = [
  { id: 'QA-2606-001', date: '2026-06-01', type: 'INCOMING', method: 'SAMPLING', vendorName: '(주)에이플러스', vendorScore: 95, itemCode: 'RAW-AL-099', itemName: '특수합금 프레임 원자재', lotNo: 'LOT-IN-0601', inspector: '정입고 주임', result: 'PENDING', approvalStatus: 'NONE', ncrStatus: 'NONE' },
  { id: 'QA-2605-088', date: '2026-05-30', type: 'IN_PROCESS', method: 'FULL', vendorName: '자체생산(사내)', vendorScore: 100, itemCode: 'CNC-MTR-BRK', itemName: '모터 브라켓 (CNC 가공완료)', lotNo: 'LOT-CNC-530', inspector: '이수석 책임', result: 'PASS', approvalStatus: 'PENDING', ncrStatus: 'NONE' },
  { id: 'QA-2605-089', date: '2026-05-31', type: 'FINAL', method: 'SAMPLING', vendorName: '자체생산(사내)', vendorScore: 100, itemCode: 'FG-CTRL-01', itemName: '제어반 컨트롤러 (포장대기)', lotNo: 'LOT-FG-101', inspector: '박검사 사원', result: 'FAIL', approvalStatus: 'APPROVED', ncrStatus: 'ISSUED' },
  { id: 'QA-2605-090', date: '2026-05-31', type: 'INCOMING', method: 'FULL', vendorName: '알파정밀', vendorScore: 68, itemCode: 'PRT-SUB-05', itemName: '서브 하우징 부품', lotNo: 'LOT-IN-0530', inspector: '미정', result: 'PENDING', approvalStatus: 'NONE', ncrStatus: 'NONE' },
];

export default function QualityNcrManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('All');
  const [records, setRecords] = useState<QualityRecord[]>(initialData);

  // 신규 등록 모달 State
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newInspect, setNewInspect] = useState({
    date: new Date().toISOString().split('T')[0],
    type: 'INCOMING' as InspectType,
    method: 'SAMPLING' as InspectMethod,
    vendorName: vendorList[0].name,
    vendorScore: vendorList[0].score,
    itemCode: '',
    itemName: '',
    lotNo: '',
    inspector: inspectorList[0] 
  });

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editInspect, setEditInspect] = useState<QualityRecord | null>(null);

  const [checklistRecord, setChecklistRecord] = useState<QualityRecord | null>(null);
  const [checklistResults, setChecklistResults] = useState<boolean[]>([true, true, true, true]); // 3개 기본 + 1개 AI 항목

  const filteredData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.lotNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.vendorName.toLowerCase().includes(searchTerm.toLowerCase());
      let matchFilter = true;
      if (filterStatus === 'PENDING') matchFilter = item.result === 'PENDING' || item.approvalStatus === 'PENDING';
      
      return matchSearch && matchFilter;
    });
  }, [searchTerm, filterStatus, records]);

  const stats = useMemo(() => {
    const total = records.length;
    const pendingApprv = records.filter(r => r.approvalStatus === 'PENDING').length;
    const approvedPass = records.filter(r => r.result === 'PASS' && r.approvalStatus === 'APPROVED').length;
    const completed = records.filter(r => r.approvalStatus === 'APPROVED').length;
    const passRate = completed > 0 ? ((approvedPass / completed) * 100).toFixed(1) : '0.0';
    const openNcr = records.filter(r => r.ncrStatus === 'ISSUED').length;
    return { total, pendingApprv, passRate, openNcr };
  }, [records]);

  // 💡 협력사 선택 시 평가 점수에 따른 검사 방법 자동 지정 로직
  const handleVendorChange = (vendorName: string, isEdit: boolean = false) => {
    const vendor = vendorList.find(v => v.name === vendorName);
    const score = vendor ? vendor.score : 0;
    
    if (isEdit && editInspect) {
      let method = editInspect.method;
      if (editInspect.type === 'INCOMING') method = score >= 90 ? 'SAMPLING' : 'FULL';
      setEditInspect({ ...editInspect, vendorName, vendorScore: score, method });
    } else {
      let method = newInspect.method;
      if (newInspect.type === 'INCOMING') method = score >= 90 ? 'SAMPLING' : 'FULL';
      setNewInspect({ ...newInspect, vendorName, vendorScore: score, method });
    }
  };

  const handleTypeChange = (type: InspectType, isEdit: boolean = false) => {
    if (isEdit && editInspect) {
      let method = editInspect.method;
      if (type === 'INCOMING') method = editInspect.vendorScore >= 90 ? 'SAMPLING' : 'FULL';
      setEditInspect({ ...editInspect, type, method });
    } else {
      let method = newInspect.method;
      if (type === 'INCOMING') method = newInspect.vendorScore >= 90 ? 'SAMPLING' : 'FULL';
      setNewInspect({ ...newInspect, type, method });
    }
  };

  const handleSaveNewInspect = () => {
    if (!newInspect.itemCode || !newInspect.itemName || !newInspect.lotNo || !newInspect.inspector) {
      alert(t.alertMissing);
      return;
    }
    const newId = `QA-${new Date().getFullYear().toString().slice(-2)}06-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    const newRecord: QualityRecord = {
      id: newId, date: newInspect.date, type: newInspect.type, method: newInspect.method,
      vendorName: newInspect.vendorName, vendorScore: newInspect.vendorScore,
      itemCode: newInspect.itemCode, itemName: newInspect.itemName, lotNo: newInspect.lotNo,
      inspector: newInspect.inspector, result: 'PENDING', approvalStatus: 'NONE', ncrStatus: 'NONE'
    };
    setRecords([newRecord, ...records]);
    setIsNewModalOpen(false);
    alert(t.alertSavedNew);
    setNewInspect({ date: new Date().toISOString().split('T')[0], type: 'INCOMING', method: 'SAMPLING', vendorName: vendorList[0].name, vendorScore: vendorList[0].score, itemCode: '', itemName: '', lotNo: '', inspector: inspectorList[0] });
  };

  const handleOpenEdit = (record: QualityRecord) => {
    setEditInspect({ ...record });
    setIsEditModalOpen(true);
  };

  const handleSaveEditInspect = () => {
    if (!editInspect || !editInspect.itemCode || !editInspect.itemName || !editInspect.lotNo) {
      alert(t.alertMissing); return;
    }
    setRecords(records.map(r => r.id === editInspect.id ? editInspect : r));
    setIsEditModalOpen(false);
    setEditInspect(null);
    alert(t.alertEdited);
  };

  // 💡 체크리스트 핸들러
  const handleOpenChecklist = (record: QualityRecord) => {
    setChecklistRecord(record);
    setChecklistResults([true, true, true, true]); // 4개 항목 모두 Pass 기본값
  };

  const handleSubmitChecklist = () => {
    if (!checklistRecord) return;
    const isPass = checklistResults.every(res => res === true);
    setRecords(records.map(r => r.id === checklistRecord.id ? { 
      ...r, result: isPass ? 'PASS' : 'FAIL', approvalStatus: 'PENDING' 
    } : r));
    setChecklistRecord(null);
    alert(t.alertSavedChk);
  };

  const handleApprove = (id: string) => {
    if (window.confirm(t.alertApprove)) setRecords(records.map(r => r.id === id ? { ...r, approvalStatus: 'APPROVED' } : r));
  };
  const handleIssueNcr = (id: string) => setRecords(records.map(r => r.id === id ? { ...r, ncrStatus: 'ISSUED' } : r));
  const handleResolveNcr = (id: string) => setRecords(records.map(r => r.id === id ? { ...r, ncrStatus: 'RESOLVED' } : r));

  const handleExport = async () => {
    let csvContent = '\uFEFF검사번호,일자,검사구분,검사방법,협력사,협력사점수,품목코드,품목명,LOT번호,검사자,결과,결재상태,NCR상태\n';
    filteredData.forEach(r => {
      csvContent += `"${r.id}","${r.date}","${getTypeUI(r.type, r.method).typeLabel}","${getTypeUI(r.type, r.method).methodLabel}","${r.vendorName}","${r.vendorScore}","${r.itemCode}","${r.itemName}","${r.lotNo}","${r.inspector}","${r.result}","${r.approvalStatus}","${r.ncrStatus}"\n`;
    });
    const exportFileName = `Quality_Inspection_${new Date().toISOString().split('T')[0]}.csv`;
    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({ suggestedName: exportFileName, types: [{ description: 'Excel (CSV)', accept: { 'text/csv': ['.csv'] } }] });
        const writable = await handle.createWritable(); await writable.write(csvContent); await writable.close();
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = exportFileName; link.click();
      }
    } catch (err: any) { if (err.name !== 'AbortError') console.error('Export failed:', err); }
  };

  const getTypeUI = (type: InspectType, method: InspectMethod) => {
    let typeLabel = '';
    if (type === 'INCOMING') typeLabel = t.typeIncoming;
    if (type === 'IN_PROCESS') typeLabel = t.typeInProcess;
    if (type === 'FINAL') typeLabel = t.typeFinal;
    const methodLabel = method === 'SAMPLING' ? t.methodSampling : t.methodFull;
    return { typeLabel, methodLabel };
  };

  const getResultUI = (result: InspectResult, approval: ApprovalStatus) => {
    if (result === 'PENDING') return { bg: 'bg-slate-100', text: 'text-slate-500', border: 'border-slate-200', icon: Clock, label: t.resPending, apprv: t.apprvNone };
    const isPass = result === 'PASS';
    const bg = isPass ? 'bg-emerald-50' : 'bg-rose-50';
    const text = isPass ? 'text-emerald-700' : 'text-rose-700';
    const border = isPass ? 'border-emerald-200' : 'border-rose-200';
    const icon = isPass ? CheckCircle : XCircle;
    const label = isPass ? t.resPass : t.resFail;
    let apprv = '';
    if (approval === 'PENDING') apprv = t.apprvPending;
    if (approval === 'APPROVED') apprv = t.apprvDone;
    return { bg, text, border, icon, label, apprv, isPass };
  };

  // 체크리스트 항목 생성 (AI 추천 포함)
  const getChecklistItems = (type: InspectType) => {
    let std = [];
    let ai = '';
    if (type === 'INCOMING') { std = [t.chkInc1, t.chkInc2, t.chkInc3]; ai = t.chkAiInc; }
    else if (type === 'IN_PROCESS') { std = [t.chkPro1, t.chkPro2, t.chkPro3]; ai = t.chkAiPro; }
    else { std = [t.chkFin1, t.chkFin2, t.chkFin3]; ai = t.chkAiFin; }
    
    return [
      { label: std[0], isAi: false },
      { label: std[1], isAi: false },
      { label: std[2], isAi: false },
      { label: ai, isAi: true }
    ];
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800 print:bg-white print:p-0 print:m-0">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><ShieldCheck size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <FilePlus size={16}/> {t.btnNewInspect}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><CheckSquare size={14} className="text-slate-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.total} <span className="text-base font-bold text-slate-500">건</span></p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-amber-600 flex items-center gap-1.5 mb-2 relative z-10"><Stamp size={14}/> {t.kpiPendingApprv}</p>
          <p className="text-3xl font-black text-amber-700 relative z-10">{stats.pendingApprv} <span className="text-base font-bold text-amber-500">건</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Activity size={14} className="text-emerald-500"/> {t.kpiPassRate}</p>
          <p className="text-3xl font-black text-slate-800">{stats.passRate} <span className="text-base font-bold text-slate-500">%</span></p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-rose-600 flex items-center gap-1.5 mb-2 relative z-10"><AlertOctagon size={14}/> {t.kpiOpenNcr}</p>
          <p className="text-3xl font-black text-rose-700 relative z-10">{stats.openNcr} <span className="text-base font-bold text-rose-500">건</span></p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-10">
          <div className="relative w-full sm:w-96">
            <input 
              type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
          
          <div className="relative">
            <select 
              value={filterStatus} onChange={e => setFilterStatus(e.target.value as FilterStatus)}
              className="appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="All">{t.filterAll}</option>
              <option value="PENDING">{t.filterPending}</option>
            </select>
            <Filter size={14} className="absolute left-3.5 top-3.5 text-slate-400 pointer-events-none"/>
          </div>
        </div>

        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1300px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colInspectId}</th>
                <th className="p-4 w-28 text-center">{t.colType}</th>
                <th className="p-4 w-28 text-center">{t.colMethod}</th>
                <th className="p-4">{t.colItem}</th>
                <th className="p-4 w-32">{t.colInspector}</th>
                <th className="p-4 text-center w-36">{t.colResult}</th>
                <th className="p-4 text-center w-32">{t.colNcrStatus}</th>
                <th className="p-4 text-center pr-6 w-[280px]">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((record) => {
                const typeInfo = getTypeUI(record.type, record.method);
                const resUi = getResultUI(record.result, record.approvalStatus);
                const ResIcon = resUi.icon;

                return (
                  <tr key={record.id} className="transition-colors hover:bg-slate-50">
                    <td className="p-4 pl-6">
                      <p className="font-black text-indigo-600">{record.id}</p>
                      <p className="text-xs font-bold text-slate-500 mt-1">{record.date}</p>
                    </td>

                    <td className="p-4 text-center">
                      <span className={`inline-block px-2.5 py-1 text-[10px] font-black rounded-md
                        ${record.type === 'INCOMING' ? 'bg-blue-100 text-blue-700' : record.type === 'IN_PROCESS' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'}`}>
                        {typeInfo.typeLabel}
                      </span>
                    </td>
                    
                    <td className="p-4 text-center">
                      <span className="text-[11px] font-bold text-slate-600 tracking-wider">
                        {typeInfo.methodLabel}
                      </span>
                    </td>
                    
                    <td className="p-4">
                      <p className="font-black text-slate-900">{record.itemName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-bold text-slate-400 tracking-wider">{record.itemCode}</span>
                        <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">{record.lotNo}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-[10px] font-bold text-slate-500">
                        <Building2 size={10} className="text-slate-400"/>
                        <span className={record.vendorScore < 90 ? 'text-rose-500' : ''}>
                          {record.vendorName} ({record.vendorScore}점)
                        </span>
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <span className="text-sm font-bold text-slate-700">{record.inspector}</span>
                    </td>

                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center gap-1.5">
                        <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black tracking-wider border w-24 shadow-sm ${resUi.bg} ${resUi.text} ${resUi.border}`}>
                          <ResIcon size={12}/> {resUi.label}
                        </span>
                        {record.result !== 'PENDING' && (
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded ${record.approvalStatus === 'PENDING' ? 'bg-amber-100 text-amber-700 animate-pulse' : 'bg-slate-100 text-slate-400'}`}>
                            {resUi.apprv}
                          </span>
                        )}
                      </div>
                    </td>
                    
                    <td className="p-4 text-center">
                      {record.ncrStatus === 'ISSUED' && <span className="px-2.5 py-1 bg-rose-100 text-rose-700 text-[10px] font-black rounded animate-pulse">{t.ncrIssued}</span>}
                      {record.ncrStatus === 'RESOLVED' && <span className="px-2.5 py-1 bg-slate-100 text-slate-500 text-[10px] font-black rounded">{t.ncrResolved}</span>}
                      {record.ncrStatus === 'NONE' && <span className="text-slate-400 text-xs">-</span>}
                    </td>

                    <td className="p-4 text-center pr-6">
                      <div className="flex flex-wrap gap-2 justify-center">
                        <button onClick={() => handleOpenEdit(record)} className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-[11px] font-black shadow-sm transition-colors">
                          <Edit size={12}/> {t.btnEdit}
                        </button>

                        {record.result === 'PENDING' && (
                          <button onClick={() => handleOpenChecklist(record)} className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors">
                            <ListChecks size={12}/> {t.btnDoInspect}
                          </button>
                        )}
                        
                        {record.approvalStatus === 'PENDING' && (
                          <button onClick={() => handleApprove(record.id)} className="flex items-center gap-1 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors">
                            <Stamp size={12}/> {t.btnApprove}
                          </button>
                        )}

                        {record.approvalStatus === 'APPROVED' && record.result === 'FAIL' && record.ncrStatus === 'NONE' && (
                          <button onClick={() => handleIssueNcr(record.id)} className="flex items-center gap-1 px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors">
                            <AlertTriangle size={12}/> {t.btnIssueNcr}
                          </button>
                        )}
                        
                        {record.ncrStatus === 'ISSUED' && (
                          <button onClick={() => handleResolveNcr(record.id)} className="flex items-center gap-1 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-[11px] font-black shadow-sm transition-colors">
                            <Play size={12}/> {t.btnResolveNcr}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-16 text-center">
                    <p className="font-black text-lg text-slate-400">데이터가 없습니다.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 신규 검사 등록 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:hidden p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FilePlus size={20} className="text-indigo-300"/>
                <h2 className="text-lg font-black">{t.modalNewTitle}</h2>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors">
                <X size={20} className="text-indigo-200 hover:text-white"/>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5 bg-slate-50 overflow-y-auto max-h-[70vh]">
              
              {/* 협력사 선택 (평가점수 연동) */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblVendor}</label>
                <div className="flex gap-2">
                  <select 
                    value={newInspect.vendorName} 
                    onChange={e => handleVendorChange(e.target.value, false)}
                    className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    {vendorList.map(v => <option key={v.id} value={v.name}>{v.name}</option>)}
                  </select>
                  <div className="px-4 py-2 bg-slate-200 rounded-lg text-sm font-black text-slate-700 flex items-center gap-1">
                    {newInspect.vendorScore}점
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-slate-600">{t.lblType}</label>
                <div className="flex gap-2">
                  {(['INCOMING', 'IN_PROCESS', 'FINAL'] as InspectType[]).map(tType => (
                    <button 
                      key={tType} onClick={() => handleTypeChange(tType, false)}
                      className={`flex-1 py-2.5 rounded-lg text-xs font-black transition-colors border ${newInspect.type === tType ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-500 border-slate-300 hover:bg-slate-50'}`}
                    >
                      {tType === 'INCOMING' ? t.typeIncoming : tType === 'IN_PROCESS' ? t.typeInProcess : t.typeFinal}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-slate-600 flex justify-between">
                  {t.lblMethod}
                  {newInspect.type === 'INCOMING' && <span className="text-indigo-500 font-bold">{t.msgAutoMethod}</span>}
                </label>
                <div className="flex gap-2">
                  {(['SAMPLING', 'FULL'] as InspectMethod[]).map(mType => (
                    <button 
                      key={mType} 
                      onClick={() => setNewInspect({...newInspect, method: mType})}
                      disabled={newInspect.type === 'INCOMING'} // 수입검사 시 강제 지정
                      className={`flex-1 py-2.5 rounded-lg text-xs font-black transition-colors border ${newInspect.method === mType ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-500 border-slate-300 hover:bg-slate-50'} ${newInspect.type === 'INCOMING' && newInspect.method !== mType ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {mType === 'SAMPLING' ? t.methodSampling : t.methodFull}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblDate}</label>
                  <input type="date" value={newInspect.date} onChange={e => setNewInspect({...newInspect, date: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblItemCode}</label>
                  <input type="text" placeholder="예: RAW-AL-099" value={newInspect.itemCode} onChange={e => setNewInspect({...newInspect, itemCode: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblLotNo}</label>
                  <input type="text" placeholder="예: LOT-IN-0601" value={newInspect.lotNo} onChange={e => setNewInspect({...newInspect, lotNo: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblItemName}</label>
                  <input type="text" placeholder="예: 특수합금 프레임 원자재" value={newInspect.itemName} onChange={e => setNewInspect({...newInspect, itemName: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblInspectorSelect}</label>
                  <select value={newInspect.inspector} onChange={e => setNewInspect({...newInspect, inspector: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 cursor-pointer">
                    <option value="" disabled>{t.lblInspectorSelect}</option>
                    {inspectorList.map(name => (<option key={name} value={name}>{name}</option>))}
                  </select>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSaveNewInspect} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2"><CheckCircle size={16}/> {t.btnSaveNew}</button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 정보 수정 모달 (Edit Modal) */}
      {isEditModalOpen && editInspect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:hidden p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Edit size={20} className="text-slate-300"/>
                <h2 className="text-lg font-black">{t.modalEditTitle}</h2>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors">
                <X size={20} className="text-slate-300 hover:text-white"/>
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5 bg-slate-50 overflow-y-auto max-h-[70vh]">
              
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblVendor}</label>
                <div className="flex gap-2">
                  <select 
                    value={editInspect.vendorName} 
                    onChange={e => handleVendorChange(e.target.value, true)}
                    className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    {vendorList.map(v => <option key={v.id} value={v.name}>{v.name}</option>)}
                  </select>
                  <div className="px-4 py-2 bg-slate-200 rounded-lg text-sm font-black text-slate-700 flex items-center gap-1">
                    {editInspect.vendorScore}점
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-slate-600">{t.lblType}</label>
                <div className="flex gap-2">
                  {(['INCOMING', 'IN_PROCESS', 'FINAL'] as InspectType[]).map(tType => (
                    <button 
                      key={tType} onClick={() => handleTypeChange(tType, true)}
                      className={`flex-1 py-2.5 rounded-lg text-xs font-black transition-colors border ${editInspect.type === tType ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-500 border-slate-300 hover:bg-slate-50'}`}
                    >
                      {tType === 'INCOMING' ? t.typeIncoming : tType === 'IN_PROCESS' ? t.typeInProcess : t.typeFinal}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-black text-slate-600 flex justify-between">
                  {t.lblMethod}
                  {editInspect.type === 'INCOMING' && <span className="text-indigo-500 font-bold">{t.msgAutoMethod}</span>}
                </label>
                <div className="flex gap-2">
                  {(['SAMPLING', 'FULL'] as InspectMethod[]).map(mType => (
                    <button 
                      key={mType} onClick={() => setEditInspect({...editInspect, method: mType})}
                      disabled={editInspect.type === 'INCOMING'}
                      className={`flex-1 py-2.5 rounded-lg text-xs font-black transition-colors border ${editInspect.method === mType ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-500 border-slate-300 hover:bg-slate-50'} ${editInspect.type === 'INCOMING' && editInspect.method !== mType ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {mType === 'SAMPLING' ? t.methodSampling : t.methodFull}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblDate}</label>
                  <input type="date" value={editInspect.date} onChange={e => setEditInspect({...editInspect, date: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblItemCode}</label>
                  <input type="text" value={editInspect.itemCode} onChange={e => setEditInspect({...editInspect, itemCode: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblLotNo}</label>
                  <input type="text" value={editInspect.lotNo} onChange={e => setEditInspect({...editInspect, lotNo: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblItemName}</label>
                  <input type="text" value={editInspect.itemName} onChange={e => setEditInspect({...editInspect, itemName: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500" />
                </div>
                
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label className="text-xs font-black text-slate-600">{t.lblInspectorSelect}</label>
                  <select value={editInspect.inspector} onChange={e => setEditInspect({...editInspect, inspector: e.target.value})} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 cursor-pointer">
                    <option value="" disabled>{t.lblInspectorSelect}</option>
                    {inspectorList.map(name => (<option key={name} value={name}>{name}</option>))}
                  </select>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsEditModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSaveEditInspect} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2"><CheckCircle size={16}/> {t.btnSaveEdit}</button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 체크리스트 진행 모달 (AI 학습 데이터 연동) */}
      {checklistRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 print:hidden">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ListChecks size={20} className="text-indigo-300"/>
                <h2 className="text-lg font-black">
                  {checklistRecord.type === 'INCOMING' && t.chkTitleIncoming}
                  {checklistRecord.type === 'IN_PROCESS' && t.chkTitleInProcess}
                  {checklistRecord.type === 'FINAL' && t.chkTitleFinal}
                </h2>
              </div>
              <button onClick={() => setChecklistRecord(null)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors">
                <X size={20} className="text-indigo-200 hover:text-white"/>
              </button>
            </div>

            <div className="p-6 bg-slate-50 border-b border-slate-200 flex flex-col gap-2">
              <p className="font-black text-slate-800 text-lg">{checklistRecord.itemName}</p>
              <p className="text-sm font-bold text-slate-500">LOT: {checklistRecord.lotNo} / {getTypeUI(checklistRecord.type, checklistRecord.method).methodLabel}</p>
            </div>

            <div className="p-6 flex flex-col gap-4 bg-white overflow-y-auto max-h-[50vh]">
              {getChecklistItems(checklistRecord.type).map((item, idx) => (
                <div key={idx} className={`flex justify-between items-center p-4 border rounded-xl transition-colors ${item.isAi ? 'bg-indigo-50 border-indigo-200' : 'bg-slate-50 border-slate-200 hover:border-slate-300'}`}>
                  <span className={`font-black flex items-start gap-2 ${item.isAi ? 'text-indigo-800' : 'text-slate-700'}`}>
                    {item.isAi ? <Sparkles size={16} className="text-indigo-500 mt-0.5 shrink-0"/> : <span className="mt-0.5 shrink-0">{idx + 1}.</span>}
                    {item.label}
                  </span>
                  <div className="flex gap-2 shrink-0 ml-4">
                    <button onClick={() => setChecklistResults(prev => { const n = [...prev]; n[idx] = true; return n; })} className={`px-4 py-2 rounded-lg text-xs font-black transition-colors ${checklistResults[idx] === true ? 'bg-emerald-500 text-white shadow-md' : 'bg-white border border-slate-300 text-slate-500 hover:bg-slate-100'}`}>
                      {t.chkItemPass}
                    </button>
                    <button onClick={() => setChecklistResults(prev => { const n = [...prev]; n[idx] = false; return n; })} className={`px-4 py-2 rounded-lg text-xs font-black transition-colors ${checklistResults[idx] === false ? 'bg-rose-500 text-white shadow-md' : 'bg-white border border-slate-300 text-slate-500 hover:bg-slate-100'}`}>
                      {t.chkItemFail}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-100 px-6 py-4 border-t border-slate-200 flex justify-end gap-3 shrink-0">
              <button onClick={() => setChecklistRecord(null)} className="px-6 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSubmitChecklist} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center gap-2"><FileSignature size={16}/> {t.btnSubmitChecklist}</button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}