import React from 'react';
import { ResearchItem as ResearchItemType } from '@/data/research-awards/types';

interface VideoCardProps {
  item: ResearchItemType;
}

const VideoCard: React.FC<VideoCardProps> = ({ item }) => {
  return (
    <div className="flex flex-col bg-gray-50 rounded-lg overflow-hidden" style={{ width: '400px' }}>
      {/* Video */}
      <div className="w-full bg-gray-200" style={{ height: '225px' }}>
        {item.videoUrl ? (
          <iframe
            src={item.videoUrl}
            className="w-full h-full"
            style={{ borderRadius: '8px' }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            No Video
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2">
        {/* Title */}
        <h3 className="text-base font-bold text-black leading-tight">{item.title}</h3>

        {/* Author */}
        <p className="text-sm text-gray-600">{item.author}</p>

        {/* Details & PDF links */}
        <div className="flex gap-4 mt-1">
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
      </div>
    </div>
  );
};

export default VideoCard;