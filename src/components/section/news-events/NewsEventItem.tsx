import React from 'react';
import { NewsEventItem as NewsEventItemType } from '@/data/news-events/types';

interface NewsEventItemProps {
  item: NewsEventItemType;
}

const NewsEventItem: React.FC<NewsEventItemProps> = ({ item }) => {
  return (
    <div className="flex items-start mb-8">
      {/* Left: Image */}
      <div className="w-[320px] h-[150px] bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
        <span className="text-gray-400 text-sm">No Image</span>
      </div>

      {/* Gap containing vertical timeline line */}
      <div className="w-[60px] h-[150px] relative flex items-center justify-center mb-[-32px]">
        {/* Vertical line (extends beyond gap div to connect with other items) */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gray-200 transform -translate-x-1/2 mb-[-32px]" />
        {/* Timeline dot */}
        <div className="w-[10px] h-[10px] bg-black rounded-full relative z-10 top-[-75px]" />
      </div>

      {/* Right: Year, Date, Title, Content */}
      <div className="flex-1 flex flex-col">
        {/* Year, Date, Title on same line */}
        <div className="flex items-baseline gap-6 mb-2">
          <span className="text-[16px] font-bold text-black">{item.year}</span>
          <span className="text-[16px] font-bold text-black">{item.date}</span>

          {/* Title and content */}
          <div>
            <h3 className="text-[16px] font-bold text-black">{item.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{item.content}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsEventItem;