import React from 'react';
import { ResearchItem as ResearchItemType } from '@/data/research-awards/types';

interface ResearchItemProps {
  item: ResearchItemType;
}

const ResearchItem: React.FC<ResearchItemProps> = ({ item }) => {
  return (
    <div className="flex gap-6 bg-gray-50 rounded-lg p-6 mb-4" style={{ height: '290px' }}>
      {/* Image */}
      <div className="w-[400px] h-[250px] bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden">
        <span className="text-gray-400 text-sm">No Image</span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* Title */}
        <h3 className="text-lg font-bold text-black leading-tight mb-2">{item.title}</h3>

        {/* Author */}
        <p className="text-sm text-gray-600 mb-3">{item.author}</p>

        {/* Abstract */}
        <p className="text-sm text-gray-700 mb-4 flex-1 line-clamp-3">{item.abstract}</p>

        {/* Details & PDF links */}
        <div className="flex gap-4 mb-3">
          <a
            href={item.detailsLink}
            className="text-sm text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
          >
            Details
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
          <a
            href={item.pdfLink}
            className="text-sm text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
          >
            PDF
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Labels */}
        <div className="flex flex-wrap gap-2">
          {item.labels.map((label) => (
            <span
              key={label}
              className="px-3 py-1 bg-gray-200 text-gray-600 text-xs rounded-full"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResearchItem;