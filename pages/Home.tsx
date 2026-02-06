import React, { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import ContentCard from '../components/ContentCard';
import NewsletterCTA from '../components/NewsletterCTA';
import { MOCK_CONTENT } from '../constants';
import { ContentType } from '../types';
import { Filter } from 'lucide-react';

const Home: React.FC = () => {
  const [filter, setFilter] = useState<ContentType | 'ALL'>('ALL');

  const filteredContent = useMemo(() => {
    if (filter === 'ALL') return MOCK_CONTENT;
    return MOCK_CONTENT.filter(item => item.type === filter);
  }, [filter]);

  const filters = [
    { label: '전체', value: 'ALL' },
    { label: '비디오', value: ContentType.VIDEO },
    { label: '아티클', value: ContentType.ARTICLE },
    { label: '리소스', value: ContentType.RESOURCE },
    { label: '커뮤니티', value: ContentType.COMMUNITY },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/workspace/1600/900" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
              마케터를 위한 매일의 인사이트, <br/>
              <span className="text-blue-500">흩어진 점들을 연결하다.</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              검증된 소스만 엄선한 큐레이션 플랫폼. <br className="hidden sm:block"/>
              영상부터 아티클, 실무 템플릿까지 하나의 공간에서 탐색하세요.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105 shadow-lg shadow-blue-500/25">
                지금 구독하기
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold py-3 px-8 rounded-full border border-white/20 transition-all">
                인기 콘텐츠 보기
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between overflow-x-auto no-scrollbar">
            <div className="flex space-x-2">
              {filters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value as ContentType | 'ALL')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    filter === f.value
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="hidden sm:flex items-center text-slate-400 text-sm ml-4">
              <Filter className="w-4 h-4 mr-1" />
              <span>최신순 정렬</span>
            </div>
          </div>
        </div>
      </section>

      {/* Masonry Grid Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tailwind Masonry using CSS Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {filteredContent.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
        
        {filteredContent.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            해당하는 콘텐츠가 없습니다.
          </div>
        )}
      </section>
      
      <NewsletterCTA />
    </Layout>
  );
};

export default Home;
