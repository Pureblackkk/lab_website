import React from 'react';
import SectionLayout from '@/components/section/common/SectionLayout';
import ResearchAwardsSection from './research-awards';
import NewsEventsSection from './news-events';
import TeamSection from './team';
import VideoSectionPage from './video/VideoSectionPage';
import AboutSectionPage from './about/AboutSectionPage';

interface SectionIndexProps {
  currentSection: string;
  onNavigate: (section: string) => void;
  onBackToMain?: () => void;
}

const SectionIndex: React.FC<SectionIndexProps> = ({ currentSection, onNavigate, onBackToMain }) => {
  // Dynamic import based on current section
  switch (currentSection.toUpperCase()) {
    case 'ABOUT':
      return <AboutSectionPage currentSection={currentSection} onNavigate={onNavigate} onBackToMain={onBackToMain} />;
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

export default SectionIndex;