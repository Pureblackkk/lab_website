import React, { useState, useRef } from 'react';
import EntryPage from '@/components/entry-page/EntryPage';
import MainPage from '@/components/main-page/MainPage';
import SectionIndex from '@/components/section';

type PageState = 'entry' | 'transitioning' | 'main';
type ViewState = 'main' | 'section';

const Home: React.FC = () => {
  const [pageState, setPageState] = useState<PageState>('entry');
  const [viewState, setViewState] = useState<ViewState>('main');
  const [currentSection, setCurrentSection] = useState<string>('');
  const [clickPosition, setClickPosition] = useState<{ x: number; y: number } | null>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    setClickPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    setPageState('transitioning');
  };

  const handleAnimationEnd = () => {
    if (pageState === 'transitioning') {
      setPageState('main');
    }
  };

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    setViewState('section');
  };

  const handleBackToMain = () => {
    setViewState('main');
    setCurrentSection('');
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Entry Page */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          pageState === 'entry' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <EntryPage onEnter={handleEnter} />
      </div>

      {/* Circle reveal overlay */}
      {pageState === 'transitioning' && clickPosition && (
        <div
          ref={circleRef}
          className="absolute inset-0 bg-white z-50 animate-circle-reveal"
          style={{
            clipPath: `circle(0% at ${clickPosition.x}px ${clickPosition.y}px)`,
          }}
          onAnimationEnd={handleAnimationEnd}
        />
      )}

      {/* Main Page View */}
      {pageState === 'main' && (
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            viewState === 'main' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <MainPage onNavigate={handleNavigate} onBackToMain={handleBackToMain} />
        </div>
      )}

      {/* Section View */}
      {pageState === 'main' && (
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            viewState === 'section' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <SectionIndex currentSection={currentSection} onNavigate={handleNavigate} />
        </div>
      )}
    </div>
  );
};

export default Home;