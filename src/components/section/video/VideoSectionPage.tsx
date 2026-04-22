import React from 'react';
import SectionLayout from '../common/SectionLayout';
import VideoSection from './VideoSection';
import { ResearchItem } from '@/data/research-awards/types';
import { parseJSONL } from '@/utils/jsonl';

// Load research items from JSONL
import researchItemsJson from '@/data/research-awards/research-items.jsonl?raw';
const researchItems: ResearchItem[] = parseJSONL<ResearchItem>(researchItemsJson);

interface VideoSectionPageProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  onBackToMain?: () => void;
}

const VideoSectionPage: React.FC<VideoSectionPageProps> = ({
  currentSection,
  onNavigate,
  onBackToMain,
}) => {
  return (
    <SectionLayout
      title="Video"
      currentSection={currentSection}
      onNavigate={onNavigate}
      onBackToMain={onBackToMain}
    >
      <VideoSection items={researchItems} />
    </SectionLayout>
  );
};

export default VideoSectionPage;