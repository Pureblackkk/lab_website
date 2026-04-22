import React, { useRef, useState, useEffect } from 'react';
import LabLogo from '@/components/common/LabLogo';
import Navigation from '@/components/navigation/Navigation';
import RadialCanvas, { RadialLine, RadialItem } from '@/components/common/RadialCanvas';
import CenterIcon from '@/assets/center-icon.svg';

const MainPage: React.FC = () => {
  const lowerRef = useRef<HTMLDivElement>(null);
  const [lowerDimensions, setLowerDimensions] = useState({ width: 1920, height: 960 });

  useEffect(() => {
    const updateDimensions = () => {
      if (lowerRef.current) {
        const rect = lowerRef.current.getBoundingClientRect();
        console.log('Lower container dimensions:', rect.width, rect.height);
        setLowerDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Radial lines with endStyle (circle at endpoint)
  const lines: RadialLine[] = [
    // Decoration lines
    { theta: 10, color: '#E0E8FA', width: 18, opacity: 0.2 },
    { theta: 190, color: '#E0E8FA', width: 18, opacity: 0.2 },
    { theta: 70, color: '#E0E8FA', width: 18, opacity: 0.2 },
    { theta: 250, color: '#E0E8FA', width: 18, opacity: 0.2 },
    { theta: 135, color: '#F0F0F0', width: 18, opacity: 0.2 },
    { theta: 315, color: '#F0F0F0', width: 18, opacity: 0.2 },

    // Project lines
    { theta: 45, color: '#F8F8F8', width: 9, length: 0.7, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 225, color: '#F8F8F8', width: 9, length: 0.6, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 100, color: '#F8F8F8', width: 9, length: 0.4, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 280, color: '#F8F8F8', width: 9, length: 0.4, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 120, color: '#F8F8F8', width: 8, length: 0.5, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 300, color: '#F8F8F8', width: 8, length: 0.3, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 170, color: '#F8F8F8', width: 5, length: 0.5, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 350, color: '#F8F8F8', width: 5, length: 0.3, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
  ];

  // Rendering items
  const items: RadialItem[] = [
    // Center: center icon (clickable, enters main page)
    {
      theta: 0,
      r: 0,
      content: (
        <div className="cursor-pointer">
          <img src={CenterIcon} alt="Lab Logo" className="w-[87px] h-[63px]" />
        </div>
      ),
    },
  ];

  return (
    <div className="fixed inset-0 bg-white flex flex-col overflow-hidden">
      {/* Upper half - Header area */}
      <div className="h-[120px] flex items-center justify-between px-[40px]">
        {/* Left: Lab Logo - clickable to go to entry page */}
        <div>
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
      <div ref={lowerRef} className="flex-1 relative">
        <RadialCanvas
          lines={lines}
          items={items}
          texts={[]}
          containerWidth={lowerDimensions.width}
          containerHeight={lowerDimensions.height}
        />
      </div>
    </div>
  );
};

export default MainPage;