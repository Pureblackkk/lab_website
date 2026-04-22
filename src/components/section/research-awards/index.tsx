import React from 'react';
import SectionLayout from '../common/SectionLayout';
import ResearchAwards from './ResearchAwards';
import { ResearchItem } from '@/data/research-awards/types';
import { parseJSONL } from '@/utils/jsonl';

// Load research items from JSONL
import researchItemsJson from '@/data/research-awards/research-items.jsonl?raw';
const researchItems: ResearchItem[] = parseJSONL<ResearchItem>(researchItemsJson);

interface ResearchAwardsSectionProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  onBackToMain?: () => void;
}

const ResearchAwardsSection: React.FC<ResearchAwardsSectionProps> = ({
  currentSection,
  onNavigate,
  onBackToMain,
}) => {
  return (
    <SectionLayout
      title="Research And Awards"
      currentSection={currentSection}
      onNavigate={onNavigate}
      onBackToMain={onBackToMain}
    >
      <ResearchAwards items={researchItems} />
    </SectionLayout>
  );
};

export default ResearchAwardsSection;