import { useState, useMemo } from 'react';
import { 
  FileBadge, Download, Printer, Search, 
  CheckCircle, Calendar, ShieldCheck, Building2
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: 'QC 품질 보증서', desc: '고객사 납품 제품에 대한 품질 보증서 발행 및 이력 관리',
    exportExcel: '엑셀 변환', printPdf: '보증서 인쇄',
    search: '보증서 번호 또는 고객사 검색',
  },
  EN: { 
    title: 'QC Assurance', desc: 'Issuance and tracking of Quality Assurance Certificates for customers',
    exportExcel: 'Export Excel', printPdf: 'Print Certificate',
    search: 'Search Cert No. or Customer',
  },
  VN: { 
    title: 'Chứng nhận Chất lượng (QC)', desc: 'Phát hành và theo dõi Chứng nhận Chất lượng cho khách hàng',
    exportExcel: 'Xuất Excel', printPdf: 'In Chứng nhận',
    search: 'Tìm số chứng nhận hoặc khách hàng',
  }
};

interface AssuranceCert {
  id: string;
  issueDate: string;
  customerName: string;
  productName: string;
  lotNo: string;
  qty: number;
  warrantyPeriod: string;
  status: '발행완료' | '기간만료';
}

export default function QcAssurance({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCertId, setSelectedCertId] = useState<string | null>('QA-202605-001');

  // 모의 데이터
  const [certs] = useState<AssuranceCert[]>([
    { id: 'QA-202605-001', issueDate: '2026-05-25', customerName: '(주)A테크', productName: '프레스 가공품 (A타입)', lotNo: 'LOT-2605-A01', qty: 6000, warrantyPeriod: '납품일로부터 1년', status: '발행완료' },
    { id: 'QA-202605-002', issueDate: '2026-05-20', customerName: '현대모비스', productName: '자동화 설비 파츠', lotNo: 'LOT-2605-M02', qty: 1500, warrantyPeriod: '납품일로부터 2년', status: '발행완료' },
    { id: 'QA-202604-015', issueDate: '2026-04-10', customerName: 'B공업', productName: '샘플 초도 물량', lotNo: 'LOT-2604-B01', qty: 500, warrantyPeriod: '납품일로부터 6개월', status: '발행완료' },
    { id: 'QA-202501-003', issueDate: '2025-01-15', customerName: '동국알미늄', productName: 'AL 압출 프레임', lotNo: 'LOT-2501-D05', qty: 3000, warrantyPeriod: '납품일로부터 1년', status: '기간만료' },
  ]);

  const filteredCerts = useMemo(() => {
    return certs.filter(c => 
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      c.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.productName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [certs, searchTerm]);

  const selectedCert = certs.find(c => c.id === selectedCertId);

  const handlePrintPdf = () => {
    if (!selectedCert) {
      alert('인쇄할 보증서를 선택해주세요.');
      return;
    }
    window.print();
  };

  const handleExportExcel = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `품질 보증서 발행 내역\n\n`;
    csvContent += `보증서번호,발행일자,고객사,품명,LOT 번호,수량,보증기간,상태\n`;

    filteredCerts.forEach(c => {
      csvContent += `${c.id},${c.issueDate},"${c.customerName}","${c.productName}",${c.lotNo},${c.qty},"${c.warrantyPeriod}",${c.status}\n`;
    });

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `품질보증서내역_${new Date().toISOString().split('T')[0]}.csv`,
          types: [{ description: 'CSV 엑셀 파일', accept: { 'text/csv': ['.csv'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
        alert('엑셀 파일이 성공적으로 저장되었습니다.');
      } else {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `품질보증서내역.csv`;
        link.click();
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error(err);
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* Header */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-teal-50 text-teal-600 rounded-xl"><FileBadge size={24}/></div>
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

      <div className="flex flex-col md:flex-row gap-6 flex-1 min-h-0 print:block">
        
        {/* Left: 보증서 리스트 */}
        <div className="md:w-1/3 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden min-h-0 print:hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <div className="relative w-full">
              <input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={t.search} className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-teal-500" />
              <Search size={14} className="absolute left-3 top-2.5 text-slate-400"/>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
            {filteredCerts.map(cert => (
              <div 
                key={cert.id} 
                onClick={() => setSelectedCertId(cert.id)}
                className={`w-full text-left p-4 rounded-xl cursor-pointer transition-all border ${selectedCertId === cert.id ? 'bg-teal-50 border-teal-200 shadow-sm' : 'hover:bg-slate-50 border-slate-100'}`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded ${cert.status === '발행완료' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>{cert.status}</span>
                  <span className="text-xs font-bold text-slate-500">{cert.issueDate}</span>
                </div>
                <p className={`text-sm font-black mb-1 ${selectedCertId === cert.id ? 'text-teal-800' : 'text-slate-800'}`}>{cert.customerName}</p>
                <p className="text-xs text-slate-600 truncate">{cert.productName}</p>
                <p className="text-[10px] font-mono text-slate-400 mt-2">{cert.id}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 품질 보증서 상세 및 인쇄 뷰 */}
        <div className="md:w-2/3 bg-slate-200 rounded-2xl shadow-inner border border-slate-300 flex flex-col min-h-0 overflow-y-auto print:bg-white print:border-none print:shadow-none print:w-full print:overflow-visible">
          {selectedCert ? (
            <div className="p-8 flex justify-center print:p-0">
              <div className="bg-white w-full max-w-[21cm] min-h-[29.7cm] p-12 shadow-lg border border-slate-300 relative print:shadow-none print:border-none print:p-0 print:m-0 flex flex-col">
                
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] print:opacity-[0.05]">
                  <ShieldCheck size={400} />
                </div>

                <div className="relative z-10 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-10">
                    <div>
                      <p className="text-sm font-bold text-slate-500 mb-1">문서번호: {selectedCert.id}</p>
                      <p className="text-sm font-bold text-slate-500">발행일자: {selectedCert.issueDate}</p>
                    </div>
                    <div className="flex items-center gap-2 text-slate-800">
                      <Building2 size={24} className="text-teal-700"/>
                      <span className="font-black text-xl italic tracking-tighter">IUES GLOBAL</span>
                    </div>
                  </div>

                  <div className="text-center mb-16 border-b-4 border-slate-900 pb-6">
                    <h1 className="text-4xl font-black text-slate-900 tracking-[0.5em] ml-[0.5em]">품질보증서</h1>
                    <p className="text-lg font-bold text-slate-600 tracking-widest mt-2 uppercase">Certificate of Quality Assurance</p>
                  </div>

                  <div className="mb-10 flex items-end gap-4 border-b border-slate-300 pb-2">
                    <span className="text-lg font-bold text-slate-600">수신 (To) :</span>
                    <span className="text-2xl font-black text-slate-900">{selectedCert.customerName} 귀하</span>
                  </div>

                  <table className="w-full border-collapse border-2 border-slate-900 mb-10 text-sm">
                    <tbody>
                      <tr>
                        <th className="border border-slate-900 bg-slate-100 p-3 w-1/4 font-black">품 명<br/><span className="text-[10px] text-slate-500 font-normal">Product Name</span></th>
                        <td className="border border-slate-900 p-3 font-bold text-slate-800" colSpan={3}>{selectedCert.productName}</td>
                      </tr>
                      <tr>
                        <th className="border border-slate-900 bg-slate-100 p-3 font-black">LOT 번호<br/><span className="text-[10px] text-slate-500 font-normal">Lot No.</span></th>
                        <td className="border border-slate-900 p-3 font-mono font-bold text-slate-700">{selectedCert.lotNo}</td>
                        <th className="border border-slate-900 bg-slate-100 p-3 font-black w-1/4">납품 수량<br/><span className="text-[10px] text-slate-500 font-normal">Quantity</span></th>
                        <td className="border border-slate-900 p-3 font-bold text-slate-700">{selectedCert.qty.toLocaleString()} EA</td>
                      </tr>
                      <tr>
                        <th className="border border-slate-900 bg-slate-100 p-3 font-black">보증 기간<br/><span className="text-[10px] text-slate-500 font-normal">Warranty</span></th>
                        <td className="border border-slate-900 p-3 font-black text-teal-700" colSpan={3}>{selectedCert.warrantyPeriod}</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="flex-1 space-y-4 text-slate-700 text-sm leading-relaxed">
                    <p>당사는 상기 제품이 당사의 엄격한 품질 관리 기준(ISO 9001) 및 검사 규격을 통과한 합격품임을 증명합니다.</p>
                    <p>명시된 보증 기간 내에 정상적인 사용 상태에서 발생한 재질 및 제조상의 결함에 대해서는 당사의 책임 하에 무상으로 교환 또는 수리해 드릴 것을 약속합니다.</p>
                    <p className="font-bold mt-4 text-slate-900">[보증 제외 사항]</p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-600">
                      <li>사용자의 고의 또는 과실로 인한 제품의 훼손 및 파손</li>
                      <li>당사가 승인하지 않은 부적절한 개조, 수리 또는 용도 외 사용</li>
                      <li>천재지변(화재, 수해, 지진 등)으로 인한 제품의 손상</li>
                      <li>보관 기준을 준수하지 않아 발생한 변질 및 부식</li>
                    </ul>
                  </div>

                  <div className="mt-16 text-center relative">
                    <p className="text-lg font-bold text-slate-800 mb-8">위와 같이 품질을 보증합니다.</p>
                    <div className="flex justify-end items-center pr-10">
                      <div className="text-right">
                        <p className="text-sm font-bold text-slate-600 mb-1">발행처</p>
                        <p className="text-2xl font-black text-slate-900 tracking-wider">(주) IUES 글로벌</p>
                        <p className="text-sm font-bold text-slate-600 mt-1">대표이사  김 대 표</p>
                      </div>
                      <div className="w-20 h-20 border-4 border-red-600 rounded-full flex items-center justify-center absolute right-8 bottom-[-10px] opacity-90 transform -rotate-12">
                        <div className="text-red-600 font-black text-[10px] leading-tight text-center tracking-tighter">
                          (주)IUES<br/>글로벌<br/>대표이사
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 print:hidden">
              <FileBadge size={48} className="mb-4 opacity-20"/>
              <p className="font-bold text-lg">보증서를 선택해주세요</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}