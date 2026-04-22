import React from 'react';
import SectionLayout from '@/components/section/common/SectionLayout';
import ResearchAwardsSection from './research-awards';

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
      return (
        <SectionLayout title="New & Events" currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain}>
          <p>New & Events section content</p>
        </SectionLayout>
      );
    case 'RESEARCH AND AWARDS':
      return <ResearchAwardsSection currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain} />;
    case 'VIDEO':
      return (
        <SectionLayout title="Video" currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain}>
          <p>Video section content</p>
        </SectionLayout>
      );
    case 'TEAM':
      return (
        <SectionLayout title="Team" currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain}>
          <p>Team section content</p>
        </SectionLayout>
      );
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