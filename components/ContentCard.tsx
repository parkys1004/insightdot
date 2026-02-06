import React from 'react';
import { Play, FileText, Download, MessageSquare, Clock, Heart, Share2 } from 'lucide-react';
import { ContentItem, ContentType } from '../types';

interface ContentCardProps {
  item: ContentItem;
}

const ContentCard: React.FC<ContentCardProps> = ({ item }) => {
  const getTypeIcon = () => {
    switch (item.type) {
      case ContentType.VIDEO: return <Play className="w-3 h-3 text-white fill-current" />;
      case ContentType.ARTICLE: return <FileText className="w-3 h-3 text-white" />;
      case ContentType.RESOURCE: return <Download className="w-3 h-3 text-white" />;
      case ContentType.COMMUNITY: return <MessageSquare className="w-3 h-3 text-white" />;
      default: return null;
    }
  };

  const getTypeLabel = () => {
    switch (item.type) {
      case ContentType.VIDEO: return 'Video';
      case ContentType.ARTICLE: return 'Article';
      case ContentType.RESOURCE: return 'Resource';
      case ContentType.COMMUNITY: return 'Community';
      default: return '';
    }
  };

  const getTypeColor = () => {
    switch (item.type) {
      case ContentType.VIDEO: return 'bg-red-500';
      case ContentType.ARTICLE: return 'bg-blue-500';
      case ContentType.RESOURCE: return 'bg-green-500';
      case ContentType.COMMUNITY: return 'bg-purple-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="group break-inside-avoid mb-6 relative bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Thumbnail */}
      <div className="relative aspect-auto overflow-hidden">
        <img 
          src={item.thumbnail} 
          alt={item.title} 
          className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Type Badge */}
        <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1 ${getTypeColor()}`}>
          {getTypeIcon()}
          <span>{getTypeLabel()}</span>
        </div>

        {/* Action Buttons (Hover) */}
        <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
          <button className="p-2 bg-white rounded-full text-slate-600 hover:text-red-500 hover:bg-red-50 transition-colors shadow-lg">
            <Heart className="w-4 h-4" />
          </button>
          <button className="p-2 bg-white rounded-full text-slate-600 hover:text-blue-500 hover:bg-blue-50 transition-colors shadow-lg">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2 group-hover:text-blue-600 transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-slate-500 mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Metadata Row */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <img 
              src={item.author.avatar} 
              alt={item.author.name} 
              className="w-6 h-6 rounded-full ring-2 ring-white"
            />
            <span className="text-xs font-medium text-slate-600">{item.author.name}</span>
          </div>
          
          <div className="text-xs text-slate-400 font-medium flex items-center gap-1">
             {item.type === ContentType.VIDEO && (
               <><Clock className="w-3 h-3" /> {item.duration}</>
             )}
             {item.type === ContentType.ARTICLE && (
               <><Clock className="w-3 h-3" /> {item.readTime}</>
             )}
             {item.type === ContentType.RESOURCE && (
               <span className={`px-2 py-0.5 rounded-md ${item.price === 'Free' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                 {item.price}
               </span>
             )}
             {item.type === ContentType.COMMUNITY && (
               <><MessageSquare className="w-3 h-3" /> {item.commentCount}</>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCard;
