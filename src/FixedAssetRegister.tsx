import { useState, useMemo } from 'react';
import { 
  Archive, Download, Printer, Search, Filter, 
  CheckCircle, Plus, FileText, Calculator, Building2
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '고정자산관리대장', desc: '회계 전표 연동 유형/무형자산 취득, 감가상각 및 장부가액 통합 관리',
    exportExcel: '엑셀 변환', printPdf: 'PDF 출력',
    assetCode: '자산번호', assetName: '자산명', accCode: '계정과목',
    acqDate: '취득일자', acqCost: '취득원가', depMethod: '상각방법',
    usefulLife: '내용연수', accDep: '감가상각누계액', bookValue: '장부가액(미상각잔액)',
  },
  EN: { 
    title: 'Fixed Asset Register', desc: 'Integrated management of fixed assets, depreciation, and book values',
    exportExcel: 'Export Excel', printPdf: 'Print PDF',
    assetCode: 'Asset ID', assetName: 'Asset Name', accCode: 'Account',
    acqDate: 'Acq. Date', acqCost: 'Acq. Cost', depMethod: 'Dep. Method',
    usefulLife: 'Useful Life', accDep: 'Accumulated Dep.', bookValue: 'Book Value',
  },
  VN: { 
    title: 'Sổ tài sản cố định', desc: 'Quản lý tài sản cố định, khấu hao và giá trị ghi sổ',
    exportExcel: 'Xuất Excel', printPdf: 'In PDF',
    assetCode: 'Mã TS', assetName: 'Tên TS', accCode: 'Tài khoản',
    acqDate: 'Ngày mua', acqCost: 'Nguyên giá', depMethod: 'PP Khấu hao',
    usefulLife: 'Thời gian SD', accDep: 'Khấu hao lũy kế', bookValue: 'Giá trị ghi sổ',
  }
};

interface FixedAsset {
  id: string;          // 자산번호
  name: string;        // 자산명
  accCode: string;     // 계정코드
  accName: string;     // 계정명
  acqDate: string;     // 취득일자
  acqCost: number;     // 취득원가
  depMethod: string;   // 상각방법 (정액법, 정률법, 비상각)
  usefulLife: number;  // 내용연수 (년)
  accDep: number;      // 감가상각누계액
  slipId: string;      // 연동된 회계전표 번호
  status: '사용중' | '매각/폐기';
}

export default function FixedAssetRegister({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [filterAcc, setFilterAcc] = useState('ALL');

  // 💡 [데이터] 회계 전표에서 자산 계정으로 기표된 내역이 연동된 시뮬레이션 데이터
  const [assets] = useState<FixedAsset[]>([
    { id: 'FA-201-001', name: '김해 본사 공장 부지', accCode: '201', accName: '토지', acqDate: '2015-05-10', acqCost: 3519025720, depMethod: '비상각', usefulLife: 0, accDep: 0, slipId: 'SLIP-150510-01', status: '사용중' },
    { id: 'FA-202-001', name: '본사 공장동 건물', accCode: '202', accName: '건물', acqDate: '2015-08-20', acqCost: 2073779790, depMethod: '정액법', usefulLife: 40, accDep: 991545561, slipId: 'SLIP-150820-03', status: '사용중' },
    { id: 'FA-206-001', name: 'CNC 절곡기 (Amada)', accCode: '206', accName: '기계장치', acqDate: '2021-03-15', acqCost: 850000000, depMethod: '정률법', usefulLife: 8, accDep: 512000000, slipId: 'SLIP-210315-02', status: '사용중' },
    { id: 'FA-206-002', name: '레이저 커팅기 (Trumpf)', accCode: '206', accName: '기계장치', acqDate: '2022-06-10', acqCost: 1200000000, depMethod: '정률법', usefulLife: 8, accDep: 650000000, slipId: 'SLIP-220610-05', status: '사용중' },
    { id: 'FA-208-001', name: '영업용 차량 (제네시스 G80)', accCode: '208', accName: '차량운반구', acqDate: '2023-01-20', acqCost: 75000000, depMethod: '정액법', usefulLife: 5, accDep: 30000000, slipId: 'SLIP-230120-01', status: '사용중' },
    { id: 'FA-208-002', name: '물류 5톤 트럭', accCode: '208', accName: '차량운반구', acqDate: '2020-09-05', acqCost: 85000000, depMethod: '정액법', usefulLife: 5, accDep: 85000000, slipId: 'SLIP-200905-04', status: '매각/폐기' },
    { id: 'FA-230-001', name: 'IUES 전사 ERP 라이선스', accCode: '230', accName: '소프트웨어', acqDate: '2025-12-01', acqCost: 50792634, depMethod: '정액법', usefulLife: 5, accDep: 10158526, slipId: 'SLIP-251201-08', status: '사용중' },
  ]);

  const formatNum = (num: number) => num.toLocaleString('ko-KR');

  // 데이터 필터링 및 장부가액 계산
  const filteredAssets = useMemo(() => {
    return assets.filter(asset => {
      const matchSearch = asset.name.includes(searchTerm) || asset.id.includes(searchTerm) || asset.slipId.includes(searchTerm);
      const matchAcc = filterAcc === 'ALL' || asset.accCode === filterAcc;
      return matchSearch && matchAcc && asset.status === '사용중'; // 기본적으로 사용중인 자산만 조회
    }).map(asset => ({
      ...asset,
      bookValue: asset.acqCost - asset.accDep
    }));
  }, [assets, searchTerm, filterAcc]);

  // 대시보드 요약 수치 연산
  const summary = useMemo(() => {
    const totalAcq = filteredAssets.reduce((sum, a) => sum + a.acqCost, 0);
    const totalDep = filteredAssets.reduce((sum, a) => sum + a.accDep, 0);
    const totalBook = filteredAssets.reduce((sum, a) => sum + a.bookValue, 0);
    return { totalAcq, totalDep, totalBook };
  }, [filteredAssets]);

  // 💡 PDF 출력
  const handlePrintPdf = () => {
    window.print();
  };

  // 💡 엑셀 변환 (탐색기 저장 지원)
  const handleExportExcel = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `고정자산관리대장\n\n`;
    csvContent += `자산번호,계정과목,자산명,취득일자,상각방법,내용연수,취득원가,감가상각누계액,장부가액,전표번호\n`;

    filteredAssets.forEach(row => {
      csvContent += `${row.id},[${row.accCode}] ${row.accName},"${row.name}",${row.acqDate},${row.depMethod},${row.usefulLife > 0 ? row.usefulLife+'년' : '-'},${row.acqCost},${row.accDep},${row.bookValue},${row.slipId}\n`;
    });
    csvContent += `\n합계,,,,, ,${summary.totalAcq},${summary.totalDep},${summary.totalBook},\n`;

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `고정자산관리대장_${new Date().toISOString().split('T')[0]}.csv`,
          types: [{ description: 'CSV 엑셀 파일', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
        alert('고정자산관리대장이 성공적으로 저장되었습니다.');
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `고정자산관리대장.csv`;
        link.click();
        URL.revokeObjectURL(link.href);
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error(err);
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* Header (인쇄 시 숨김) */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><Archive size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportExcel} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-2 transition-colors">
            <Download size={14}/> {t.exportExcel}
          </button>
          <button onClick={handlePrintPdf} className="px-4 py-2 bg-[#1d4f82] hover:bg-[#153a61] text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-colors shadow-sm">
            <Printer size={14}/> {t.printPdf}
          </button>
        </div>
      </div>

      {/* 필터 및 검색 (인쇄 시 숨김) */}
      <div className="print:hidden flex flex-wrap items-center gap-4 shrink-0 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="relative w-64">
          <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder="자산명, 자산번호, 전표번호 검색..." className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:border-violet-500 transition-colors" />
          <Search size={14} className="absolute left-3 top-2.5 text-slate-400"/>
        </div>
        
        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
          <Filter size={16} className="text-slate-400 ml-2" />
          <select value={filterAcc} onChange={e=>setFilterAcc(e.target.value)} className="bg-transparent text-sm font-bold text-violet-700 outline-none w-40 cursor-pointer">
            <option value="ALL">모든 자산 계정</option>
            <option value="201">[201] 토지</option>
            <option value="202">[202] 건물</option>
            <option value="204">[204] 구축물</option>
            <option value="206">[206] 기계장치</option>
            <option value="208">[208] 차량운반구</option>
            <option value="212">[212] 비품</option>
            <option value="230">[230] 소프트웨어</option>
          </select>
        </div>

        <div className="ml-auto">
          <button className="px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-black rounded-lg text-xs flex items-center gap-1.5 transition-colors border border-indigo-200 shadow-sm">
            <Plus size={14}/> 신규 자산 등록 (수기)
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-y-auto custom-scrollbar p-6 print:p-0 print:border-none print:shadow-none">
        
        {/* 인쇄 전용 헤더 */}
        <div className="hidden print:block text-center border-b-4 border-slate-800 pb-4 mb-6">
          <h1 className="text-2xl font-black text-slate-900 tracking-widest">고 정 자 산 관 리 대 장</h1>
          <p className="text-sm font-bold text-slate-600 mt-2">기준일: {new Date().toISOString().split('T')[0]}</p>
          <div className="flex justify-between items-end mt-4">
            <p className="text-sm font-black text-slate-800">법인명: (주) IUES 글로벌</p>
            <p className="text-xs font-bold text-slate-500">(단위: 원)</p>
          </div>
        </div>

        {/* 요약 대시보드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 print:mb-4">
          <div className="p-5 rounded-2xl border border-blue-100 bg-blue-50 flex flex-col justify-between print:border-slate-400 print:bg-white print:border-2">
            <span className="text-sm font-black text-blue-800 print:text-black">총 취득원가 합계</span>
            <span className="text-2xl font-black text-blue-700 mt-2 print:text-black text-right">{formatNum(summary.totalAcq)}</span>
          </div>
          <div className="p-5 rounded-2xl border border-rose-100 bg-rose-50 flex flex-col justify-between print:border-slate-400 print:bg-white print:border-2">
            <span className="text-sm font-black text-rose-800 print:text-black">감가상각누계액 합계</span>
            <span className="text-2xl font-black text-rose-700 mt-2 print:text-black text-right">{formatNum(summary.totalDep)}</span>
          </div>
          <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50 shadow-sm flex flex-col justify-between print:border-slate-800 print:bg-white print:border-2">
            <span className="text-sm font-black text-emerald-900 print:text-black flex items-center gap-2">
              <Calculator size={16} className="print:hidden"/> 총 장부가액 (미상각잔액)
            </span>
            <span className="text-3xl font-black text-emerald-700 mt-2 print:text-black text-right">{formatNum(summary.totalBook)}</span>
          </div>
        </div>

        {/* 자산 목록 테이블 */}
        <div className="border border-slate-200 rounded-xl overflow-hidden print:border-slate-800 print:border-2">
          <table className="w-full text-left text-sm print:text-[11px]">
            <thead className="bg-slate-50 border-b-2 border-slate-300 print:bg-slate-100">
              <tr>
                <th className="p-3 font-black text-slate-600 print:text-black">{t.assetCode}</th>
                <th className="p-3 font-black text-slate-600 print:text-black w-48">{t.assetName}</th>
                <th className="p-3 font-black text-slate-600 print:text-black">{t.accCode}</th>
                <th className="p-3 font-black text-slate-600 print:text-black text-center">{t.acqDate}</th>
                <th className="p-3 font-black text-slate-600 print:text-black text-center">상각/연수</th>
                <th className="p-3 font-black text-blue-700 text-right print:text-black">{t.acqCost}</th>
                <th className="p-3 font-black text-rose-700 text-right print:text-black">{t.accDep}</th>
                <th className="p-3 font-black text-emerald-700 text-right bg-emerald-50/50 print:bg-transparent print:text-black">{t.bookValue}</th>
                <th className="p-3 font-black text-slate-600 text-center print:hidden">연동 전표</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 print:divide-slate-400">
              {filteredAssets.map(asset => (
                <tr key={asset.id} className="hover:bg-slate-50 transition-colors print:hover:bg-transparent">
                  <td className="p-3 font-bold text-slate-500">{asset.id}</td>
                  <td className="p-3 font-black text-slate-800">{asset.name}</td>
                  <td className="p-3 text-slate-600 font-bold">[{asset.accCode}] {asset.accName}</td>
                  <td className="p-3 text-center text-slate-600 font-medium">{asset.acqDate}</td>
                  <td className="p-3 text-center text-slate-600">
                    <span className="font-bold">{asset.depMethod}</span>
                    {asset.usefulLife > 0 && <span className="text-xs text-slate-400 ml-1">({asset.usefulLife}년)</span>}
                  </td>
                  <td className="p-3 text-right font-bold text-blue-600 print:text-black">{formatNum(asset.acqCost)}</td>
                  <td className="p-3 text-right font-bold text-rose-500 print:text-black">{asset.accDep > 0 ? formatNum(asset.accDep) : '-'}</td>
                  <td className="p-3 text-right font-black text-emerald-700 bg-emerald-50/20 print:bg-transparent print:text-black">{formatNum(asset.bookValue)}</td>
                  <td className="p-3 text-center print:hidden">
                    <span className="px-2 py-1 bg-slate-100 border border-slate-200 rounded text-[10px] font-mono text-slate-500 cursor-pointer hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                      {asset.slipId}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredAssets.length === 0 && (
                <tr><td colSpan={9} className="p-10 text-center text-slate-400 font-bold">등록된 자산이 없습니다.</td></tr>
              )}
            </tbody>
            {/* 누계 푸터 */}
            <tfoot className="bg-slate-100 border-t-2 border-slate-400 print:bg-slate-200">
              <tr>
                <td colSpan={5} className="p-3 text-center font-black text-slate-800">합 계 (Total)</td>
                <td className="p-3 text-right font-black text-blue-700 print:text-black">{formatNum(summary.totalAcq)}</td>
                <td className="p-3 text-right font-black text-rose-700 print:text-black">{formatNum(summary.totalDep)}</td>
                <td className="p-3 text-right font-black text-emerald-800 print:text-black bg-emerald-100/50 print:bg-transparent">{formatNum(summary.totalBook)}</td>
                <td className="print:hidden"></td>
              </tr>
            </tfoot>
          </table>
        </div>

      </div>
    </div>
  );
}