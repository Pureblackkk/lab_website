import React from 'react';
import SectionLayout from '@/components/section/common/SectionLayout';
import ResearchAwardsSection from './research-awards';
import NewsEventsSection from './news-events';
import TeamSection from './team';
import VideoSectionPage from './video/VideoSectionPage';

interface SectionIndexProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  onBackToMain?: () => void;
}

const SectionIndex: React.FC<SectionIndexProps> = ({ currentSection, onNavigate, onBackToMain }) => {
  // Dynamic import based on current section
  switch (currentSection.toUpperCase()) {
    case 'ABOUT':
      return (
        <SectionLayout title="About" currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain}>
          <p>About section content</p>
        </SectionLayout>
      );
    case 'NEW & EVENTS':
      return <NewsEventsSection currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain} />;
    case 'RESEARCH AND AWARDS':
      return <ResearchAwardsSection currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain} />;
    case 'VIDEO':
      return <VideoSectionPage currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain} />;
    case 'TEAM':
      return <TeamSection currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain} />;
    default:
      return (
        <SectionLayout title={currentSection} currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain}>
          <p>Section content</p>
        </SectionLayout>
      );
  }
};

// const ResearchAwardsSection: React.FC<{ currentSection: string; onNavigate: (section: string) => void; onBackToMain?: () => void }> = ({
//   currentSection,
//   onNavigate,
//   onBackToMain,
// }) => {
//   return (
//     <SectionLayout title="Research And Awards" currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain}>
//       <p>Research Awards content - coming soon</p>
//     </SectionLayout>
//   );
// };

export default SectionIndex;