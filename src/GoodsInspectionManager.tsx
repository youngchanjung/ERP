import React, { useState, useMemo } from 'react';
import { 
  ClipboardCheck, Search, Download, Filter, Plus, 
  CheckCircle, XCircle, Clock, Save, Eye, 
  Calendar, Building2, Box, Trash2, Send, CheckCheck, X, 
  UploadCloud, Paperclip, File as FileIcon, AlertTriangle
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '물품검수조서 (Goods Inspection)', desc: '입고된 물품 및 장비에 대한 규격, 수량, 불량 여부를 검수하고 결과를 기록합니다.',
    searchPlaceholder: '문서 번호, 협력사, 품명 검색',
    btnExport: '목록 다운로드', btnNewRequest: '신규 검수 요청',
    
    kpiTotal: '전체 검수 요청', kpiPending: '검수 대기/진행 중', 
    kpiPassed: '검수 합격 (완료)', kpiFailed: '부적합/반려',
    
    colDocNo: '문서 번호', colVendor: '협력사 (공급처)', colItems: '검수 대상 품목', 
    colDate: '요청/검수일', colInspector: '검수자', colStatus: '검수 상태', colAction: '관리',
    
    statusPending: '검수 대기', statusCompleted: '검수 완료 (합격)', statusRejected: '부적합 (반려)',
    filterAll: '모든 상태',
    
    btnView: '상세 보기', btnProcess: '검수 진행',
    
    // Modal - New Request
    modalNewTitle: '신규 물품 검수 요청',
    lblVendor: '협력사 (공급처)', lblPoNo: '발주/계약 번호', lblDate: '입고(요청) 일자',
    lblNote: '특이사항 및 요청 비고',
    secItems: '검수 대상 품목 목록', btnAddItem: '품목 추가',
    colItemName: '품명', colSpec: '규격/사양', colReqQty: '입고(요청) 수량',
    
    // Modal - Process/View
    modalViewTitle: '물품 검수조서 상세 및 판정',
    lblInspector: '검수 담당자', btnComplete: '검수 완료 (합격)', btnReject: '부적합 판정 (반려)',
    colPassQty: '합격 수량', colFailQty: '불합격 수량', colDefect: '불합격 사유 (불량 유형)',
    
    lblAttachments: '검수 증빙 파일 (사진, 성적서 등)', btnAddFile: '파일 추가', msgNoFiles: '첨부된 증빙 자료가 없습니다.',
    
    btnCancel: '취소', btnSave: '저장', btnSubmit: '요청 등록',
    
    alertMissing: '협력사, 발주번호 및 최소 1개 이상의 품목을 입력해 주세요.',
    alertQtyError: '합격 수량과 불합격 수량의 합이 요청 수량과 일치해야 합니다.',
    alertSubmitted: '검수 요청이 정상적으로 등록되었습니다.',
    alertCompleted: '검수가 완료되어 합격 처리되었습니다.',
    alertRejected: '해당 물품이 부적합 판정(반려) 되었습니다.'
  },
  EN: { 
    title: 'Goods Inspection Report', desc: 'Inspect received goods and equipment for specs, quantities, and defects, and record the results.',
    searchPlaceholder: 'Search doc no, vendor, item name',
    btnExport: 'Export List', btnNewRequest: 'New Request',
    
    kpiTotal: 'Total Requests', kpiPending: 'Pending Inspection', 
    kpiPassed: 'Passed (Completed)', kpiFailed: 'Failed/Rejected',
    
    colDocNo: 'Doc No.', colVendor: 'Vendor', colItems: 'Inspection Items', 
    colDate: 'Date', colInspector: 'Inspector', colStatus: 'Status', colAction: 'Actions',
    
    statusPending: 'Pending', statusCompleted: 'Passed', statusRejected: 'Failed',
    filterAll: 'All Statuses',
    
    btnView: 'View Details', btnProcess: 'Inspect',
    
    modalNewTitle: 'New Inspection Request',
    lblVendor: 'Vendor', lblPoNo: 'PO / Contract No.', lblDate: 'Received Date',
    lblNote: 'Remarks / Notes',
    secItems: 'Items to Inspect', btnAddItem: 'Add Item',
    colItemName: 'Item Name', colSpec: 'Specification', colReqQty: 'Req. Qty',
    
    modalViewTitle: 'Inspection Details & Result',
    lblInspector: 'Inspector', btnComplete: 'Complete (Pass)', btnReject: 'Reject (Fail)',
    colPassQty: 'Pass Qty', colFailQty: 'Fail Qty', colDefect: 'Defect Reason',
    
    lblAttachments: 'Evidences (Photos, Reports)', btnAddFile: 'Add File', msgNoFiles: 'No attachments.',
    
    btnCancel: 'Cancel', btnSave: 'Save', btnSubmit: 'Submit Request',
    
    alertMissing: 'Please enter vendor, PO no, and at least one item.',
    alertQtyError: 'Sum of pass and fail quantities must equal requested quantity.',
    alertSubmitted: 'Inspection request submitted successfully.',
    alertCompleted: 'Inspection completed and passed.',
    alertRejected: 'Items have been rejected due to defects.'
  },
  VN: { 
    title: 'Biên bản Kiểm tra Hàng hóa', desc: 'Kiểm tra hàng hóa nhập kho về quy cách, số lượng, lỗi và ghi lại kết quả.',
    searchPlaceholder: 'Tìm số tài liệu, nhà cung cấp, tên hàng',
    btnExport: 'Xuất Danh sách', btnNewRequest: 'Yêu cầu Mới',
    
    kpiTotal: 'Tổng Yêu cầu', kpiPending: 'Chờ Kiểm tra', 
    kpiPassed: 'Đạt (Hoàn thành)', kpiFailed: 'Không đạt/Từ chối',
    
    colDocNo: 'Số Tài liệu', colVendor: 'Nhà cung cấp', colItems: 'Hàng hóa Kiểm tra', 
    colDate: 'Ngày', colInspector: 'Người kiểm tra', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusPending: 'Chờ xử lý', statusCompleted: 'Đã đạt', statusRejected: 'Không đạt',
    filterAll: 'Tất cả trạng thái',
    
    btnView: 'Xem chi tiết', btnProcess: 'Kiểm tra',
    
    modalNewTitle: 'Yêu cầu Kiểm tra Mới',
    lblVendor: 'Nhà cung cấp', lblPoNo: 'Số PO / Hợp đồng', lblDate: 'Ngày nhận',
    lblNote: 'Ghi chú',
    secItems: 'Danh sách Hàng hóa', btnAddItem: 'Thêm Hàng',
    colItemName: 'Tên hàng', colSpec: 'Quy cách', colReqQty: 'SL Yêu cầu',
    
    modalViewTitle: 'Chi tiết & Kết quả Kiểm tra',
    lblInspector: 'Người kiểm tra', btnComplete: 'Hoàn thành (Đạt)', btnReject: 'Từ chối (Lỗi)',
    colPassQty: 'SL Đạt', colFailQty: 'SL Lỗi', colDefect: 'Lý do Lỗi',
    
    lblAttachments: 'Bằng chứng (Ảnh, Báo cáo)', btnAddFile: 'Thêm tệp', msgNoFiles: 'Không có tệp đính kèm.',
    
    btnCancel: 'Hủy bỏ', btnSave: 'Lưu', btnSubmit: 'Gửi Yêu cầu',
    
    alertMissing: 'Vui lòng nhập nhà cung cấp, số PO và ít nhất một mặt hàng.',
    alertQtyError: 'Tổng SL đạt và lỗi phải bằng SL yêu cầu.',
    alertSubmitted: 'Đã gửi yêu cầu kiểm tra thành công.',
    alertCompleted: 'Kiểm tra hoàn tất và đạt tiêu chuẩn.',
    alertRejected: 'Hàng hóa bị từ chối do lỗi.'
  }
};

type InspStatus = 'PENDING' | 'COMPLETED' | 'REJECTED';

interface InspectedItem {
  id: string;
  itemName: string;
  spec: string;
  reqQty: number;
  passQty: number;
  failQty: number;
  defectReason: string;
}

interface Attachment {
  id: string;
  name: string;
  size: number;
}

interface InspectionReport {
  id: string;
  docNo: string;
  poNo: string;
  vendor: string;
  date: string;
  inspector: string;
  status: InspStatus;
  items: InspectedItem[];
  attachments: Attachment[];
  note: string;
}

const initialData: InspectionReport[] = [
  {
    id: 'IR-001', docNo: 'INSP-2606-088', poNo: 'PO-2605-120', vendor: '(주)알파테크',
    date: '2026-06-03', inspector: '박품질 과장', status: 'PENDING', note: '신규 센서 모듈 초도품 입고 건. 전수 검사 요망.',
    items: [
      { id: 'I1', itemName: '초정밀 압력 센서 (P-100)', spec: '100kPa, 5V', reqQty: 50, passQty: 0, failQty: 0, defectReason: '' },
      { id: 'I2', itemName: '센서 하우징 브라켓', spec: 'AL6061, M4', reqQty: 50, passQty: 0, failQty: 0, defectReason: '' }
    ],
    attachments: [
      { id: 'A1', name: '알파테크_출하검사성적서.pdf', size: 1048576 * 1.2 }
    ]
  },
  {
    id: 'IR-002', docNo: 'INSP-2606-050', poNo: 'PO-2605-095', vendor: 'Vina Manufacturing',
    date: '2026-06-01', inspector: '이검수 대리', status: 'COMPLETED', note: '정기 양산 부품 입고.',
    items: [
      { id: 'I3', itemName: '메인 컨트롤 보드 (PCB-A1)', spec: 'Rev 2.1', reqQty: 200, passQty: 200, failQty: 0, defectReason: '' }
    ],
    attachments: []
  },
  {
    id: 'IR-003', docNo: 'INSP-2605-210', poNo: 'PO-2605-011', vendor: '(주)제일베어링',
    date: '2026-05-28', inspector: '최연구 책임', status: 'REJECTED', note: 'R&D 샘플 테스트 용 베어링.',
    items: [
      { id: 'I4', itemName: '리니어 베어링 세트', spec: 'LM-20', reqQty: 10, passQty: 2, failQty: 8, defectReason: '치수 공차 불량 (내경 오버사이즈)' }
    ],
    attachments: [
      { id: 'A2', name: '불량_부위_측정사진.jpg', size: 524288 }
    ]
  }
];

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

export default function GoodsInspectionManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | InspStatus>('All');
  const [records, setRecords] = useState<InspectionReport[]>(initialData);

  // 모달 상태
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState<{ isOpen: boolean; report: InspectionReport | null }>({ isOpen: false, report: null });

  // 폼 상태
  const [formData, setFormData] = useState({
    vendor: '', poNo: '', date: new Date().toISOString().split('T')[0], note: '',
    items: [] as InspectedItem[],
    attachments: [] as File[]
  });

  const processedData = useMemo(() => {
    return records.filter(item => {
      const matchSearch = item.docNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.items.some(i => i.itemName.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchStatus = filterStatus === 'All' ? true : item.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [searchTerm, filterStatus, records]);

  const stats = useMemo(() => {
    return {
      total: records.length,
      pending: records.filter(r => r.status === 'PENDING').length,
      passed: records.filter(r => r.status === 'COMPLETED').length,
      failed: records.filter(r => r.status === 'REJECTED').length
    };
  }, [records]);

  const getStatusUI = (status: InspStatus) => {
    switch(status) {
      case 'PENDING': return { bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock, label: t.statusPending, pulse: true };
      case 'COMPLETED': return { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCheck, label: t.statusCompleted };
      case 'REJECTED': return { bg: 'bg-rose-100', text: 'text-rose-700', icon: AlertTriangle, label: t.statusRejected };
    }
  };

  const handleExport = () => {
    let csvContent = '\uFEFF문서번호,협력사,검수일자,상태,품명,요청수량,합격수량,불합격수량\n';
    processedData.forEach(r => {
      r.items.forEach(item => {
        csvContent += `"${r.docNo}","${r.vendor}","${r.date}","${r.status}","${item.itemName}",${item.reqQty},${item.passQty},${item.failQty}\n`;
      });
    });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
    link.download = `Goods_Inspection_${new Date().toISOString().split('T')[0]}.csv`; link.click();
  };

  // 신규 폼 - 품목 추가/수정
  const handleAddItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { id: `IT-${Date.now()}`, itemName: '', spec: '', reqQty: 1, passQty: 0, failQty: 0, defectReason: '' }]
    }));
  };
  const handleRemoveItem = (id: string) => {
    setFormData(prev => ({ ...prev, items: prev.items.filter(i => i.id !== id) }));
  };
  const handleUpdateItem = (id: string, field: keyof InspectedItem, value: any) => {
    setFormData(prev => ({ ...prev, items: prev.items.map(i => i.id === id ? { ...i, [field]: value } : i) }));
  };

  // 뷰어 모달 (진행 중일 때) - 품목 합격/불합격 업데이트
  const handleUpdateViewItem = (id: string, field: keyof InspectedItem, value: any) => {
    if (!viewModal.report) return;
    setViewModal(prev => ({
      ...prev,
      report: {
        ...prev.report!,
        items: prev.report!.items.map(i => i.id === id ? { ...i, [field]: value } : i)
      }
    }));
  };

  // 신규 요청 제출
  const handleSubmitRequest = () => {
    if (!formData.vendor || !formData.poNo || formData.items.length === 0) {
      alert(t.alertMissing); return;
    }
    const invalidItems = formData.items.filter(i => !i.itemName || i.reqQty <= 0);
    if (invalidItems.length > 0) {
      alert(t.alertMissing); return;
    }

    const mockAttachments: Attachment[] = formData.attachments.map((f, idx) => ({ id: `ATT-${Date.now()}-${idx}`, name: f.name, size: f.size }));

    const newReport: InspectionReport = {
      id: `IR-${Date.now()}`,
      docNo: `INSP-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth()+1).toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      poNo: formData.poNo, vendor: formData.vendor, date: formData.date,
      inspector: '로그인 유저', status: 'PENDING',
      items: formData.items, attachments: mockAttachments, note: formData.note
    };

    setRecords([newReport, ...records]);
    setIsNewModalOpen(false);
    setFormData({ vendor: '', poNo: '', date: new Date().toISOString().split('T')[0], note: '', items: [], attachments: [] });
    alert(t.alertSubmitted);
  };

  // 검수 판정 (합격/불합격 처리)
  const handleProcessInspection = (isPass: boolean) => {
    if (!viewModal.report) return;
    
    // 합격/불합격 수량 검증
    const hasError = viewModal.report.items.some(i => (Number(i.passQty) + Number(i.failQty)) !== Number(i.reqQty));
    if (hasError) {
      alert(t.alertQtyError); return;
    }

    const targetId = viewModal.report.id;
    setRecords(records.map(r => r.id === targetId ? { ...viewModal.report!, status: isPass ? 'COMPLETED' : 'REJECTED' } : r));
    setViewModal({ isOpen: false, report: null });
    alert(isPass ? t.alertCompleted : t.alertRejected);
  };

  return (
    // 💡 전체 화면 스크롤 적용: flex-col만 남기고 특정 컨테이너에서의 overflow 제한 제거
    <div className="w-full flex flex-col gap-6 font-sans text-slate-800 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl shadow-md"><ClipboardCheck size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-black shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16}/> {t.btnExport}
          </button>
          <button onClick={() => setIsNewModalOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-black hover:bg-indigo-700 transition-colors shadow-md">
            <Plus size={16}/> {t.btnNewRequest}
          </button>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-xs font-black text-slate-400 mb-1">{t.kpiTotal}</p>
            <p className="text-2xl font-black text-slate-800">{stats.total} <span className="text-sm font-bold text-slate-500">건</span></p>
          </div>
          <div className="p-3 bg-slate-50 text-slate-400 rounded-full"><ClipboardCheck size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-amber-300 shadow-md shadow-amber-100 flex items-center justify-between ring-1 ring-amber-100">
          <div className="flex flex-col">
            <p className="text-xs font-black text-amber-600 mb-1">{t.kpiPending}</p>
            <p className="text-2xl font-black text-amber-700">{stats.pending} <span className="text-sm font-bold text-amber-500">건</span></p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-500 rounded-full animate-pulse"><Clock size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-xs font-black text-slate-400 mb-1">{t.kpiPassed}</p>
            <p className="text-2xl font-black text-emerald-600">{stats.passed} <span className="text-sm font-bold text-emerald-400">건</span></p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-500 rounded-full"><CheckCheck size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-xs font-black text-slate-400 mb-1">{t.kpiFailed}</p>
            <p className="text-2xl font-black text-rose-600">{stats.failed} <span className="text-sm font-bold text-rose-400">건</span></p>
          </div>
          <div className="p-3 bg-rose-50 text-rose-500 rounded-full"><AlertTriangle size={24}/></div>
        </div>
      </div>

      {/* Main List Area */}
      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="relative w-full lg:w-96">
            <input 
              type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={16} className="absolute left-3.5 top-2.5 text-slate-400"/>
          </div>
          <div className="relative w-full lg:w-auto">
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="w-full appearance-none pl-9 pr-8 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-bold shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer">
              <option value="All">{t.filterAll}</option>
              <option value="PENDING">{t.statusPending}</option>
              <option value="COMPLETED">{t.statusCompleted}</option>
              <option value="REJECTED">{t.statusRejected}</option>
            </select>
            <Filter size={14} className="absolute left-3.5 top-2.5 text-slate-400 pointer-events-none"/>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1100px]">
            <thead className="bg-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4 pl-6 w-36">{t.colDocNo}</th>
                <th className="p-4 w-48">{t.colVendor}</th>
                <th className="p-4 w-[320px]">{t.colItems}</th>
                <th className="p-4 text-center w-32">{t.colDate}</th>
                <th className="p-4 w-32 text-center">{t.colInspector}</th>
                <th className="p-4 text-center w-36">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-32">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {processedData.map((item) => {
                const ui = getStatusUI(item.status);
                const StatusIcon = ui.icon;
                const totalReqQty = item.items.reduce((sum, i) => sum + i.reqQty, 0);

                return (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50 group cursor-pointer" onClick={() => setViewModal({ isOpen: true, report: item })}>
                    <td className="p-4 pl-6">
                      <span className="font-bold text-slate-500 text-xs">{item.docNo}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-slate-800">
                        <Building2 size={14} className="text-indigo-400"/>
                        <span className="text-sm font-bold">{item.vendor}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 block">PO: {item.poNo}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <p className="font-black text-slate-800 group-hover:text-indigo-600 transition-colors">
                          {item.items[0].itemName} {item.items.length > 1 ? `외 ${item.items.length - 1}건` : ''}
                        </p>
                        <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded w-fit">총 요청수량: {totalReqQty} 개</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-xs font-bold text-slate-700 flex items-center justify-center gap-1"><Calendar size={12} className="text-slate-400"/> {item.date}</span>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-sm font-bold text-slate-700">{item.status === 'PENDING' ? '-' : item.inspector}</span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wider shadow-sm ${ui.bg} ${ui.text} ${ui?.pulse ? 'animate-pulse border border-amber-300' : 'border border-transparent'}`}>
                        <StatusIcon size={12}/> {ui.label}
                      </span>
                    </td>
                    <td className="p-4 text-center pr-6">
                      {item.status === 'PENDING' ? (
                        <button 
                          onClick={(e) => { e.stopPropagation(); setViewModal({ isOpen: true, report: item }); }}
                          className="flex items-center justify-center gap-1 px-3 py-1.5 mx-auto bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[11px] font-black shadow-md transition-colors"
                        >
                          <ClipboardCheck size={12}/> {t.btnProcess}
                        </button>
                      ) : (
                        <button 
                          onClick={(e) => { e.stopPropagation(); setViewModal({ isOpen: true, report: item }); }}
                          className="flex items-center justify-center gap-1 px-3 py-1.5 mx-auto bg-white hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border border-slate-200 rounded-lg text-[11px] font-black shadow-sm transition-colors"
                        >
                          <Eye size={12}/> {t.btnView}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {processedData.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-16 text-center">
                    <p className="font-black text-lg text-slate-400">조회된 데이터가 없습니다.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 신규 검수 요청 모달 */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><ClipboardCheck size={20}/> {t.modalNewTitle}</h2>
              <button onClick={() => setIsNewModalOpen(false)} className="hover:bg-indigo-800 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 기본 정보 입력 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblVendor}</label>
                  <input type="text" value={formData.vendor} onChange={e => setFormData({...formData, vendor: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white" placeholder="(주)공급사명"/>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblPoNo}</label>
                  <input type="text" value={formData.poNo} onChange={e => setFormData({...formData, poNo: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white" placeholder="PO-2600-000"/>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblDate}</label>
                  <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white" />
                </div>
                <div className="flex flex-col gap-1.5 col-span-1 md:col-span-3">
                  <label className="text-xs font-black text-slate-600">{t.lblNote}</label>
                  <input type="text" value={formData.note} onChange={e => setFormData({...formData, note: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white" placeholder="검수 시 주의사항이나 비고 입력"/>
                </div>
              </div>

              {/* 검수 품목 동적 입력 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><Box size={16} className="text-indigo-600"/> {t.secItems}</h3>
                  <button onClick={handleAddItem} className="flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg text-[11px] font-black transition-colors border border-indigo-200">
                    <Plus size={14}/> {t.btnAddItem}
                  </button>
                </div>

                {formData.items.length === 0 ? (
                  <div className="text-center py-6 text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                    <p className="text-sm font-bold">등록된 품목이 없습니다. 항목 추가 버튼을 눌러주세요.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <div className="hidden md:grid grid-cols-12 gap-2 text-[10px] font-black text-slate-400 uppercase px-2 pb-1 border-b border-slate-100">
                      <div className="col-span-5">{t.colItemName}</div>
                      <div className="col-span-4">{t.colSpec}</div>
                      <div className="col-span-2 text-center">{t.colReqQty}</div>
                      <div className="col-span-1"></div>
                    </div>
                    {formData.items.map((item) => (
                      <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center bg-slate-50 p-2 rounded-lg border border-slate-200">
                        <input type="text" placeholder={t.colItemName} value={item.itemName} onChange={e => handleUpdateItem(item.id, 'itemName', e.target.value)} className="col-span-1 md:col-span-5 px-3 py-2 bg-white border border-slate-300 rounded text-xs font-bold focus:outline-none focus:border-indigo-500 w-full"/>
                        <input type="text" placeholder={t.colSpec} value={item.spec} onChange={e => handleUpdateItem(item.id, 'spec', e.target.value)} className="col-span-1 md:col-span-4 px-3 py-2 bg-white border border-slate-300 rounded text-xs font-bold focus:outline-none focus:border-indigo-500 w-full"/>
                        <input type="number" min="1" value={item.reqQty} onChange={e => handleUpdateItem(item.id, 'reqQty', Number(e.target.value))} className="col-span-1 md:col-span-2 px-3 py-2 bg-white border border-slate-300 rounded text-sm font-black w-full text-center focus:outline-none focus:border-indigo-500 text-indigo-700"/>
                        <button onClick={() => handleRemoveItem(item.id)} className="col-span-1 flex justify-center p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"><Trash2 size={16}/></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 첨부 파일 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2"><Paperclip size={16} className="text-indigo-600"/> {t.lblAttachments}</h3>
                  <label htmlFor="file-upload" className="flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-black transition-colors border border-indigo-200 cursor-pointer">
                    <UploadCloud size={14}/> {t.btnAddFile}
                  </label>
                  <input type="file" id="file-upload" multiple onChange={(e) => {
                    if (e.target.files) setFormData(prev => ({...prev, attachments: [...prev.attachments, ...Array.from(e.target.files!)]}));
                  }} className="hidden" />
                </div>
                
                {formData.attachments.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl text-slate-400">
                    <UploadCloud size={32} className="mb-2 opacity-50"/>
                    <p className="text-xs font-bold">{t.msgNoFiles}</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {formData.attachments.map((file, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg group">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <div className="p-2 bg-indigo-100 text-indigo-500 rounded-lg shrink-0"><FileIcon size={16}/></div>
                          <div className="flex flex-col overflow-hidden">
                            <span className="text-xs font-bold text-slate-700 truncate">{file.name}</span>
                            <span className="text-[10px] font-medium text-slate-400">{formatBytes(file.size)}</span>
                          </div>
                        </div>
                        <button onClick={() => setFormData(prev => ({...prev, attachments: prev.attachments.filter((_, i) => i !== idx)}))} className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors shrink-0">
                          <Trash2 size={14}/>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setIsNewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={handleSubmitRequest} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                <Send size={16}/> {t.btnSubmit}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 상세 보기 및 검수 진행 모달 */}
      {viewModal.isOpen && viewModal.report && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <h2 className="text-lg font-black flex items-center gap-2"><Eye size={20}/> {t.modalViewTitle}</h2>
              <button onClick={() => setViewModal({ isOpen: false, report: null })} className="hover:bg-slate-700 p-1.5 rounded-lg transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-6 bg-slate-50 overflow-y-auto max-h-[75vh]">
              
              {/* 요약 정보 */}
              <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-black text-slate-900 flex items-center gap-2"><Building2 size={18} className="text-indigo-500"/> {viewModal.report.vendor}</h3>
                    <div className="flex gap-2 items-center text-sm font-bold text-slate-500 mt-1">
                      <span>PO: {viewModal.report.poNo}</span>
                      <span>|</span>
                      <span>{viewModal.report.docNo}</span>
                      <span>|</span>
                      <span>요청일: {viewModal.report.date}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-black tracking-wider shadow-sm ${getStatusUI(viewModal.report.status).bg} ${getStatusUI(viewModal.report.status).text}`}>
                    {getStatusUI(viewModal.report.status).icon({size: 14, className: 'mr-1'})} {getStatusUI(viewModal.report.status).label}
                  </span>
                </div>
                
                {viewModal.report.note && (
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm">
                    <span className="font-black text-slate-600 mr-2">비고:</span>
                    <span className="font-bold text-slate-800">{viewModal.report.note}</span>
                  </div>
                )}
              </div>

              {/* 검수 판정 테이블 */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-2"><Box size={16} className="text-indigo-600"/> {t.secItems}</h3>
                
                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead className="bg-slate-50 text-[10px] font-black text-slate-500 uppercase border-y border-slate-200">
                      <tr>
                        <th className="p-2 w-48">{t.colItemName}</th>
                        <th className="p-2 w-32">{t.colSpec}</th>
                        <th className="p-2 text-center w-20">{t.colReqQty}</th>
                        <th className="p-2 text-center w-24 bg-emerald-50 text-emerald-700 border-l border-white">{t.colPassQty}</th>
                        <th className="p-2 text-center w-24 bg-rose-50 text-rose-700 border-x border-white">{t.colFailQty}</th>
                        <th className="p-2 w-48">{t.colDefect}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {viewModal.report.items.map(item => (
                        <tr key={item.id}>
                          <td className="p-2 font-black text-slate-800">{item.itemName}</td>
                          <td className="p-2 font-bold text-slate-600">{item.spec}</td>
                          <td className="p-2 text-center font-black text-slate-700">{item.reqQty}</td>
                          
                          {/* 💡 PENDING 상태일 때만 인풋 박스 표시, 아니면 텍스트 표시 */}
                          {viewModal.report?.status === 'PENDING' ? (
                            <>
                              <td className="p-2 border-l border-slate-100 bg-emerald-50/30">
                                <input type="number" min="0" max={item.reqQty} value={item.passQty} onChange={e => handleUpdateViewItem(item.id, 'passQty', Number(e.target.value))} className="w-full px-2 py-1.5 border border-emerald-200 rounded text-center text-sm font-black text-emerald-700 focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white" />
                              </td>
                              <td className="p-2 border-x border-slate-100 bg-rose-50/30">
                                <input type="number" min="0" max={item.reqQty} value={item.failQty} onChange={e => handleUpdateViewItem(item.id, 'failQty', Number(e.target.value))} className="w-full px-2 py-1.5 border border-rose-200 rounded text-center text-sm font-black text-rose-700 focus:outline-none focus:ring-1 focus:ring-rose-500 bg-white" />
                              </td>
                              <td className="p-2">
                                <input type="text" placeholder="불량 입력" value={item.defectReason} onChange={e => handleUpdateViewItem(item.id, 'defectReason', e.target.value)} className="w-full px-2 py-1.5 border border-slate-300 rounded text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 bg-white" />
                              </td>
                            </>
                          ) : (
                            <>
                              <td className="p-2 text-center font-black text-emerald-600 border-l border-slate-100 bg-emerald-50/30">{item.passQty}</td>
                              <td className="p-2 text-center font-black text-rose-600 border-x border-slate-100 bg-rose-50/30">{item.failQty}</td>
                              <td className="p-2 font-bold text-rose-600">{item.defectReason || '-'}</td>
                            </>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 💡 첨부 파일 뷰 */}
              {viewModal.report.attachments && viewModal.report.attachments.length > 0 && (
                <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                  <h4 className="text-xs font-black text-slate-800 mb-3 flex items-center gap-1"><Paperclip size={16} className="text-indigo-600"/> {t.lblAttachments}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {viewModal.report.attachments.map(att => (
                      <div key={att.id} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 transition-colors">
                        <div className="p-2 bg-white rounded shadow-sm text-indigo-500"><FileIcon size={16}/></div>
                        <div className="flex flex-col overflow-hidden">
                          <span className="text-xs font-bold text-slate-700 truncate">{att.name}</span>
                          <span className="text-[10px] font-medium text-slate-400">{formatBytes(att.size)}</span>
                        </div>
                        <Download size={14} className="ml-auto text-slate-400"/>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* 하단 액션 버튼 */}
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white shrink-0">
              <button onClick={() => setViewModal({ isOpen: false, report: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              
              {/* PENDING 상태일 때만 합격/불합격 판정 버튼 표시 */}
              {viewModal.report.status === 'PENDING' && (
                <>
                  <button onClick={() => handleProcessInspection(false)} className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl text-sm font-black transition-colors flex items-center gap-2">
                    <AlertTriangle size={16}/> {t.btnReject}
                  </button>
                  <button onClick={() => handleProcessInspection(true)} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2">
                    <CheckCheck size={16}/> {t.btnComplete}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}