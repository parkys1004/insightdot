import React from 'react';
import Layout from '../components/Layout';
import { MOCK_CONTENT } from '../constants';
import { ContentType } from '../types';
import { Download, Star } from 'lucide-react';

const Resources: React.FC = () => {
  const resources = MOCK_CONTENT.filter(item => item.type === ContentType.RESOURCE);

  return (
    <Layout>
      <div className="bg-amber-50 border-b border-amber-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-amber-200 rounded-xl">
              <Download className="w-8 h-8 text-amber-700" />
            </div>
            <h1 className="text-3xl font-bold text-amber-900">추천 리소스</h1>
          </div>
          <p className="text-amber-800 max-w-2xl text-lg">
            업무 시간을 절반으로 줄여줄 <br/>
            실무 템플릿과 툴킷을 지금 바로 다운로드하세요.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((item) => (
               <div key={item.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col hover:border-amber-400 transition-colors group">
                 <div className="mb-4 relative rounded-lg overflow-hidden aspect-[4/3]">
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold shadow-sm">
                      {item.price}
                    </div>
                 </div>
                 <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">{item.title}</h3>
                 <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-grow">{item.description}</p>
                 
                 <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                    <div className="flex items-center text-xs text-slate-400 gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-current" />
                      4.8 (120)
                    </div>
                    <button className="text-sm font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1 group-hover:underline">
                      다운로드 <Download className="w-3 h-3" />
                    </button>
                 </div>
               </div>
            ))}
        </div>
      </div>
    </Layout>
  );
};

export default Resources;
