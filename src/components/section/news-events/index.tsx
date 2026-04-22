import React from 'react';
import SectionLayout from '@/components/section/common/SectionLayout';
import NewsEvents from './NewsEvents';
import { NewsEventItem } from '@/data/news-events/types';
import { parseJSONL } from '@/utils/jsonl';

// Load news events from JSONL
import newsEventsJson from '@/data/news-events/news-events.jsonl?raw';
const newsEvents: NewsEventItem[] = parseJSONL<NewsEventItem>(newsEventsJson);

interface NewsEventsSectionProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  onBackToMain?: () => void;
}

const NewsEventsSection: React.FC<NewsEventsSectionProps> = ({
  currentSection,
  onNavigate,
  onBackToMain,
}) => {
  return (
    <SectionLayout
      title="News & Events"
      currentSection={currentSection}
      onNavigate={onNavigate}
      onBackToMain={onBackToMain}
    >
      <NewsEvents items={newsEvents} />
    </SectionLayout>
  );
};

export default NewsEventsSection;