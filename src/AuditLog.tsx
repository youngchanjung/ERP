import { useState } from 'react';
import { ShieldAlert, Search, Filter, History, User, Clock, FileText } from 'lucide-react';

export default function AuditLog() {
  const [logs] = useState([
    { id: 1, user: '관리자', action: '데이터 수정', module: '견적 모듈', target: '안산 지식산업센터 견적서', time: '2026-05-20 10:20' },
    { id: 2, user: '박구매', action: '데이터 삭제', module: '구매 모듈', target: '미승인 발주서 #402', time: '2026-05-20 09:45' },
    { id: 3, user: '김기안', action: '결재 상신', module: '전자 결재', target: '알루미늄 구매 요청', time: '2026-05-20 09:10' },
    { id: 4, user: '관리자', action: '권한 변경', module: '권한 관리', target: '이생산 사용자 권한', time: '2026-05-19 18:00' },
  ]);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg text-white flex items-center justify-between">
        <h2 className="text-2xl font-black flex items-center">
          <ShieldAlert className="w-8 h-8 mr-4 text-red-400" /> 시스템 감사 로그 (Audit Log)
        </h2>
        <button className="bg-white text-slate-800 px-6 py-2 rounded-xl font-bold hover:bg-gray-100">로그 내보내기</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between">
          <div className="flex bg-gray-50 rounded-xl px-4 py-2 border border-gray-100 w-1/3">
            <Search className="w-5 h-5 text-gray-400 mr-2" />
            <input type="text" placeholder="사용자, 모듈, 항목 검색..." className="bg-transparent outline-none w-full" />
          </div>
          <button className="flex items-center text-gray-600 font-bold border border-gray-200 px-4 py-2 rounded-xl"><Filter className="w-4 h-4 mr-2" /> 상세 필터</button>
        </div>

        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-400 text-xs uppercase font-bold">
            <tr>
              <th className="px-6 py-4">일시</th>
              <th className="px-6 py-4">사용자</th>
              <th className="px-6 py-4">작업 내용</th>
              <th className="px-6 py-4">대상 모듈</th>
              <th className="px-6 py-4">대상 항목</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-500 font-mono"><Clock className="w-3 h-3 inline mr-1"/>{log.time}</td>
                <td className="px-6 py-4 font-bold text-gray-800 flex items-center"><User className="w-4 h-4 mr-2 text-indigo-500"/>{log.user}</td>
                <td className="px-6 py-4 font-bold">{log.action}</td>
                <td className="px-6 py-4 text-gray-600">{log.module}</td>
                <td className="px-6 py-4 text-gray-800 font-medium">{log.target}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}