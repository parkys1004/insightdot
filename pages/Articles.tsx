import React from 'react';
import Layout from '../components/Layout';
import { MOCK_CONTENT } from '../constants';
import { ContentType } from '../types';
import { BookOpen } from 'lucide-react';

const Articles: React.FC = () => {
  const articles = MOCK_CONTENT.filter(item => item.type === ContentType.ARTICLE);

  return (
    <Layout>
      <div className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">아티클/글</h1>
          </div>
          <p className="text-slate-600 max-w-2xl text-lg">
            깊이 있는 인사이트가 필요할 때. <br/>
            업계 전문가들의 경험이 담긴 블로그와 아티클을 모았습니다.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
            {articles.map((item) => (
               <div key={item.id} className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group cursor-pointer">
                 <div className="w-full md:w-1/3 aspect-video md:aspect-square lg:aspect-video rounded-xl overflow-hidden">
                    <img 
                      src={item.thumbnail} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                 </div>
                 <div className="flex-1 flex flex-col justify-center">
                    <div className="flex gap-2 mb-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">#{tag}</span>
                      ))}
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{item.title}</h2>
                    <p className="text-slate-500 mb-4 line-clamp-2">{item.description}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <span className="flex items-center gap-2">
                        <img src={item.author.avatar} className="w-5 h-5 rounded-full" alt="" />
                        {item.author.name}
                      </span>
                      <span>•</span>
                      <span>{item.date}</span>
                      <span>•</span>
                      <span>{item.readTime} read</span>
                    </div>
                 </div>
               </div>
            ))}
        </div>
      </div>
    </Layout>
  );
};

export default Articles;
