import React, { useMemo } from 'react';
import { NewsEventItem as NewsEventItemType } from '@/data/news-events/types';
import NewsEventItem from './NewsEventItem';

interface NewsEventsProps {
  items: NewsEventItemType[];
}

const NewsEvents: React.FC<NewsEventsProps> = ({ items }) => {
  // Sort by timeDate descending
  const sortedItems = useMemo(() => {
    return [...items].sort(
      (a, b) => new Date(b.timeDate).getTime() - new Date(a.timeDate).getTime()
    );
  }, [items]);

  if (sortedItems.length === 0) {
    return (
      <div className="text-center text-gray-400 py-12">
        No news or events to display
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Items */}
      {sortedItems.map((item) => (
        <NewsEventItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default NewsEvents;