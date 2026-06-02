import { useState } from 'react';
import { Mail, MessageSquare, Send, Paperclip, User, Search, Phone } from 'lucide-react';

export default function CollaborationBridge() {
  const [activeTab, setActiveTab] = useState('message');

  return (
    <div className="flex h-full gap-6 max-w-6xl mx-auto">
      {/* 연락처 목록 */}
      <div className="w-1/3 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center bg-gray-50 rounded-xl px-4 py-2 mb-6">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input type="text" placeholder="담당자 검색..." className="bg-transparent outline-none w-full" />
        </div>
        <div className="space-y-2">
          {['구매팀 - 김구매', '생산팀 - 이작업', '설계팀 - 박설계', '회계팀 - 이회계'].map((user) => (
            <div key={user} className="flex items-center p-3 hover:bg-gray-50 rounded-xl cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 mr-4">{user[0]}</div>
              <div>
                <p className="font-bold text-sm">{user}</p>
                <p className="text-xs text-green-500">● 온라인</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 대화/메일 창 */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex gap-4">
            <button onClick={() => setActiveTab('message')} className={`flex items-center font-bold px-4 py-2 rounded-lg ${activeTab === 'message' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500'}`}><MessageSquare className="w-4 h-4 mr-2" /> 메신저</button>
            <button onClick={() => setActiveTab('mail')} className={`flex items-center font-bold px-4 py-2 rounded-lg ${activeTab === 'mail' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500'}`}><Mail className="w-4 h-4 mr-2" /> 이메일</button>
          </div>
        </div>
        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          {/* 메시지 내용 예시 */}
          <div className="bg-white p-4 rounded-xl shadow-sm mb-4 max-w-md">알루미늄 6061 대량 구매 요청 건 확인 부탁드립니다.</div>
          <div className="bg-indigo-600 text-white p-4 rounded-xl shadow-sm mb-4 max-w-md ml-auto">네, 검토 중입니다. 1시간 내로 회신드리겠습니다.</div>
        </div>
        <div className="p-6 border-t border-gray-100 flex gap-2">
          <button className="text-gray-400 hover:text-gray-600"><Paperclip className="w-6 h-6" /></button>
          <input type="text" placeholder="메시지를 입력하세요..." className="flex-1 bg-gray-100 rounded-xl px-4 py-2 outline-none" />
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold flex items-center"><Send className="w-4 h-4 mr-2" /> 전송</button>
        </div>
      </div>
    </div>
  );
}