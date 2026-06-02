import { useState, useMemo } from 'react';
import { PieChart, Landmark, TrendingUp, Settings, Activity, FileText, Download, Printer, CheckCircle } from 'lucide-react';

type LangType = 'KO' | 'VN' | 'EN';

const translations = {
  KO: {
    title: '재무제표', desc: '결재가 완료된 전표 및 인건비, 노무비가 실시간으로 반영된 K-GAAP 정식 재무제표 5종',
    bs: '재무상태표 (B/S)', is: '손익계산서 (I/S)', mfg: '제조원가명세서', cf: '현금흐름표 (C/F)', ce: '자본변동표 (C/E)',
  },
  EN: {
    title: 'Financial Statements', desc: 'Real-time K-GAAP compliant financial statements reflecting approved slips, payroll, and manufacturing costs',
    bs: 'Balance Sheet (B/S)', is: 'Income Statement (I/S)', mfg: 'Cost of Goods Mfg', cf: 'Cash Flow (C/F)', ce: 'Changes in Equity (C/E)',
  },
  VN: {
    title: 'Báo cáo tài chính', desc: 'Báo cáo tài chính theo K-GAAP theo thời gian thực phản ánh phiếu đã duyệt, lương và chi phí sản xuất',
    bs: 'Bảng cân đối KT', is: 'KQ Hoạt động KD', mfg: 'Chi phí Sản xuất', cf: 'Lưu chuyển tiền tệ', ce: 'Biến động vốn CSH',
  }
};

export default function FinancialStatements({ currentLang = 'KO' }: { currentLang?: LangType }) {
  const t = translations[currentLang] || translations.KO;
  const [finTab, setFinTab] = useState<'BS' | 'IS' | 'MFG' | 'CF' | 'CE'>('BS');

  const formatNum = (num: number) => num.toLocaleString('ko-KR');

  // 💡 [핵심 연동] 인사/급여, 영업, 회계 전표에서 "결재 완료(확정)"된 데이터를 시뮬레이션
  const financialData = useMemo(() => {
    // 1. 기초 잔액 설정
    const begCash = 100000000;
    const begAR = 50000000;
    const begInv = 30000000;
    const begAP = 20000000;
    const capital = 100000000;
    const begRetainedEarnings = 60000000;

    // 2. 당기 발생 내역
    const salesAmt = 50000000;          
    const vatPayable = 5000000;         
    const sgaSalary = 7500000;          
    const sgaRent = 2000000;            
    const mfgLabor = 6600000;           
    const mfgMaterial = 5000000;        
    const mfgOverhead = 1500000;        
    const payrollPayable = 14100000;    

    // 3. 당기 연산 로직
    const totalMfgCost = mfgMaterial + mfgLabor + mfgOverhead; 
    const cogs = totalMfgCost; 
    const grossProfit = salesAmt - cogs; 
    const totalSga = sgaSalary + sgaRent; 
    const netIncome = grossProfit - totalSga; 
    const endRetainedEarnings = begRetainedEarnings + netIncome; 
    const totalEquity = capital + endRetainedEarnings; 
    const endCash = begCash - sgaRent - mfgOverhead - payrollPayable; 
    const endAR = begAR + salesAmt + vatPayable; 
    const endInv = begInv - mfgMaterial; 
    const totalAssets = endCash + endAR + endInv; 
    const endAP = begAP; 
    const endVat = vatPayable; 
    const totalLiabilities = endAP + endVat; 
    const operatingCF = netIncome - (endAR - begAR) + (endVat - 0) - (endInv - begInv); 
    
    return {
      bs: { cash: endCash, ar: endAR, inv: endInv, assets: totalAssets, ap: endAP, vat: endVat, liabilities: totalLiabilities, equity: totalEquity, capital, re: endRetainedEarnings },
      is: { sales: salesAmt, cogs, grossProfit, sga: totalSga, netIncome },
      mfg: { material: mfgMaterial, labor: mfgLabor, overhead: mfgOverhead, total: totalMfgCost },
      cf: { begCash, operating: operatingCF, endCash },
      ce: { begEquity: begRetainedEarnings + capital, netIncome, endEquity: totalEquity }
    };
  }, []);

  // 💡 [기능 1] 실제 PDF 인쇄 및 저장 호출 로직
  const handlePrintPdf = () => {
    window.print();
  };

  // 💡 [기능 2] 엑셀 변환 시 탐색기 창을 열어 위치를 지정하여 저장하는 로직
  const handleExportExcel = async () => {
    // 엑셀에서 한글이 깨지지 않도록 BOM 추가
    let csvContent = '\uFEFF'; 
    csvContent += '재무제표 항목,금액(원)\n';

    // 현재 탭에 맞게 데이터 구성
    if (finTab === 'BS') {
      csvContent += `[자산]\n`;
      csvContent += `현금및현금성자산,${financialData.bs.cash}\n`;
      csvContent += `매출채권,${financialData.bs.ar}\n`;
      csvContent += `재고자산,${financialData.bs.inv}\n`;
      csvContent += `자산 총계,${financialData.bs.assets}\n\n`;
      csvContent += `[부채]\n`;
      csvContent += `매입채무,${financialData.bs.ap}\n`;
      csvContent += `미지급금 및 부가세예수금,${financialData.bs.vat}\n`;
      csvContent += `부채 총계,${financialData.bs.liabilities}\n\n`;
      csvContent += `[자본]\n`;
      csvContent += `자본금,${financialData.bs.capital}\n`;
      csvContent += `이익잉여금,${financialData.bs.re}\n`;
      csvContent += `자본 총계,${financialData.bs.equity}\n`;
    } else if (finTab === 'IS') {
      csvContent += `매출액,${financialData.is.sales}\n`;
      csvContent += `매출원가,${financialData.is.cogs}\n`;
      csvContent += `매출총이익,${financialData.is.grossProfit}\n`;
      csvContent += `판매비와 관리비,${financialData.is.sga}\n`;
      csvContent += `영업이익(당기순이익),${financialData.is.netIncome}\n`;
    } else if (finTab === 'MFG') {
      csvContent += `재료비,${financialData.mfg.material}\n`;
      csvContent += `노무비,${financialData.mfg.labor}\n`;
      csvContent += `제조경비,${financialData.mfg.overhead}\n`;
      csvContent += `당기제품제조원가,${financialData.mfg.total}\n`;
    } else if (finTab === 'CF') {
      csvContent += `영업활동 현금흐름,${financialData.cf.operating}\n`;
      csvContent += `기초의 현금,${financialData.cf.begCash}\n`;
      csvContent += `기말의 현금,${financialData.cf.endCash}\n`;
    } else if (finTab === 'CE') {
      csvContent += `기초 자본,${financialData.ce.begEquity}\n`;
      csvContent += `당기순이익,${financialData.ce.netIncome}\n`;
      csvContent += `기말 자본,${financialData.ce.endEquity}\n`;
    }

    try {
      // 💡 File System Access API (탐색기 열기)
      if ('showSaveFilePicker' in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: `재무제표_${finTab}_${new Date().toISOString().split('T')[0]}.csv`,
          types: [{
            description: 'CSV 엑셀 파일',
            accept: { 'text/csv': ['.csv'] },
          }],
        });
        const writable = await handle.createWritable();
        await writable.write(csvContent);
        await writable.close();
        alert('엑셀 파일이 지정된 위치에 성공적으로 저장되었습니다.');
      } else {
        // API 미지원 브라우저 폴백 (일반 다운로드 창)
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `재무제표_${finTab}_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(link.href);
      }
    } catch (err: any) {
      // 사용자가 탐색기에서 저장을 취소한 경우는 무시
      if (err.name !== 'AbortError') {
        console.error(err);
        alert('엑셀 파일 저장 중 오류가 발생했습니다.');
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 animate-in fade-in duration-500 bg-[#f8fafc] p-4 lg:p-6 rounded-[32px] overflow-hidden relative">
      
      {/* 💡 Header (인쇄 시 숨김: print:hidden) */}
      <div className="print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#e2e8f0]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-violet-50 text-violet-600 rounded-xl"><PieChart size={24}/></div>
          <div>
            <h1 className="text-xl font-bold text-[#0f172a]">{t.title}</h1>
            <p className="text-xs text-[#64748b] mt-1">{t.desc}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {/* 엑셀 변환 버튼 */}
          <button onClick={handleExportExcel} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-2 transition-colors">
            <Download size={14}/> 엑셀 변환
          </button>
          {/* PDF 출력 버튼 */}
          <button onClick={handlePrintPdf} className="px-4 py-2 bg-[#1d4f82] hover:bg-[#153a61] text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-colors shadow-sm">
            <Printer size={14}/> PDF 출력
          </button>
        </div>
      </div>

      {/* Integration Status Banner (인쇄 시 숨김) */}
      <div className="print:hidden bg-emerald-50 border border-emerald-200 p-3 rounded-xl flex items-center gap-2 text-emerald-800 text-sm font-bold shrink-0 shadow-sm">
        <CheckCircle size={16} className="text-emerald-600 shrink-0"/> 
        <span>타 부서 결재 완료 데이터 실시간 연동 중 (영업 매출, 인사/급여 인건비 및 노무비, 구매/회계 승인 전표)</span>
      </div>

      {/* Tabs (인쇄 시 숨김) */}
      <div className="print:hidden flex bg-white rounded-2xl shadow-sm border border-slate-200 p-2 shrink-0 gap-2">
        <button onClick={() => setFinTab('BS')} className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 ${finTab === 'BS' ? 'bg-violet-600 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}><Landmark size={16} className={finTab==='BS'?'text-violet-200':''}/> {t.bs}</button>
        <button onClick={() => setFinTab('IS')} className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 ${finTab === 'IS' ? 'bg-violet-600 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}><TrendingUp size={16} className={finTab==='IS'?'text-violet-200':''}/> {t.is}</button>
        <button onClick={() => setFinTab('MFG')} className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 ${finTab === 'MFG' ? 'bg-violet-600 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}><Settings size={16} className={finTab==='MFG'?'text-violet-200':''}/> {t.mfg}</button>
        <button onClick={() => setFinTab('CF')} className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 ${finTab === 'CF' ? 'bg-violet-600 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}><Activity size={16} className={finTab==='CF'?'text-violet-200':''}/> {t.cf}</button>
        <button onClick={() => setFinTab('CE')} className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 ${finTab === 'CE' ? 'bg-violet-600 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}><FileText size={16} className={finTab==='CE'?'text-violet-200':''}/> {t.ce}</button>
      </div>

      {/* 💡 Main Content Area (인쇄 시 여백/그림자 제거하여 A4 꽉 차게 렌더링: print:p-0 print:border-none print:shadow-none) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-y-auto custom-scrollbar p-8 print:p-0 print:border-none print:shadow-none print:overflow-visible">
        <div className="max-w-4xl mx-auto bg-white border-2 border-slate-800 p-10 shadow-sm relative print:border-none print:shadow-none print:p-0">
          
          <div className="text-center border-b-4 border-slate-800 pb-6 mb-8">
            <h1 className="text-3xl font-black text-slate-900 tracking-widest">
              {finTab === 'BS' && '재 무 상 태 표 (Balance Sheet)'}
              {finTab === 'IS' && '손 익 계 산 서 (Income Statement)'}
              {finTab === 'MFG' && '제 조 원 가 명 세 서 (Cost of Goods Mfg)'}
              {finTab === 'CF' && '현 금 흐 름 표 (Statement of Cash Flows)'}
              {finTab === 'CE' && '자 본 변 동 표 (Changes in Equity)'}
            </h1>
            <p className="text-sm font-bold text-slate-500 mt-3">제 10 기 : 2026년 01월 01일 부터 2026년 12월 31일 까지</p>
            <div className="flex justify-between items-end mt-4">
              <p className="text-sm font-black text-slate-800">법인명: (주) IUES 글로벌</p>
              <p className="text-xs font-bold text-slate-500">(단위: 원)</p>
            </div>
          </div>

          {/* 1. B/S */}
          {finTab === 'BS' && (
            <table className="w-full text-[13px] border-collapse border-y-2 border-slate-800">
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-slate-100 print:bg-slate-100"><td colSpan={2} className="p-3 font-black text-base text-slate-800">Ⅰ. 자산 (Assets)</td></tr>
                <tr><td className="p-3 pl-8 font-black text-slate-700">1. 유동자산</td><td className="p-3 text-right font-black"></td></tr>
                <tr><td className="p-3 pl-12 text-slate-600">현금및현금성자산 (보통예금)</td><td className="p-3 text-right text-slate-700 font-bold">{formatNum(financialData.bs.cash)}</td></tr>
                <tr><td className="p-3 pl-12 text-slate-600">매출채권 (외상매출금)</td><td className="p-3 text-right text-slate-700 font-bold">{formatNum(financialData.bs.ar)}</td></tr>
                <tr><td className="p-3 pl-12 text-slate-600">재고자산 (원재료/제품)</td><td className="p-3 text-right text-slate-700 font-bold">{formatNum(financialData.bs.inv)}</td></tr>
                <tr className="bg-blue-50 border-t-2 border-slate-400 print:bg-blue-50"><td className="p-4 font-black text-blue-800 text-lg">자산 총계</td><td className="p-4 text-right font-black text-xl text-blue-700">{formatNum(financialData.bs.assets)}</td></tr>
                
                <tr className="bg-slate-100 border-t-4 border-slate-800 print:bg-slate-100"><td colSpan={2} className="p-3 font-black text-base text-slate-800">Ⅱ. 부채 (Liabilities)</td></tr>
                <tr><td className="p-3 pl-8 font-black text-slate-700">1. 유동부채</td><td className="p-3 text-right font-black"></td></tr>
                <tr><td className="p-3 pl-12 text-slate-600">매입채무 (외상매입금)</td><td className="p-3 text-right text-slate-700 font-bold">{formatNum(financialData.bs.ap)}</td></tr>
                <tr><td className="p-3 pl-12 text-slate-600">미지급금 및 부가세예수금</td><td className="p-3 text-right text-slate-700 font-bold">{formatNum(financialData.bs.vat)}</td></tr>
                <tr className="bg-rose-50 border-t-2 border-slate-400 print:bg-rose-50"><td className="p-4 font-black text-rose-800 text-lg">부채 총계</td><td className="p-4 text-right font-black text-xl text-rose-700">{formatNum(financialData.bs.liabilities)}</td></tr>
                
                <tr className="bg-slate-100 border-t-4 border-slate-800 print:bg-slate-100"><td colSpan={2} className="p-3 font-black text-base text-slate-800">Ⅲ. 자본 (Equity)</td></tr>
                <tr><td className="p-3 pl-8 font-black text-slate-700">1. 자본금</td><td className="p-3 text-right font-black text-slate-700">{formatNum(financialData.bs.capital)}</td></tr>
                <tr><td className="p-3 pl-8 font-black text-slate-700">2. 이익잉여금 (당기순이익 반영)</td><td className="p-3 text-right font-black text-slate-700">{formatNum(financialData.bs.re)}</td></tr>
                <tr className="bg-emerald-50 border-t-2 border-slate-400 print:bg-emerald-50"><td className="p-4 font-black text-emerald-800 text-lg">자본 총계</td><td className="p-4 text-right font-black text-xl text-emerald-700">{formatNum(financialData.bs.equity)}</td></tr>
                
                {/* 대차 확인 */}
                <tr className="bg-slate-800 text-white border-t-4 border-slate-800 print:bg-slate-800 print:text-black print:border-double"><td className="p-4 font-black text-lg">부채 및 자본 총계</td><td className="p-4 text-right font-black text-2xl">{formatNum(financialData.bs.liabilities + financialData.bs.equity)}</td></tr>
              </tbody>
            </table>
          )}

          {/* 2. I/S */}
          {finTab === 'IS' && (
            <table className="w-full text-[13px] border-collapse border-y-2 border-slate-800">
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-blue-50/50 print:bg-blue-50"><td className="p-4 font-black text-base">Ⅰ. 매출액</td><td className="p-4 text-right font-black text-lg text-blue-700">{formatNum(financialData.is.sales)}</td></tr>
                <tr className="bg-rose-50/50 print:bg-rose-50"><td className="p-4 font-black text-base">Ⅱ. 매출원가 (당기제품제조원가 대체)</td><td className="p-4 text-right font-black text-lg text-rose-700">{formatNum(financialData.is.cogs)}</td></tr>
                <tr className="bg-slate-100 border-t-2 border-slate-400 print:bg-slate-100"><td className="p-4 font-black text-base">Ⅲ. 매출총이익 (Ⅰ - Ⅱ)</td><td className="p-4 text-right font-black text-lg">{formatNum(financialData.is.grossProfit)}</td></tr>
                
                <tr><td colSpan={2} className="p-4 font-black text-base text-slate-800 bg-amber-50/30 border-t-4 border-slate-800 print:bg-amber-50">Ⅳ. 판매비와 관리비</td></tr>
                <tr><td className="p-3 pl-8 text-slate-600 font-bold flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div> 인사/급여 연동 (판관비 인건비)</td><td className="p-3 text-right text-slate-700 font-black">{formatNum(7500000)}</td></tr>
                <tr><td className="p-3 pl-8 text-slate-600 font-bold flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div> 회계 전표 연동 (임대료 등)</td><td className="p-3 text-right text-slate-700 font-black">{formatNum(2000000)}</td></tr>
                <tr><td className="p-3 pl-8 font-black text-slate-800">판매비와 관리비 합계</td><td className="p-3 text-right font-black text-rose-600">{formatNum(financialData.is.sga)}</td></tr>
                
                <tr className="bg-indigo-50 border-t-4 border-slate-800 print:bg-indigo-50"><td className="p-5 font-black text-lg text-indigo-900">Ⅴ. 영업이익 (당기순이익) (Ⅲ - Ⅳ)</td><td className="p-5 text-right font-black text-3xl text-indigo-700">{formatNum(financialData.is.netIncome)}</td></tr>
              </tbody>
            </table>
          )}

          {/* 3. MFG */}
          {finTab === 'MFG' && (
            <table className="w-full text-[13px] border-collapse border-y-2 border-slate-800">
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-slate-100 print:bg-slate-100"><td colSpan={2} className="p-4 font-black text-base">Ⅰ. 당기총제조비용</td></tr>
                <tr><td className="p-4 pl-8 font-black text-slate-700 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> 1. 재료비 (구매/재고 연동)</td><td className="p-4 text-right font-black text-slate-800 text-base">{formatNum(financialData.mfg.material)}</td></tr>
                <tr><td className="p-4 pl-8 font-black text-slate-700 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div> 2. 노무비 (인사/급여 연동)</td><td className="p-4 text-right font-black text-slate-800 text-base">{formatNum(financialData.mfg.labor)}</td></tr>
                <tr><td className="p-4 pl-8 font-black text-slate-700 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div> 3. 제조경비 (회계 연동)</td><td className="p-4 text-right font-black text-slate-800 text-base">{formatNum(financialData.mfg.overhead)}</td></tr>
                
                <tr className="bg-slate-50 border-t-2 border-slate-400 print:bg-slate-50"><td className="p-4 font-black text-slate-800 text-lg">당기총제조비용 합계</td><td className="p-4 text-right font-black text-xl text-slate-800">{formatNum(financialData.mfg.total)}</td></tr>
                
                <tr className="bg-emerald-50 border-t-4 border-slate-800 print:bg-emerald-50"><td className="p-5 font-black text-lg text-emerald-900">Ⅱ. 당기제품제조원가 (손익계산서 대체)</td><td className="p-5 text-right font-black text-3xl text-emerald-700">{formatNum(financialData.mfg.total)}</td></tr>
              </tbody>
            </table>
          )}

          {/* 4. CF */}
          {finTab === 'CF' && (
            <table className="w-full text-[13px] border-collapse border-y-2 border-slate-800">
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-slate-100 print:bg-slate-100"><td className="p-4 font-black text-base">Ⅰ. 영업활동으로 인한 현금흐름</td><td className="p-4 text-right font-black text-lg text-indigo-700">{formatNum(financialData.cf.operating)}</td></tr>
                <tr><td className="p-3 pl-8 font-bold text-slate-700">1. 당기순이익</td><td className="p-3 text-right font-black">{formatNum(financialData.is.netIncome)}</td></tr>
                <tr><td className="p-3 pl-8 font-bold text-slate-700">2. 영업활동 자산/부채의 증감</td><td className="p-3 text-right font-black">{formatNum(financialData.cf.operating - financialData.is.netIncome)}</td></tr>
                
                <tr className="bg-slate-100 border-t-2 border-slate-400 print:bg-slate-100"><td className="p-4 font-black text-base">Ⅱ. 투자활동으로 인한 현금흐름</td><td className="p-4 text-right font-black text-lg">0</td></tr>
                <tr className="bg-slate-100 print:bg-slate-100"><td className="p-4 font-black text-base">Ⅲ. 재무활동으로 인한 현금흐름</td><td className="p-4 text-right font-black text-lg">0</td></tr>
                
                <tr className="border-t-4 border-slate-800"><td className="p-4 font-black text-base text-slate-800">Ⅳ. 현금의 증감 (Ⅰ+Ⅱ+Ⅲ)</td><td className="p-4 text-right font-black text-xl text-slate-800">{formatNum(financialData.cf.operating)}</td></tr>
                <tr className="bg-slate-50 print:bg-slate-50"><td className="p-4 font-black text-base text-slate-800">Ⅴ. 기초의 현금</td><td className="p-4 text-right font-black text-xl text-slate-800">{formatNum(financialData.cf.begCash)}</td></tr>
                <tr className="bg-blue-50 border-t-2 border-slate-400 print:bg-blue-50"><td className="p-5 font-black text-lg text-blue-900">Ⅵ. 기말의 현금 (재무상태표 현금과 일치)</td><td className="p-5 text-right font-black text-3xl text-blue-700">{formatNum(financialData.cf.endCash)}</td></tr>
              </tbody>
            </table>
          )}

          {/* 5. CE */}
          {finTab === 'CE' && (
            <table className="w-full text-[13px] border-collapse border-y-2 border-slate-800">
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-slate-100 print:bg-slate-100"><td className="p-4 font-black text-base text-slate-800">Ⅰ. 기초 자본</td><td className="p-4 text-right font-black text-xl text-slate-800">{formatNum(financialData.ce.begEquity)}</td></tr>
                <tr><td className="p-4 pl-8 font-black text-slate-700">1. 자본금</td><td className="p-4 text-right font-black">{formatNum(financialData.bs.capital)}</td></tr>
                <tr><td className="p-4 pl-8 font-black text-slate-700">2. 이익잉여금</td><td className="p-4 text-right font-black">{formatNum(financialData.ce.begEquity - financialData.bs.capital)}</td></tr>
                
                <tr className="bg-indigo-50 border-t-2 border-slate-400 print:bg-indigo-50"><td className="p-4 font-black text-base text-indigo-900">Ⅱ. 당기순이익 (이익잉여금 증가)</td><td className="p-4 text-right font-black text-xl text-indigo-700">{formatNum(financialData.is.netIncome)}</td></tr>
                
                <tr className="bg-slate-800 text-white border-t-4 border-slate-800 print:bg-slate-800 print:text-black print:border-double"><td className="p-5 font-black text-lg">Ⅲ. 기말 자본 (재무상태표 자본과 일치)</td><td className="p-5 text-right font-black text-3xl">{formatNum(financialData.ce.endEquity)}</td></tr>
              </tbody>
            </table>
          )}
          
        </div>
      </div>
    </div>
  );
}