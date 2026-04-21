import React from 'react';
import LabLogo from '@/components/common/LabLogo';
import Navigation from '@/components/navigation/Navigation';
import RadialCanvas, { RadialLine } from '@/components/entry-page/RadialCanvas';

interface MainPageProps {
  onGoToEntry?: () => void;
}

const MainPage: React.FC<MainPageProps> = ({ onGoToEntry }) => {
  // Radial lines with endStyle (circle at endpoint)
  const lines: RadialLine[] = [
    { theta: 0, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 30, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 60, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 90, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 120, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 150, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 180, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 210, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 240, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 270, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 300, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
    { theta: 330, color: '#E0E8FA', width: 18, endStyle: { type: 'circle', color: '#5F6F89', radius: 8 } },
  ];

  return (
    <div className="fixed inset-0 bg-white flex flex-col overflow-hidden">
      {/* Upper half - Header area */}
      <div className="h-[120px] flex items-center justify-between px-[40px]">
        {/* Left: Lab Logo - clickable to go to entry page */}
        <div onClick={onGoToEntry}>
          <LabLogo variant="full" />
        </div>

        {/* Right: Horizontal Navigation */}
        <div className="mr-[60px]">
          <Navigation
            variant="horizontal"
            position="top-right"
          />
        </div>
      </div>

      {/* Lower half - RadialCanvas content area */}
      <div className="flex-1 relative">
        <RadialCanvas
          lines={lines}
          items={[]}
          texts={[]}
          centerX={960}
          centerY={540}
        />
      </div>
    </div>
  );
};

export default MainPage;