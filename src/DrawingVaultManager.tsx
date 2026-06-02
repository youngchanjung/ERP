import React, { useState, useRef, useMemo } from 'react';
import { 
  FolderLock, Search, UploadCloud, Eye, Trash2, 
  ShieldAlert, FileText, CheckCircle, Clock, 
  AlertTriangle, Lock, Download, X, Layers
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '도면 / 문서 보관소 (Drawing Vault)', desc: '설계 도면 및 기술 문서의 대외비 보안을 유지하며 조회, 업로드, 삭제 결재를 관리합니다.',
    searchPlaceholder: '도면 번호, 프로젝트명, 도면명 검색',
    btnUpload: '신규 도면 업로드',
    
    kpiTotal: '등록된 전체 도면', kpiRecent: '최근 7일 업로드', kpiPending: '삭제 결재 대기중',
    
    colNo: '도면/문서 번호', colTitle: '도면명 및 프로젝트', colVersion: '버전 (Rev)', 
    colDate: '등록일', colStatus: '보안 및 상태', colAction: '조회 및 관리',
    
    statusActive: '활성 (보안유지)', statusDeletePending: '삭제 결재 중',
    btnView: '도면 조회', btnReqDelete: '삭제 요청',
    
    alertUpload: '신규 도면이 시스템에 업로드되었습니다.',
    alertDeleteReq: '도면 삭제가 결재권자에게 요청되었습니다. (결재 승인 후 최종 삭제됩니다.)',
    
    modalTitle: '보안 도면 뷰어', modalWatermark: '대외비 (CONFIDENTIAL)', modalNoPrint: '본 도면은 인쇄 및 캡처가 금지되어 있습니다.',
    btnClose: '닫기 (Close)'
  },
  EN: { 
    title: 'Drawing & Document Vault', desc: 'Securely manage, view, upload, and request deletion for engineering drawings and technical documents.',
    searchPlaceholder: 'Search drawing no., project, title',
    btnUpload: 'Upload Drawing',
    
    kpiTotal: 'Total Drawings', kpiRecent: 'Uploaded (7 Days)', kpiPending: 'Pending Deletion',
    
    colNo: 'Drawing No.', colTitle: 'Title & Project', colVersion: 'Version (Rev)', 
    colDate: 'Upload Date', colStatus: 'Status', colAction: 'Actions',
    
    statusActive: 'Active (Secured)', statusDeletePending: 'Delete Pending',
    btnView: 'View', btnReqDelete: 'Req. Delete',
    
    alertUpload: 'New drawing successfully uploaded to the system.',
    alertDeleteReq: 'Deletion requested. (Will be permanently deleted upon approval.)',
    
    modalTitle: 'Secure Drawing Viewer', modalWatermark: 'CONFIDENTIAL', modalNoPrint: 'Printing and screen capture are strictly prohibited.',
    btnClose: 'Close'
  },
  VN: { 
    title: 'Kho Bản vẽ & Tài liệu', desc: 'Quản lý, xem, tải lên và yêu cầu xóa bản vẽ kỹ thuật với độ bảo mật cao.',
    searchPlaceholder: 'Tìm số bản vẽ, dự án, tiêu đề',
    btnUpload: 'Tải lên Bản vẽ',
    
    kpiTotal: 'Tổng số Bản vẽ', kpiRecent: 'Tải lên (7 ngày)', kpiPending: 'Chờ duyệt xóa',
    
    colNo: 'Số Bản vẽ', colTitle: 'Tiêu đề & Dự án', colVersion: 'Phiên bản', 
    colDate: 'Ngày tải lên', colStatus: 'Trạng thái', colAction: 'Hành động',
    
    statusActive: 'Hoạt động (Bảo mật)', statusDeletePending: 'Đang chờ Xóa',
    btnView: 'Xem', btnReqDelete: 'Yêu cầu Xóa',
    
    alertUpload: 'Bản vẽ mới đã được tải lên hệ thống thành công.',
    alertDeleteReq: 'Đã yêu cầu xóa. (Sẽ bị xóa vĩnh viễn sau khi được phê duyệt.)',
    
    modalTitle: 'Trình xem Bản vẽ Bảo mật', modalWatermark: 'BẢO MẬT (CONFIDENTIAL)', modalNoPrint: 'Nghiêm cấm in ấn và chụp ảnh màn hình.',
    btnClose: 'Đóng'
  }
};

type DocStatus = 'ACTIVE' | 'DELETE_PENDING' | 'DELETED';

interface DrawingDoc {
  id: string;
  drawingNo: string;
  title: string;
  project: string;
  version: string;
  uploadDate: string;
  status: DocStatus;
  fileType: string;
}

const initialDrawings: DrawingDoc[] = [
  { id: 'DOC-101', drawingNo: 'DWG-2605-A01', title: '시뮬레이터 메인 프레임 조립도', project: 'Simulator UI PJT', version: 'Rev. 2.1', uploadDate: '2026-05-28', status: 'ACTIVE', fileType: 'PDF' },
  { id: 'DOC-102', drawingNo: 'DWG-2605-B12', title: '컨트롤 패널 PCB 배선도', project: 'iues-erp-server', version: 'Rev. 1.0', uploadDate: '2026-05-25', status: 'ACTIVE', fileType: 'DWG' },
  { id: 'DOC-103', drawingNo: 'DWG-2604-C03', title: '외장 케이스 판금 전개도', project: 'ISO Cert System', version: 'Rev. 3.0', uploadDate: '2026-04-15', status: 'DELETE_PENDING', fileType: 'PDF' },
  { id: 'DOC-104', drawingNo: 'DWG-2603-X99', title: '구형 모터 브라켓 상세도 (폐기예정)', project: 'Maintenance', version: 'Rev. 1.5', uploadDate: '2026-03-10', status: 'ACTIVE', fileType: 'PDF' },
  { id: 'DOC-105', drawingNo: 'DWG-2605-A02', title: '베트남어 지원 레이아웃 시안', project: 'Simulator UI PJT', version: 'Rev. 1.1', uploadDate: '2026-05-29', status: 'ACTIVE', fileType: 'PDF' },
];

export default function DrawingVault({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [drawings, setDrawings] = useState<DrawingDoc[]>(initialDrawings);
  
  // 뷰어 모달 State
  const [selectedDrawing, setSelectedDrawing] = useState<DrawingDoc | null>(null);
  
  // 파일 업로드 (탐색기) 참조
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 1. 검색 필터링
  const filteredData = useMemo(() => {
    return drawings.filter(doc => 
      doc.status !== 'DELETED' &&
      (doc.drawingNo.toLowerCase().includes(searchTerm.toLowerCase()) || 
       doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
       doc.project.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, drawings]);

  // KPI 통계
  const stats = useMemo(() => {
    const total = drawings.filter(d => d.status !== 'DELETED').length;
    const pending = drawings.filter(d => d.status === 'DELETE_PENDING').length;
    // 임의로 최근 업로드 수량을 2개로 고정
    return { total, recent: 2, pending };
  }, [drawings]);

  // 2. 신규 도면 업로드 (탐색기 호출)
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const newDoc: DrawingDoc = {
        id: `DOC-${Math.floor(Math.random() * 1000) + 200}`,
        drawingNo: `DWG-NEW-${Math.floor(Math.random() * 100)}`,
        title: file.name.split('.')[0],
        project: '미지정 프로젝트',
        version: 'Rev. 1.0',
        uploadDate: new Date().toISOString().split('T')[0],
        status: 'ACTIVE',
        fileType: file.name.split('.').pop()?.toUpperCase() || 'UNKNOWN'
      };
      
      setDrawings([newDoc, ...drawings]);
      alert(t.alertUpload);
    }
  };

  // 3. 도면 삭제 요청 (결재 상태로 변경)
  const handleRequestDelete = (id: string) => {
    if (window.confirm('도면 삭제 결재를 요청하시겠습니까?')) {
      setDrawings(drawings.map(doc => doc.id === id ? { ...doc, status: 'DELETE_PENDING' } : doc));
      alert(t.alertDeleteReq);
    }
  };

  // 4. 도면 뷰어 열기
  const handleView = (doc: DrawingDoc) => {
    setSelectedDrawing(doc);
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800 relative print:bg-white print:p-0 print:m-0">
      
      {/* 💡 [인쇄 방지 경고문] - Ctrl+P 인쇄 시 실제 화면은 가려지고 이 경고문만 출력됨 */}
      <div className="hidden print:flex flex-col items-center justify-center w-full h-screen text-center p-10">
        <ShieldAlert size={80} className="text-rose-500 mb-6" />
        <h1 className="text-4xl font-black text-rose-600 mb-4">SECURITY VIOLATION</h1>
        <p className="text-xl font-bold text-slate-800">{t.modalNoPrint}</p>
        <p className="text-sm font-bold text-slate-500 mt-2">시스템 보안 정책에 의해 도면 및 기술 문서의 인쇄가 차단되었습니다.</p>
      </div>

      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-900 text-white rounded-xl"><FolderLock size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex w-full sm:w-auto">
          {/* 숨겨진 파일 입력 (탐색기 호출용) */}
          <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} accept=".pdf,.dwg,.dxf,image/*" />
          <button onClick={handleUploadClick} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-sm font-black shadow-md transition-colors">
            <UploadCloud size={18}/> {t.btnUpload}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 shrink-0 print:hidden">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center transition-all hover:border-slate-400">
          <p className="text-xs font-black text-slate-400 flex items-center gap-1.5 mb-2"><Layers size={14} className="text-slate-500"/> {t.kpiTotal}</p>
          <p className="text-3xl font-black text-slate-800">{stats.total} <span className="text-base font-bold text-slate-500">건</span></p>
        </div>
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 shadow-sm flex flex-col justify-center">
          <p className="text-xs font-black text-indigo-500 flex items-center gap-1.5 mb-2"><FileText size={14}/> {t.kpiRecent}</p>
          <p className="text-3xl font-black text-indigo-700">{stats.recent} <span className="text-base font-bold text-indigo-400">건</span></p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-16 h-16 bg-white/40 rounded-bl-full z-0"></div>
          <p className="text-xs font-black text-amber-600 flex items-center gap-1.5 mb-2 relative z-10"><Clock size={14}/> {t.kpiPending}</p>
          <p className="text-3xl font-black text-amber-700 relative z-10">{stats.pending} <span className="text-base font-bold text-amber-500">건</span></p>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="w-full flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col print:hidden">
        
        {/* Toolbar */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex justify-between items-center sticky top-0 z-10">
          <div className="relative w-full sm:w-96">
            <input 
              type="text" 
              value={searchTerm} 
              onChange={e=>setSearchTerm(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 shadow-sm transition-colors" 
            />
            <Search size={18} className="absolute left-3.5 top-3 text-slate-400"/>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto w-full p-0 flex-1">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="bg-white border-b-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">
              <tr>
                <th className="p-4 pl-6 w-48">{t.colNo}</th>
                <th className="p-4">{t.colTitle}</th>
                <th className="p-4 text-center w-24">{t.colVersion}</th>
                <th className="p-4 text-center w-32">{t.colDate}</th>
                <th className="p-4 text-center w-40">{t.colStatus}</th>
                <th className="p-4 text-center pr-6 w-48">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((doc) => {
                const isPending = doc.status === 'DELETE_PENDING';
                
                return (
                  <tr key={doc.id} className={`transition-colors hover:bg-slate-50 ${isPending ? 'bg-amber-50/20' : ''}`}>
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-[10px] font-black text-white ${doc.fileType === 'PDF' ? 'bg-rose-500' : 'bg-blue-500'}`}>
                          {doc.fileType}
                        </span>
                        <span className="font-black text-slate-900 tracking-wider">{doc.drawingNo}</span>
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <p className="font-black text-slate-800">{doc.title}</p>
                      <p className="text-[11px] font-bold text-slate-500 mt-0.5">{doc.project}</p>
                    </td>
                    
                    <td className="p-4 text-center">
                      <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">{doc.version}</span>
                    </td>
                    
                    <td className="p-4 text-center">
                      <span className="text-xs font-bold text-slate-600">{doc.uploadDate}</span>
                    </td>

                    <td className="p-4 text-center">
                      {!isPending ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <Lock size={12}/> {t.statusActive}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black bg-amber-100 text-amber-700 border border-amber-300 animate-pulse">
                          <Clock size={12}/> {t.statusDeletePending}
                        </span>
                      )}
                    </td>
                    
                    <td className="p-4 text-center pr-6">
                      <div className="flex gap-2 justify-center">
                        <button 
                          onClick={() => handleView(doc)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-[11px] font-black shadow-sm transition-colors"
                        >
                          <Eye size={12}/> {t.btnView}
                        </button>
                        <button 
                          onClick={() => handleRequestDelete(doc.id)}
                          disabled={isPending}
                          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-black transition-colors border
                            ${isPending ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed' : 'bg-white text-rose-600 border-rose-200 hover:bg-rose-50'}`}
                        >
                          <Trash2 size={12}/> {t.btnReqDelete}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <FolderLock size={48} className="mb-4 opacity-20"/>
                      <p className="font-black text-lg text-slate-600">조회된 도면이 없습니다.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 💡 도면 뷰어 모달 (조회 전용, 인쇄 불가, 워터마크 및 닫기 버튼 적용) */}
      {selectedDrawing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/90 backdrop-blur-sm print:hidden">
          <div className="bg-white w-11/12 h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden relative border border-slate-700 animate-in zoom-in-95">
            
            {/* Modal Header */}
            <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <ShieldAlert size={20} className="text-rose-500"/>
                <div>
                  <h2 className="text-lg font-black">{t.modalTitle} : {selectedDrawing.drawingNo}</h2>
                  <p className="text-xs font-bold text-slate-400">{selectedDrawing.title} ({selectedDrawing.version})</p>
                </div>
              </div>
              <button onClick={() => setSelectedDrawing(null)} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <X size={24} className="text-slate-400 hover:text-white"/>
              </button>
            </div>

            {/* Modal Body - 보안 안내 바 */}
            <div className="bg-rose-50 px-6 py-2 border-b border-rose-200 flex justify-center items-center gap-2 text-rose-700 text-xs font-black tracking-widest shrink-0">
              <Lock size={14}/> {t.modalNoPrint}
            </div>

            {/* Modal Content - 도면 이미지 시뮬레이션 (워터마크) */}
            <div className="flex-1 bg-slate-100 relative flex items-center justify-center overflow-hidden p-8 select-none">
              
              {/* 대각선 워터마크 패턴 */}
              <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center overflow-hidden opacity-10">
                <div className="transform -rotate-45 text-[150px] font-black text-slate-900 tracking-tighter whitespace-nowrap">
                  {t.modalWatermark}
                </div>
              </div>

              {/* 도면 (가상 설계 도면 표시 박스) */}
              <div className="w-full h-full max-w-5xl bg-white border-2 border-slate-300 shadow-lg relative flex flex-col items-center justify-center">
                <div className="absolute top-4 left-4 border border-slate-300 p-2">
                  <p className="text-[10px] font-black text-slate-400">{selectedDrawing.project}</p>
                  <p className="text-sm font-black text-slate-800">{selectedDrawing.drawingNo}</p>
                </div>
                <div className="absolute bottom-4 right-4 border border-slate-300 p-2 text-right">
                  <p className="text-[10px] font-black text-slate-400">Date: {selectedDrawing.uploadDate}</p>
                  <p className="text-sm font-black text-slate-800">{selectedDrawing.version}</p>
                </div>
                
                <Layers size={120} className="text-slate-200 mb-6"/>
                <h3 className="text-3xl font-black text-slate-300">{selectedDrawing.fileType} DRAWING PREVIEW</h3>
                <p className="text-slate-400 font-bold mt-2">이 영역에 실제 도면(PDF/이미지)이 렌더링됩니다.</p>
              </div>

            </div>

            {/* 💡 Modal Footer - 명시적 닫기 버튼 */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end shrink-0">
              <button 
                onClick={() => setSelectedDrawing(null)} 
                className="px-8 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-black shadow-md transition-colors"
              >
                {t.btnClose}
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}