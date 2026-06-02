import { useState } from 'react';
import { Folder, FileText, HardDrive, Search, Upload, Download, History, ChevronRight, FileType } from 'lucide-react';

export default function DocumentRepository() {
  const [files] = useState([
    { id: 1, name: '안산_지식산업센터_창호_도면_V1.dwg', type: 'DWG', size: '12.4 MB', date: '2026-05-18', status: '승인' },
    { id: 2, name: '안산_지식산업센터_BOM_내역서.xlsx', type: 'XLSX', size: '850 KB', date: '2026-05-19', status: '검토중' },
    { id: 3, name: '시방서_알루미늄_압출재.pdf', type: 'PDF', size: '2.1 MB', date: '2026-05-15', status: '승인' },
  ]);

  return (
    <div className="flex h-full gap-6">
      {/* 왼쪽 사이드바 (폴더 트리) */}
      <div className="w-64 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-6 flex items-center">
          <HardDrive className="w-5 h-5 mr-2 text-indigo-600" /> 프로젝트 저장소
        </h3>
        <ul className="space-y-3">
          <li className="flex items-center text-indigo-600 font-bold bg-indigo-50 p-2 rounded-lg cursor-pointer">
            <Folder className="w-4 h-4 mr-2" /> 안산 지식산업센터
          </li>
          <li className="flex items-center text-gray-600 hover:text-indigo-600 p-2 cursor-pointer">
            <Folder className="w-4 h-4 mr-2" /> 인천 물류센터
          </li>
          <li className="flex items-center text-gray-600 hover:text-indigo-600 p-2 cursor-pointer">
            <Folder className="w-4 h-4 mr-2" /> 서울 오피스 빌딩
          </li>
        </ul>
      </div>

      {/* 메인 파일 영역 */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-black text-gray-800 flex items-center">
              안산 지식산업센터 <ChevronRight className="mx-2 text-gray-300" /> 도면/문서
            </h2>
            <p className="text-gray-500 text-sm mt-1">총 3개의 파일이 보관되어 있습니다.</p>
          </div>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center hover:bg-indigo-700 transition-colors">
            <Upload className="w-5 h-5 mr-2" /> 파일 업로드
          </button>
        </div>

        <div className="flex gap-4 mb-6">
          <div className="flex-1 bg-gray-50 rounded-xl px-4 py-3 flex items-center text-gray-400">
            <Search className="w-5 h-5 mr-3" />
            <input type="text" placeholder="파일 이름 또는 형식 검색..." className="bg-transparent outline-none w-full text-gray-700" />
          </div>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-y border-gray-100 text-gray-500 text-xs uppercase font-bold">
            <tr>
              <th className="px-4 py-4 text-left">파일 이름</th>
              <th className="px-4 py-4">유형</th>
              <th className="px-4 py-4">크기</th>
              <th className="px-4 py-4">수정일</th>
              <th className="px-4 py-4">상태</th>
              <th className="px-4 py-4 text-right">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {files.map((file) => (
              <tr key={file.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-4 font-bold text-gray-800 flex items-center">
                  <FileText className="w-5 h-5 mr-3 text-indigo-500" /> {file.name}
                </td>
                <td className="px-4 py-4 text-center text-sm font-mono">{file.type}</td>
                <td className="px-4 py-4 text-center text-sm text-gray-600">{file.size}</td>
                <td className="px-4 py-4 text-center text-sm text-gray-600">{file.date}</td>
                <td className="px-4 py-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${file.status === '승인' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                    {file.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 hover:bg-gray-200 rounded-lg"><History className="w-4 h-4 text-gray-500" /></button>
                    <button className="p-2 hover:bg-gray-200 rounded-lg"><Download className="w-4 h-4 text-gray-500" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}