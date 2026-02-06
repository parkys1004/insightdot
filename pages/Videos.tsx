import React from 'react';
import Layout from '../components/Layout';
import ContentCard from '../components/ContentCard';
import { MOCK_CONTENT } from '../constants';
import { ContentType } from '../types';
import { PlayCircle } from 'lucide-react';

const Videos: React.FC = () => {
  const videos = MOCK_CONTENT.filter(item => item.type === ContentType.VIDEO);

  return (
    <Layout>
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-red-600 rounded-xl">
              <PlayCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold">비디오/영상</h1>
          </div>
          <p className="text-slate-400 max-w-2xl text-lg">
            유튜브 마케팅 트렌드부터 실무 웨비나까지. <br/>
            이동 중에도 가볍게 시청할 수 있는 엄선된 영상 콘텐츠입니다.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((item) => (
               <ContentCard key={item.id} item={item} />
            ))}
        </div>
      </div>
    </Layout>
  );
};

export default Videos;
