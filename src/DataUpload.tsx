import { useState, useRef } from 'react';
import { UploadCloud, FileSpreadsheet, CheckCircle2, AlertCircle, Database } from 'lucide-react';

export default function DataUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [targetType, setTargetType] = useState<string>('customer');
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 📁 파일 선택 시 작동하는 함수
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setStatus('idle');
      setMessage('');
    }
  };

  // 🚀 서버로 파일 전송 (백엔드 API 호출)
  const handleUpload = async () => {
    if (!file) {
      setStatus('error');
      setMessage('업로드할 엑셀 파일을 먼저 선택해 주세요.');
      return;
    }

    setStatus('uploading');
    
    // FormData 객체를 만들어 파일과 텍스트 데이터를 묶습니다.
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', targetType);

    try {
      // 💡 백엔드(포트 3000)의 엑셀 업로드 주소로 쏩니다!
      const response = await fetch('http://localhost:3000/api/admin/upload-excel', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setMessage(result.message);
        setFile(null); // 성공 후 파일 초기화
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else {
        throw new Error(result.error);
      }
    } catch (error: any) {
      setStatus('error');
      setMessage(error.message || '업로드 중 오류가 발생했습니다.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* 헤더 영역 */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
        <div className="flex items-center">
          <div className="bg-blue-100 p-3 rounded-xl mr-4">
            <Database className="text-blue-600 w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">기초 데이터 일괄 업로드</h2>
            <p className="text-gray-500 text-sm mt-1">엑셀(.xlsx, .csv) 파일을 사용하여 시스템 초기 데이터를 대량으로 구축합니다.</p>
          </div>
        </div>
      </div>

      {/* 업로드 컨트롤 영역 */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        
        {/* 1. 데이터 종류 선택 */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-3">1. 업로드할 데이터 종류 선택</label>
          <div className="flex space-x-4">
            <label className={`flex-1 border-2 rounded-xl p-4 cursor-pointer transition-all ${targetType === 'customer' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}>
              <input type="radio" name="type" value="customer" checked={targetType === 'customer'} onChange={(e) => setTargetType(e.target.value)} className="hidden" />
              <div className="font-bold text-gray-800 text-center">고객사 (CRM)</div>
            </label>
            <label className={`flex-1 border-2 rounded-xl p-4 cursor-pointer transition-all ${targetType === 'vendor' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'}`}>
              <input type="radio" name="type" value="vendor" checked={targetType === 'vendor'} onChange={(e) => setTargetType(e.target.value)} className="hidden" />
              <div className="font-bold text-gray-800 text-center">협력/매입처 (Vendor)</div>
            </label>
            <label className={`flex-1 border-2 rounded-xl p-4 cursor-pointer transition-all ${targetType === 'material' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 hover:border-emerald-300'}`}>
              <input type="radio" name="type" value="material" checked={targetType === 'material'} onChange={(e) => setTargetType(e.target.value)} className="hidden" />
              <div className="font-bold text-gray-800 text-center">자재 마스터 (Material)</div>
            </label>
          </div>
        </div>

        {/* 2. 파일 첨부 영역 */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-3">2. 엑셀 파일 첨부</label>
          <div 
            className="border-2 border-dashed border-gray-300 rounded-2xl p-12 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadCloud className="w-16 h-16 text-gray-400 mb-4" />
            <span className="text-gray-600 font-medium text-lg">클릭하여 엑셀 파일 선택</span>
            <span className="text-gray-400 text-sm mt-2">.xlsx, .xls 포맷 지원</span>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept=".xlsx, .xls, .csv" 
              className="hidden" 
            />
          </div>
        </div>

        {/* 선택된 파일 표시 */}
        {file && (
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex items-center justify-between mb-8">
            <div className="flex items-center">
              <FileSpreadsheet className="text-blue-600 w-6 h-6 mr-3" />
              <span className="font-medium text-blue-900">{file.name}</span>
              <span className="text-blue-500 text-sm ml-3">({(file.size / 1024).toFixed(1)} KB)</span>
            </div>
            <button onClick={() => setFile(null)} className="text-gray-400 hover:text-red-500 font-bold">✕</button>
          </div>
        )}

        {/* 상태 메시지 출력 */}
        {status === 'success' && (
          <div className="mb-8 bg-green-50 border border-green-200 p-4 rounded-xl flex items-center text-green-700">
            <CheckCircle2 className="w-6 h-6 mr-3 flex-shrink-0" />
            <span className="font-bold">{message}</span>
          </div>
        )}
        
        {status === 'error' && (
          <div className="mb-8 bg-red-50 border border-red-200 p-4 rounded-xl flex items-center text-red-700">
            <AlertCircle className="w-6 h-6 mr-3 flex-shrink-0" />
            <span className="font-bold">{message}</span>
          </div>
        )}

        {/* 3. 업로드 버튼 */}
        <div className="flex justify-end">
          <button 
            onClick={handleUpload}
            disabled={status === 'uploading' || !file}
            className={`px-8 py-4 rounded-xl font-bold text-lg flex items-center shadow-md transition-all
              ${status === 'uploading' || !file ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}
            `}
          >
            {status === 'uploading' ? (
              <><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div> 처리 중...</>
            ) : (
              <><Database className="w-5 h-5 mr-2" /> DB에 일괄 등록하기</>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}