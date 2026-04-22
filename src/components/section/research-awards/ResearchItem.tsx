import React from 'react';
import { ResearchItem as ResearchItemType } from '@/data/research-awards/types';

interface ResearchItemProps {
  item: ResearchItemType;
}

const ResearchItem: React.FC<ResearchItemProps> = ({ item }) => {
  return (
    <div className="flex gap-6 bg-gray-50 rounded-lg p-6 mb-4">
      {/* Image placeholder */}
      <div className="w-[200px] h-[150px] bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
        <span className="text-gray-400 text-sm">No Image</span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* Title and year */}
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold text-black leading-tight pr-4">{item.title}</h3>
          <span className="text-sm text-gray-500 flex-shrink-0">{item.time}</span>
        </div>

        {/* Author */}
        <p className="text-sm text-gray-600 mb-3">{item.author}</p>

        {/* Abstract */}
        <p className="text-sm text-gray-700 mb-4 line-clamp-3">{item.abstract}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-gray-200 text-gray-600 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 mt-auto">
          <a
            href={item.detailsLink}
            className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
          >
            Details
          </a>
          <a
            href={item.pdfLink}
            className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
          >
            PDF
          </a>
        </div>
      </div>
    </div>
  );
};

export default ResearchItem;