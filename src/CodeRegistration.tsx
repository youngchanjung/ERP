import React, { useState, useMemo } from 'react';
import { 
  Database, FolderTree, Tag, Search, Plus, 
  Edit, CheckCircle, XCircle, X, Save, 
  ToggleRight, ToggleLeft, Layers, Server, 
  Package, ShieldCheck, Users
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: { 
    title: '공통 코드 관리 (Master Codes)', desc: '시스템 전체에서 사용되는 기준 정보(단위, 분류, 불량유형 등)를 그룹 및 카테고리별로 관리합니다.',
    
    secGroup: '그룹 코드 (대분류)', searchGroup: '그룹명, 코드 검색',
    btnNewGroup: '그룹 추가',
    
    secDetail: '상세 코드 (소분류)', searchDetail: '상세코드, 명칭 검색',
    btnNewDetail: '상세 추가',
    
    colCode: '코드', colName: '명칭', colRef: '참조값 (Ref)', colStatus: '상태', colAction: '관리',
    statusActive: '사용 중', statusInactive: '미사용',
    
    // 카테고리
    catCommon: '시스템 / 공통', catProduction: '생산 / 물류', catQuality: '품질 관리', catHR: '인사 / 조직',
    
    // Modals
    modalGroupTitle: '그룹 코드 정보', modalDetailTitle: '상세 코드 정보',
    lblCategory: '분류 카테고리', lblCode: '코드 ID (영문/숫자)', lblName: '코드 명칭', lblDesc: '설명 (선택)',
    lblRef1: '참조값 1 (옵션)', lblRef2: '참조값 2 (옵션)', lblUseYn: '사용 여부 (Active)',
    btnCancel: '취소', btnSave: '저장',
    
    alertSelectGroup: '상세 코드를 추가할 그룹을 먼저 선택해 주세요.',
    alertMissing: '필수 항목(코드, 명칭)을 모두 입력해 주세요.',
    alertSaved: '성공적으로 저장되었습니다.',
    msgNoDetail: '왼쪽에서 그룹 코드를 선택해 주세요.'
  },
  EN: { 
    title: 'Master Code Management', desc: 'Manage system-wide standard information by groups and categories.',
    
    secGroup: 'Code Groups (Master)', searchGroup: 'Search group name/code',
    btnNewGroup: 'Add Group',
    
    secDetail: 'Detail Codes (Sub)', searchDetail: 'Search code/name',
    btnNewDetail: 'Add Detail',
    
    colCode: 'Code', colName: 'Name', colRef: 'Reference', colStatus: 'Status', colAction: 'Actions',
    statusActive: 'Active', statusInactive: 'Inactive',
    
    catCommon: 'System / Common', catProduction: 'Production / Logistics', catQuality: 'Quality Control', catHR: 'HR / Org',
    
    modalGroupTitle: 'Code Group Info', modalDetailTitle: 'Detail Code Info',
    lblCategory: 'Category', lblCode: 'Code ID', lblName: 'Name', lblDesc: 'Description',
    lblRef1: 'Ref Value 1', lblRef2: 'Ref Value 2', lblUseYn: 'Is Active',
    btnCancel: 'Cancel', btnSave: 'Save',
    
    alertSelectGroup: 'Please select a code group first.',
    alertMissing: 'Code ID and Name are required.',
    alertSaved: 'Saved successfully.',
    msgNoDetail: 'Please select a code group from the left.'
  },
  VN: { 
    title: 'Quản lý Mã Chung (Master Codes)', desc: 'Quản lý thông tin tiêu chuẩn toàn hệ thống theo nhóm và danh mục.',
    
    secGroup: 'Nhóm Mã (Chính)', searchGroup: 'Tìm mã/tên nhóm',
    btnNewGroup: 'Thêm Nhóm',
    
    secDetail: 'Mã Chi tiết (Phụ)', searchDetail: 'Tìm mã/tên',
    btnNewDetail: 'Thêm Chi tiết',
    
    colCode: 'Mã', colName: 'Tên', colRef: 'Tham chiếu', colStatus: 'Trạng thái', colAction: 'Hành động',
    statusActive: 'Đang dùng', statusInactive: 'Ngừng dùng',
    
    catCommon: 'Hệ thống / Chung', catProduction: 'Sản xuất / Kho', catQuality: 'Chất lượng', catHR: 'Nhân sự / Tổ chức',
    
    modalGroupTitle: 'Thông tin Nhóm Mã', modalDetailTitle: 'Thông tin Mã Chi tiết',
    lblCategory: 'Danh mục', lblCode: 'Mã ID', lblName: 'Tên Mã', lblDesc: 'Mô tả',
    lblRef1: 'Giá trị TC 1', lblRef2: 'Giá trị TC 2', lblUseYn: 'Hoạt động',
    btnCancel: 'Hủy', btnSave: 'Lưu',
    
    alertSelectGroup: 'Vui lòng chọn một nhóm mã trước.',
    alertMissing: 'Mã ID và Tên là bắt buộc.',
    alertSaved: 'Đã lưu thành công.',
    msgNoDetail: 'Vui lòng chọn một nhóm mã từ bên trái.'
  }
};

type GroupCategory = 'COMMON' | 'PRODUCTION' | 'QUALITY' | 'HR';

interface CodeGroup {
  id: string;
  category: GroupCategory; // 💡 그룹을 구분할 카테고리 추가
  code: string;
  name: string;
  description: string;
  isActive: boolean;
}

interface DetailCode {
  id: string;
  groupId: string;
  code: string;
  name: string;
  ref1: string;
  ref2: string;
  isActive: boolean;
}

// 초기 샘플 데이터
const initialGroups: CodeGroup[] = [
  { id: 'G1', category: 'COMMON', code: 'UOM', name: '단위 (Unit of Measure)', description: '자재 및 제품 수량 단위', isActive: true },
  { id: 'G4', category: 'COMMON', code: 'CURRENCY', name: '통화 (Currency)', description: '거래 시 사용 통화', isActive: true },
  { id: 'G5', category: 'PRODUCTION', code: 'EQUIP_TYPE', name: '설비 유형 (Equip Types)', description: '생산 및 검사 설비 유형', isActive: true },
  { id: 'G2', category: 'QUALITY', code: 'DEFECT_TYPE', name: '불량 유형 (Defect Types)', description: '품질 검사 시 불량 사유', isActive: true },
  { id: 'G6', category: 'QUALITY', code: 'INSPECT_METHOD', name: '검사 방법 (Inspect Methods)', description: '전수/샘플링 등 방법', isActive: true },
  { id: 'G3', category: 'HR', code: 'DEPT', name: '부서 코드 (Departments)', description: '회사 내부 부서 및 조직', isActive: true },
];

const initialDetails: DetailCode[] = [
  { id: 'D1', groupId: 'G1', code: 'EA', name: '개 (Each)', ref1: '1', ref2: '', isActive: true },
  { id: 'D2', groupId: 'G1', code: 'KG', name: '킬로그램 (Kilogram)', ref1: '1000g', ref2: '', isActive: true },
  { id: 'D3', groupId: 'G1', code: 'BOX', name: '박스 (Box)', ref1: '', ref2: '', isActive: true },
  { id: 'D4', groupId: 'G2', code: 'SCRATCH', name: '스크래치/찍힘', ref1: '외관', ref2: 'A등급', isActive: true },
  { id: 'D5', groupId: 'G2', code: 'DIM_ERROR', name: '치수 불량', ref1: '규격', ref2: 'C등급', isActive: true },
  { id: 'D6', groupId: 'G2', code: 'COLOR_MISS', name: '색상 이상', ref1: '외관', ref2: 'B등급', isActive: false },
  { id: 'D7', groupId: 'G3', code: 'PRD', name: '생산부', ref1: '팀장:김생산', ref2: '', isActive: true },
  { id: 'D8', groupId: 'G3', code: 'QA', name: '품질보증부', ref1: '팀장:이품질', ref2: '', isActive: true },
];

export default function SystemCodeManager({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [groups, setGroups] = useState<CodeGroup[]>(initialGroups);
  const [details, setDetails] = useState<DetailCode[]>(initialDetails);
  
  const [selectedGroupId, setSelectedGroupId] = useState<string>('G1');
  const [searchGroup, setSearchGroup] = useState('');
  const [searchDetail, setSearchDetail] = useState('');

  // Modals
  const [groupModal, setGroupModal] = useState<{ isOpen: boolean; data: CodeGroup | null }>({ isOpen: false, data: null });
  const [detailModal, setDetailModal] = useState<{ isOpen: boolean; data: DetailCode | null }>({ isOpen: false, data: null });

  // 💡 그룹 코드 검색 및 카테고리별 분류 로직
  const groupedGroups = useMemo(() => {
    const filtered = groups.filter(g => 
      g.code.toLowerCase().includes(searchGroup.toLowerCase()) || 
      g.name.toLowerCase().includes(searchGroup.toLowerCase())
    );

    const result: Record<GroupCategory, CodeGroup[]> = {
      COMMON: [], PRODUCTION: [], QUALITY: [], HR: []
    };

    filtered.forEach(g => {
      if(result[g.category]) result[g.category].push(g);
    });

    return result;
  }, [searchGroup, groups]);

  const filteredDetails = useMemo(() => {
    return details.filter(d => d.groupId === selectedGroupId).filter(d => 
      d.code.toLowerCase().includes(searchDetail.toLowerCase()) || 
      d.name.toLowerCase().includes(searchDetail.toLowerCase())
    );
  }, [searchDetail, selectedGroupId, details]);

  const selectedGroupInfo = groups.find(g => g.id === selectedGroupId);

  const getCategoryIcon = (cat: GroupCategory) => {
    switch(cat) {
      case 'COMMON': return <Server size={14} className="text-slate-500" />;
      case 'PRODUCTION': return <Package size={14} className="text-indigo-500" />;
      case 'QUALITY': return <ShieldCheck size={14} className="text-emerald-500" />;
      case 'HR': return <Users size={14} className="text-amber-500" />;
    }
  };

  const getCategoryName = (cat: GroupCategory) => {
    switch(cat) {
      case 'COMMON': return t.catCommon;
      case 'PRODUCTION': return t.catProduction;
      case 'QUALITY': return t.catQuality;
      case 'HR': return t.catHR;
    }
  };

  const handleSaveGroup = (data: CodeGroup) => {
    if (!data.code || !data.name) return alert(t.alertMissing);
    if (groups.find(g => g.id === data.id)) {
      setGroups(groups.map(g => g.id === data.id ? data : g));
    } else {
      setGroups([...groups, { ...data, id: `G-${Date.now()}` }]);
    }
    setGroupModal({ isOpen: false, data: null });
    alert(t.alertSaved);
  };

  const handleSaveDetail = (data: DetailCode) => {
    if (!data.code || !data.name) return alert(t.alertMissing);
    if (details.find(d => d.id === data.id)) {
      setDetails(details.map(d => d.id === data.id ? data : d));
    } else {
      setDetails([...details, { ...data, id: `D-${Date.now()}`, groupId: selectedGroupId }]);
    }
    setDetailModal({ isOpen: false, data: null });
    alert(t.alertSaved);
  };

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 font-sans text-slate-800">
      
      {/* 헤더 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-900 text-white rounded-xl"><Database size={28}/></div>
          <div>
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">{t.title}</h1>
            <p className="text-sm font-bold text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
      </div>

      {/* 메인 컨텐츠 영역 (좌우 분할) */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 h-[calc(100vh-180px)] min-h-[600px]">
        
        {/* 💡 좌측: 카테고리별 그룹 코드 리스트 */}
        <div className="w-full lg:w-[420px] flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden shrink-0">
          <div className="p-5 border-b border-slate-200 bg-slate-50 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 text-indigo-700">
                <FolderTree size={18} className="text-indigo-500"/>
                <h2 className="text-base font-black">{t.secGroup}</h2>
              </div>
              <button 
                onClick={() => setGroupModal({ isOpen: true, data: { id: '', category: 'COMMON', code: '', name: '', description: '', isActive: true } })}
                className="flex items-center gap-1 bg-white border border-indigo-200 text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-black shadow-sm hover:bg-indigo-50 transition-colors"
              >
                <Plus size={14}/> {t.btnNewGroup}
              </button>
            </div>
            <div className="relative">
              <input 
                type="text" value={searchGroup} onChange={e=>setSearchGroup(e.target.value)} 
                placeholder={t.searchGroup} 
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 transition-colors" 
              />
              <Search size={16} className="absolute left-3 top-2.5 text-slate-400"/>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 bg-slate-50/50">
            {/* 💡 카테고리 순회 렌더링 */}
            {(['COMMON', 'PRODUCTION', 'QUALITY', 'HR'] as GroupCategory[]).map(cat => {
              const catGroups = groupedGroups[cat];
              if (catGroups.length === 0) return null;

              return (
                <div key={cat} className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 px-1 border-b border-slate-200 pb-2 mb-1">
                    {getCategoryIcon(cat)}
                    <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider">{getCategoryName(cat)}</h3>
                    <span className="ml-auto text-[10px] font-bold text-slate-400 bg-slate-200 px-1.5 rounded-full">{catGroups.length}</span>
                  </div>
                  
                  {catGroups.map(g => (
                    <div 
                      key={g.id} 
                      onClick={() => setSelectedGroupId(g.id)}
                      className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex justify-between items-center group ${selectedGroupId === g.id ? 'bg-indigo-50 border-indigo-500 shadow-sm' : 'bg-white border-slate-200 hover:border-indigo-300'}`}
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${g.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>
                            {g.isActive ? t.statusActive : t.statusInactive}
                          </span>
                          <span className={`text-xs font-bold ${selectedGroupId === g.id ? 'text-indigo-500' : 'text-slate-500'}`}>{g.code}</span>
                        </div>
                        <h3 className={`text-sm font-black ${selectedGroupId === g.id ? 'text-indigo-900' : 'text-slate-800'}`}>{g.name}</h3>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setGroupModal({ isOpen: true, data: g }); }}
                        className={`p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity ${selectedGroupId === g.id ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                      >
                        <Edit size={16}/>
                      </button>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* 💡 우측: 상세 코드 리스트 */}
        <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {selectedGroupId ? (
            <>
              <div className="p-5 border-b border-slate-200 bg-white flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Layers size={20} className="text-slate-400"/>
                    <h2 className="text-lg font-black text-slate-800">
                      {selectedGroupInfo?.name} <span className="text-sm font-bold text-slate-400 ml-2">[{selectedGroupInfo?.code}]</span>
                    </h2>
                  </div>
                  <button 
                    onClick={() => {
                      if(!selectedGroupId) return alert(t.alertSelectGroup);
                      setDetailModal({ isOpen: true, data: { id: '', groupId: selectedGroupId, code: '', name: '', ref1: '', ref2: '', isActive: true } });
                    }}
                    className="flex items-center gap-1 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-black shadow-md hover:bg-indigo-700 transition-colors"
                  >
                    <Plus size={16}/> {t.btnNewDetail}
                  </button>
                </div>
                <div className="relative w-full lg:w-96">
                  <input 
                    type="text" value={searchDetail} onChange={e=>setSearchDetail(e.target.value)} 
                    placeholder={t.searchDetail} 
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors" 
                  />
                  <Search size={18} className="absolute left-3.5 top-2.5 text-slate-400"/>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-0">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs font-black text-slate-500 uppercase tracking-wider sticky top-0 z-10">
                    <tr>
                      <th className="p-4 pl-6 w-40">{t.colCode}</th>
                      <th className="p-4 w-72">{t.colName}</th>
                      <th className="p-4 w-64">{t.colRef}</th>
                      <th className="p-4 text-center w-32">{t.colStatus}</th>
                      <th className="p-4 text-center pr-6 w-32">{t.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredDetails.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 pl-6 font-black text-indigo-700">{item.code}</td>
                        <td className="p-4 font-bold text-slate-800">{item.name}</td>
                        <td className="p-4">
                          <div className="flex flex-col gap-1">
                            {item.ref1 && <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded w-fit">Ref1: {item.ref1}</span>}
                            {item.ref2 && <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded w-fit">Ref2: {item.ref2}</span>}
                            {!item.ref1 && !item.ref2 && <span className="text-xs text-slate-300">-</span>}
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          {item.isActive ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                              <CheckCircle size={12}/> {t.statusActive}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-black text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg">
                              <XCircle size={12}/> {t.statusInactive}
                            </span>
                          )}
                        </td>
                        <td className="p-4 text-center pr-6">
                          <button 
                            onClick={() => setDetailModal({ isOpen: true, data: item })}
                            className="p-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors shadow-sm"
                          >
                            <Edit size={16}/>
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredDetails.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-16 text-center">
                          <p className="font-black text-lg text-slate-400">등록된 상세 코드가 없습니다.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col justify-center items-center text-slate-400 bg-slate-50/50">
              <FolderTree size={64} className="mb-4 opacity-20"/>
              <p className="text-lg font-black">{t.msgNoDetail}</p>
            </div>
          )}
        </div>

      </div>

      {/* 💡 그룹 코드 추가/수정 모달 (카테고리 선택 포함) */}
      {groupModal.isOpen && groupModal.data && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center">
              <h2 className="text-lg font-black flex items-center gap-2"><FolderTree size={18}/> {t.modalGroupTitle}</h2>
              <button onClick={() => setGroupModal({ isOpen: false, data: null })} className="hover:bg-slate-700 p-1.5 rounded-lg"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-5 bg-slate-50">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblCategory} *</label>
                <select 
                  value={groupModal.data.category} 
                  onChange={e => setGroupModal({ ...groupModal, data: { ...groupModal.data!, category: e.target.value as GroupCategory } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold focus:border-indigo-500 focus:outline-none cursor-pointer"
                >
                  <option value="COMMON">{t.catCommon}</option>
                  <option value="PRODUCTION">{t.catProduction}</option>
                  <option value="QUALITY">{t.catQuality}</option>
                  <option value="HR">{t.catHR}</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblCode} *</label>
                <input type="text" value={groupModal.data.code} onChange={e => setGroupModal({ ...groupModal, data: { ...groupModal.data!, code: e.target.value.toUpperCase() } })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-black text-indigo-700 uppercase focus:border-indigo-500 focus:outline-none" placeholder="예: DEFECT_TYPE"/>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblName} *</label>
                <input type="text" value={groupModal.data.name} onChange={e => setGroupModal({ ...groupModal, data: { ...groupModal.data!, name: e.target.value } })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold focus:border-indigo-500 focus:outline-none" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblDesc}</label>
                <textarea value={groupModal.data.description} onChange={e => setGroupModal({ ...groupModal, data: { ...groupModal.data!, description: e.target.value } })} rows={2} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold focus:border-indigo-500 focus:outline-none resize-none" />
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                <label className="text-sm font-black text-slate-700">{t.lblUseYn}</label>
                <button onClick={() => setGroupModal({ ...groupModal, data: { ...groupModal.data!, isActive: !groupModal.data!.isActive } })} className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-black transition-colors ${groupModal.data.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                  {groupModal.data.isActive ? <ToggleRight size={20}/> : <ToggleLeft size={20}/>} {groupModal.data.isActive ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white">
              <button onClick={() => setGroupModal({ isOpen: false, data: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={() => handleSaveGroup(groupModal.data!)} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2"><Save size={16}/> {t.btnSave}</button>
            </div>
          </div>
        </div>
      )}

      {/* 💡 상세 코드 추가/수정 모달 */}
      {detailModal.isOpen && detailModal.data && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 border border-slate-700">
            <div className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center">
              <h2 className="text-lg font-black flex items-center gap-2"><Tag size={18}/> {t.modalDetailTitle}</h2>
              <button onClick={() => setDetailModal({ isOpen: false, data: null })} className="hover:bg-indigo-800 p-1.5 rounded-lg"><X size={20}/></button>
            </div>
            
            <div className="p-6 flex flex-col gap-4 bg-slate-50 overflow-y-auto max-h-[70vh]">
              <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-lg flex gap-2 items-center mb-2">
                <span className="text-xs font-black text-indigo-500">소속 그룹:</span>
                <span className="text-sm font-black text-indigo-900">{selectedGroupInfo?.name} [{selectedGroupInfo?.code}]</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblCode} *</label>
                <input type="text" value={detailModal.data.code} onChange={e => setDetailModal({ ...detailModal, data: { ...detailModal.data!, code: e.target.value.toUpperCase() } })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-black text-indigo-700 uppercase focus:border-indigo-500 focus:outline-none" placeholder="예: EA, KG"/>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-600">{t.lblName} *</label>
                <input type="text" value={detailModal.data.name} onChange={e => setDetailModal({ ...detailModal, data: { ...detailModal.data!, name: e.target.value } })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold focus:border-indigo-500 focus:outline-none" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblRef1}</label>
                  <input type="text" value={detailModal.data.ref1} onChange={e => setDetailModal({ ...detailModal, data: { ...detailModal.data!, ref1: e.target.value } })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold focus:border-indigo-500 focus:outline-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-600">{t.lblRef2}</label>
                  <input type="text" value={detailModal.data.ref2} onChange={e => setDetailModal({ ...detailModal, data: { ...detailModal.data!, ref2: e.target.value } })} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold focus:border-indigo-500 focus:outline-none" />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200 mt-2">
                <label className="text-sm font-black text-slate-700">{t.lblUseYn}</label>
                <button onClick={() => setDetailModal({ ...detailModal, data: { ...detailModal.data!, isActive: !detailModal.data!.isActive } })} className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-black transition-colors ${detailModal.data.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                  {detailModal.data.isActive ? <ToggleRight size={20}/> : <ToggleLeft size={20}/>} {detailModal.data.isActive ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-3 bg-white">
              <button onClick={() => setDetailModal({ isOpen: false, data: null })} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-black transition-colors">{t.btnCancel}</button>
              <button onClick={() => handleSaveDetail(detailModal.data!)} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2"><Save size={16}/> {t.btnSave}</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}