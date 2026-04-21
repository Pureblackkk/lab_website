import React, { useState, useRef } from 'react';
import EntryPage from '../components/entry-page/EntryPage';
import MainPage from '../components/main-page/MainPage';

type PageState = 'entry' | 'transitioning' | 'main';

const Home: React.FC = () => {
  const [pageState, setPageState] = useState<PageState>('entry');
  const [clickPosition, setClickPosition] = useState<{ x: number; y: number } | null>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  const handleEnter = (event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    setClickPosition({ x, y });
    setPageState('transitioning');
  };

  const handleAnimationEnd = () => {
    if (pageState === 'transitioning') {
      setPageState('main');
    }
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

      {/* Main Page */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          pageState === 'main' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <MainPage />
      </div>
    </div>
  );
};

export default Home;