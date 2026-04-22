import React from 'react';
import SectionLayout from '../common/SectionLayout';
import AboutSection from './AboutSection';
import { AboutData } from '@/data/about/types';
import { parseJSONL } from '@/utils/jsonl';

// Load about data from JSONL
import aboutDataJson from '@/data/about/about.jsonl?raw';
const aboutData: AboutData[] = parseJSONL<AboutData>(aboutDataJson);

interface AboutSectionPageProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  onBackToMain?: () => void;
}

const AboutSectionPage: React.FC<AboutSectionPageProps> = ({
  currentSection,
  onNavigate,
  onBackToMain,
}) => {
  const data = aboutData[0];

  return (
    <SectionLayout
      title="About"
      currentSection={currentSection}
      onNavigate={onNavigate}
      onBackToMain={onBackToMain}
    >
      {data && <AboutSection data={data} />}
    </SectionLayout>
  );
};

export default AboutSectionPage;