import React from 'react';
import Layout from '../components/Layout';
import { MOCK_CONTENT } from '../constants';
import { ContentType } from '../types';
import { Users, MessageCircle } from 'lucide-react';

const Community: React.FC = () => {
  const topics = MOCK_CONTENT.filter(item => item.type === ContentType.COMMUNITY);

  return (
    <Layout>
      <div className="relative bg-indigo-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img src="https://picsum.photos/seed/meeting/1600/900" alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
           <Users className="w-12 h-12 mx-auto mb-4 text-indigo-300" />
           <h1 className="text-4xl font-bold mb-4">커뮤니티</h1>
           <p className="text-xl text-indigo-200 mb-8">
             혼자 고민하지 마세요. <br/>
             같은 고민을 가진 마케터들과 이야기 나눠보세요.
           </p>
           <div className="flex justify-center gap-4">
             <button className="bg-[#5865F2] hover:bg-[#4752C4] text-white px-6 py-3 rounded-lg font-bold transition-colors flex items-center gap-2">
               Discord 입장하기
             </button>
             <button className="bg-[#4A154B] hover:bg-[#360F37] text-white px-6 py-3 rounded-lg font-bold transition-colors flex items-center gap-2">
               Slack 입장하기
             </button>
           </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-10 relative z-20">
        <div className="space-y-4">
            {topics.map((item) => (
               <div key={item.id} className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 hover:border-indigo-300 transition-colors cursor-pointer flex gap-4">
                 <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                 </div>
                 <div className="flex-1">
                   <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">HOT Topic</span>
                      <span className="text-xs text-slate-400">{item.date}</span>
                   </div>
                   <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                   <p className="text-slate-500 text-sm mb-3">{item.description}</p>
                   <div className="flex items-center gap-2 text-xs text-slate-400">
                     <img src={item.author.avatar} className="w-5 h-5 rounded-full" alt="" />
                     <span>by {item.author.name}</span>
                     <span>•</span>
                     <span>댓글 {item.commentCount}개</span>
                   </div>
                 </div>
               </div>
            ))}
        </div>
      </div>
    </Layout>
  );
};

export default Community;
