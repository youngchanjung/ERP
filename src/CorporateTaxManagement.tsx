import { useState, useMemo } from 'react';
import { 
  Landmark, Download, Printer, Calendar, 
  FileText, Calculator, Building2, Search, ArrowRight
} from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '법인세 관리 (Corporate Tax)', desc: '결산 당기순이익 기반 세무조정계산서 작성 및 법인세 신고 데이터 산출',
    tabAdjust: '소득금액조정합계표', tabReturn: '과세표준 및 세액신고서',
    exportExcel: '엑셀 변환', printPdf: 'PDF 출력',
  },
  EN: { 
    title: 'Corporate Tax Management', desc: 'Tax reconciliation and corporate tax return data generation based on net income',
    tabAdjust: 'Income Adjustment Summary', tabReturn: 'Tax Base & Return Form',
    exportExcel: 'Export Excel', printPdf: 'Print PDF',
  },
  VN: { 
    title: 'Quản lý Thuế TNDN', desc: 'Điều chỉnh thuế và tạo dữ liệu tờ khai thuế TNDN dựa trên lợi nhuận thuần',
    tabAdjust: 'Bảng tổng hợp điều chỉnh', tabReturn: 'Tờ khai Thuế TNDN',
    exportExcel: 'Xuất Excel', printPdf: 'In PDF',
  }
};

interface AdjustmentItem {
  type: '익금산입' | '손금산입';
  subject: string;
  amount: number;
  disposal: '유보' | '사외유출' | '기타' | '기타사외유출';
}

export default function CorporateTaxManagement({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [activeTab, setActiveTab] = useState<'ADJUSTMENT' | 'RETURN'>('ADJUSTMENT');
  const [targetYear, setTargetYear] = useState('2026');

  const formatNum = (num: number) => num.toLocaleString('ko-KR');

  // 💡 [Data 1] 세무조정 데이터 시뮬레이션 (인사/급여, 자산, 회계 모듈 연동 결과 가정)
  const adjustments: AdjustmentItem[] = [
    { type: '익금산입', subject: '감가상각비 한도초과액 (고정자산 연동)', amount: 15000000, disposal: '유보' },
    { type: '익금산입', subject: '접대비 한도초과액 (법인카드 내역 연동)', amount: 3500000, disposal: '기타사외유출' },
    { type: '익금산입', subject: '법인세비용 (재무제표 연동)', amount: 25000000, disposal: '기타사외유출' },
    { type: '손금산입', subject: '퇴직연금 충당금 손금산입 (인사 연동)', amount: 12000000, disposal: '유보' },
    { type: '손금산입', subject: '전기 감가상각비 한도초과액 추인', amount: 5000000, disposal: '유보' },
  ];

  // 💡 [Logic] 법인세 과세표준 및 세액 계산 엔진 (2026년 기준 법인세율 적용: 2억 이하 9%, 200억 이하 19%)
  const taxData = useMemo(() => {
    const netIncome = 250000000; // 결산서상 당기순이익 (재무제표 연동 가정)
    
    let additionTotal = 0; // 익금산입 및 손금불산입
    let deductionTotal = 0; // 손금산입 및 익금불산입
    
    adjustments.forEach(item => {
      if (item.type === '익금산입') additionTotal += item.amount;
      if (item.type === '손금산입') deductionTotal += item.amount;
    });

    const adjustedIncome = netIncome + additionTotal - deductionTotal; // 차가감소득금액
    const deficitDeduction = 0; // 이월결손금
    const taxBase = adjustedIncome - deficitDeduction; // 과세표준

    // 산출세액 계산
    let calculatedTax = 0;
    if (taxBase <= 200000000) {
      calculatedTax = taxBase * 0.09;
    } else {
      calculatedTax = (200000000 * 0.09) + ((taxBase - 200000000) * 0.19);
    }

    const taxCredits = 5000000; // 세액공제/감면 (중소기업 특별세액감면 등)
    const interimPrepayment = 10000000; // 중간예납세액
    const withholdingTax = 1500000; // 원천납부세액 (이자수익 등)
    
    const totalPrepaid = interimPrepayment + withholdingTax;
    const finalTaxPayable = calculatedTax - taxCredits - totalPrepaid; // 차감납부할세액

    return {
      netIncome, additionTotal, deductionTotal, adjustedIncome, 
      deficitDeduction, taxBase, calculatedTax, taxCredits, 
      interimPrepayment, withholdingTax, totalPrepaid, finalTaxPayable
    };
  }, [adjustments]);

  // 💡 [기능 1] 인쇄
  const handlePrintPdf = () => window.print();

  // 💡 [기능 2] 엑셀 변환 (탐색기 저장)
  const handleExportExcel = async () => {
    let csvContent = '\uFEFF'; 
    csvContent += `법인세 관리 - ${activeTab === 'ADJUSTMENT' ? '소득금액조정합계표' : '과세표준 및 세액신고서'}\n`;
    csvContent += `귀속사업연도,${targetYear}년\n\n`;

    if (activeTab === 'ADJUSTMENT') {
      csvContent += `[익금산입 및 손금불산입]\n`;
      csvContent += `과목,금액,소득처분\n`;
      adjustments.filter(a => a.type === '익금산입').forEach(row => {
        csvContent += `"${row.subject}",${row.amount},${row.disposal}\n`;
      });
      csvContent += `익금 합계,${taxData.additionTotal},\n\n`;

      csvContent += `[손금산입 및 익금불산입]\n`;
      csvContent += `과목,금액,소득처분\n`;
      adjustments.filter(a => a.type === '손금산입').forEach(row => {
        csvContent += `"${row.subject}",${row.amount},${row.disposal}\n`;
      });
      csvContent += `손금 합계,${taxData.deductionTotal},\n`;
    } else {
      csvContent += `구분,금액\n`;
      csvContent += `1. 결산서상 당기순이익,${taxData.netIncome}\n`;
      csvContent += `2. 익금산입,${taxData.additionTotal}\n`;
      csvContent += `3. 손금산입,${taxData.deductionTotal}\n`;
      csvContent += `4. 차가감 소득금액,${taxData.adjustedIncome}\n`;
      csvContent += `5. 기부금 한도초과 등,0\n`;
      csvContent += `6. 각 사업연도 소득금액,${taxData.adjustedIncome}\n`;
      csvContent += `7. 이월결손금,${taxData.deficitDeduction}\n`;
      csvContent += `8. 과세표준,${taxData.taxBase}\n`;
      csvContent += `9. 산출세액,${taxData.calculatedTax}\n`;
      csvContent += `10. 최저한세 적용감면/공제,${taxData.taxCredits}\n`;
      csvContent += `11. 가산세,0\n`;
      csvContent += `12. 기납부세액 (중간예납/원천),${taxData.totalPrepaid}\n`;
      csvContent += `13. 차감납부할세액,${taxData.finalTaxPayable}\n`;
    }

    try {
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `법인세_${activeTab}_${targetYear}.csv`,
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
        link.download = `법인세_${activeTab}.csv`;
        link.click();
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error(err);
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* Header (Print Hidden) */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><Landmark size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportExcel} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-2 transition-colors"><Download size={14}/> {t.exportExcel}</button>
          <button onClick={handlePrintPdf} className="px-4 py-2 bg-[#1d4f82] hover:bg-[#153a61] text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-colors shadow-sm"><Printer size={14}/> {t.printPdf}</button>
        </div>
      </div>

      {/* Control Panel (Print Hidden) */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-4 shrink-0 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex bg-slate-100 p-1 rounded-xl gap-1">
          <button onClick={() => setActiveTab('ADJUSTMENT')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'ADJUSTMENT' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><Calculator size={16}/> {t.tabAdjust}</button>
          <button onClick={() => setActiveTab('RETURN')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'RETURN' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}><FileText size={16}/> {t.tabReturn}</button>
        </div>
        
        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
          <Calendar size={16} className="text-slate-400 ml-2" />
          <select value={targetYear} onChange={e=>setTargetYear(e.target.value)} className="bg-transparent text-sm font-bold text-slate-700 outline-none cursor-pointer px-2 py-1 border-none">
            <option value="2025">2025 사업연도</option>
            <option value="2026">2026 사업연도 (당기)</option>
          </select>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-y-auto custom-scrollbar p-6 print:p-0 print:border-none print:shadow-none">
        
        <div className="max-w-5xl mx-auto">
          {/* Print Header */}
          <div className="hidden print:block text-center border-b-4 border-slate-800 pb-4 mb-6">
            <h1 className="text-3xl font-black text-slate-900 tracking-widest">
              {activeTab === 'ADJUSTMENT' ? '[별지 제15호 서식] 소득금액조정합계표' : '[별지 제1호 서식] 법인세 과세표준 및 세액신고서'}
            </h1>
            <p className="text-sm font-bold text-slate-600 mt-2">귀속 사업연도: {targetYear}년 01월 01일 ~ {targetYear}년 12월 31일</p>
            <div className="flex justify-between items-end mt-6">
              <p className="text-sm font-black text-slate-800">법인명: (주) IUES 글로벌 (123-81-45678)</p>
              <p className="text-xs font-bold text-slate-500">(단위: 원)</p>
            </div>
          </div>

          {/* 💡 탭 1: 소득금액조정합계표 */}
          {activeTab === 'ADJUSTMENT' && (
            <div className="flex flex-col md:flex-row gap-6">
              {/* 익금산입 */}
              <div className="flex-1">
                <h3 className="text-lg font-black text-blue-900 bg-blue-100 p-3 text-center border-2 border-slate-800 border-b-0 print:border-b-2">1. 익금산입 및 손금불산입</h3>
                <table className="w-full text-sm border-2 border-slate-800 text-center print:text-xs">
                  <thead className="bg-slate-100 border-b border-slate-800">
                    <tr><th className="p-2 border-r border-slate-400">과 목</th><th className="p-2 border-r border-slate-400 w-32">금 액</th><th className="p-2 w-24">소득처분</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-300">
                    {adjustments.filter(a => a.type === '익금산입').map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 print:hover:bg-transparent">
                        <td className="p-3 border-r border-slate-400 text-left font-bold">{item.subject}</td>
                        <td className="p-3 border-r border-slate-400 text-right font-black text-blue-700">{formatNum(item.amount)}</td>
                        <td className="p-3 font-bold text-slate-600">{item.disposal}</td>
                      </tr>
                    ))}
                    {/* 빈칸 채우기 */}
                    {[...Array(5 - adjustments.filter(a => a.type === '익금산입').length)].map((_, i) => (
                      <tr key={`empty-add-${i}`}><td className="p-5 border-r border-slate-400"></td><td className="border-r border-slate-400"></td><td></td></tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-blue-50 border-t-2 border-slate-800">
                    <tr>
                      <td className="p-3 font-black text-blue-900 border-r border-slate-400 text-center">계 (합계)</td>
                      <td className="p-3 text-right font-black text-blue-800 text-lg border-r border-slate-400">{formatNum(taxData.additionTotal)}</td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* 손금산입 */}
              <div className="flex-1">
                <h3 className="text-lg font-black text-rose-900 bg-rose-100 p-3 text-center border-2 border-slate-800 border-b-0 print:border-b-2">2. 손금산입 및 익금불산입</h3>
                <table className="w-full text-sm border-2 border-slate-800 text-center print:text-xs">
                  <thead className="bg-slate-100 border-b border-slate-800">
                    <tr><th className="p-2 border-r border-slate-400">과 목</th><th className="p-2 border-r border-slate-400 w-32">금 액</th><th className="p-2 w-24">소득처분</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-300">
                    {adjustments.filter(a => a.type === '손금산입').map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 print:hover:bg-transparent">
                        <td className="p-3 border-r border-slate-400 text-left font-bold">{item.subject}</td>
                        <td className="p-3 border-r border-slate-400 text-right font-black text-rose-700">{formatNum(item.amount)}</td>
                        <td className="p-3 font-bold text-slate-600">{item.disposal}</td>
                      </tr>
                    ))}
                    {/* 빈칸 채우기 */}
                    {[...Array(5 - adjustments.filter(a => a.type === '손금산입').length)].map((_, i) => (
                      <tr key={`empty-ded-${i}`}><td className="p-5 border-r border-slate-400"></td><td className="border-r border-slate-400"></td><td></td></tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-rose-50 border-t-2 border-slate-800">
                    <tr>
                      <td className="p-3 font-black text-rose-900 border-r border-slate-400 text-center">계 (합계)</td>
                      <td className="p-3 text-right font-black text-rose-800 text-lg border-r border-slate-400">{formatNum(taxData.deductionTotal)}</td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {/* 💡 탭 2: 법인세 과세표준 및 세액신고서 */}
          {activeTab === 'RETURN' && (
            <div className="border-2 border-slate-800 bg-white p-2">
              <table className="w-full text-sm border-collapse border border-slate-800 print:text-[12px]">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-2 border border-slate-800 w-16">구 분</th>
                    <th className="p-2 border border-slate-800 w-64">항 목</th>
                    <th className="p-2 border border-slate-800">금 액</th>
                  </tr>
                </thead>
                <tbody>
                  {/* 과세표준 계산 */}
                  <tr><td rowSpan={6} className="border border-slate-800 text-center font-black bg-slate-50 writing-vertical-rl">과세표준계산</td><td className="p-3 border border-slate-800 font-bold">1. 결산서상 당기순이익</td><td className="p-3 border border-slate-800 text-right font-black">{formatNum(taxData.netIncome)}</td></tr>
                  <tr><td className="p-3 border border-slate-800 text-blue-700 font-bold flex items-center gap-2"><Plus size={14}/> 2. 익금산입 및 손금불산입</td><td className="p-3 border border-slate-800 text-right font-bold text-blue-700">{formatNum(taxData.additionTotal)}</td></tr>
                  <tr><td className="p-3 border border-slate-800 text-rose-700 font-bold flex items-center gap-2">- 3. 손금산입 및 익금불산입</td><td className="p-3 border border-slate-800 text-right font-bold text-rose-700">△ {formatNum(taxData.deductionTotal)}</td></tr>
                  <tr className="bg-slate-50"><td className="p-3 border border-slate-800 font-black">4. 차가감 소득금액 (1+2-3)</td><td className="p-3 border border-slate-800 text-right font-black">{formatNum(taxData.adjustedIncome)}</td></tr>
                  <tr><td className="p-3 border border-slate-800 text-rose-700 font-bold flex items-center gap-2">- 5. 기부금 한도초과이월액 송금산입 등</td><td className="p-3 border border-slate-800 text-right font-bold">0</td></tr>
                  <tr className="bg-slate-100"><td className="p-3 border border-slate-800 font-black">6. 각 사업연도 소득금액 (4-5)</td><td className="p-3 border border-slate-800 text-right font-black text-lg">{formatNum(taxData.adjustedIncome)}</td></tr>
                  
                  <tr><td rowSpan={2} className="border border-slate-800 text-center font-black bg-slate-50"></td><td className="p-3 border border-slate-800 text-rose-700 font-bold flex items-center gap-2">- 7. 이월결손금</td><td className="p-3 border border-slate-800 text-right font-bold">0</td></tr>
                  <tr className="bg-indigo-50 print:bg-indigo-100"><td className="p-3 border border-slate-800 font-black text-indigo-900">8. 과 세 표 준 (6-7)</td><td className="p-3 border border-slate-800 text-right font-black text-xl text-indigo-700">{formatNum(taxData.taxBase)}</td></tr>

                  {/* 세액 계산 */}
                  <tr><td rowSpan={6} className="border border-slate-800 text-center font-black bg-slate-50 writing-vertical-rl">세액계산</td><td className="p-3 border border-slate-800 font-bold">9. 산출세액 (세율 9%, 19% 적용)</td><td className="p-3 border border-slate-800 text-right font-black">{formatNum(taxData.calculatedTax)}</td></tr>
                  <tr><td className="p-3 border border-slate-800 text-rose-700 font-bold flex items-center gap-2">- 10. 최저한세 적용대상 공제감면세액</td><td className="p-3 border border-slate-800 text-right font-bold">△ {formatNum(taxData.taxCredits)}</td></tr>
                  <tr><td className="p-3 border border-slate-800 text-blue-700 font-bold flex items-center gap-2"><Plus size={14}/> 11. 가산세액</td><td className="p-3 border border-slate-800 text-right font-bold">0</td></tr>
                  <tr className="bg-slate-50"><td className="p-3 border border-slate-800 font-black">12. 총부담할세액 (9-10+11)</td><td className="p-3 border border-slate-800 text-right font-black">{formatNum(taxData.calculatedTax - taxData.taxCredits)}</td></tr>
                  <tr><td className="p-3 border border-slate-800 text-rose-700 font-bold flex items-center gap-2">- 13. 기납부세액 (중간예납/원천징수)</td><td className="p-3 border border-slate-800 text-right font-bold text-rose-700">△ {formatNum(taxData.totalPrepaid)}</td></tr>
                  
                  <tr className="bg-slate-800 text-white print:bg-white print:text-black print:border-double"><td className="p-4 border border-slate-800 font-black text-lg">14. 차 감 납 부 할 세 액 (12-13)</td><td className="p-4 border border-slate-800 text-right font-black text-2xl text-emerald-400 print:text-black">{formatNum(taxData.finalTaxPayable)}</td></tr>
                </tbody>
              </table>

              <div className="mt-8 text-right text-sm font-bold p-4">
                <p>「법인세법」 제60조제1항에 따라 위와 같이 신고합니다.</p>
                <p className="mt-4">2027년 3월 31일</p>
                <p className="mt-2 text-base">신고인 : (주) IUES 글로벌 (인)</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}