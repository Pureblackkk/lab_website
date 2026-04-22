import React, { useRef, useState, useEffect } from 'react';
import RadialCanvas, { RadialLine, RadialItem, RadialText } from '@/components/common/RadialCanvas';
import CenterIcon from '@/assets/center-icon.svg';
import KnowledgeIconSvg from '@/assets/knowledge-icon.svg';
import NoviceIconSvg from '@/assets/novice-icon.svg';
import VisualizationIconSvg from '@/assets/visualization-icon.svg';

interface EntryPageProps {
  onEnter: () => void;
}

const EntryPage: React.FC<EntryPageProps> = ({ onEnter }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        console.log('Container dimensions:', rect.width, rect.height);
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Radial lines - 6 lines in pairs 180 degrees apart at angles 10, 45, 110
  const lines: RadialLine[] = [
    { theta: 135, color: '#F0F0F0', length: 1144, width: 18 },
    { theta: 315, color: '#F0F0F0', length: 1144, width: 18 },
    { theta: 170, color: '#F0F0F0', length: 1144, width: 18 },
    { theta: 350, color: '#F0F0F0', length: 1144, width: 18 },
    { theta: 70, color: '#F0F0F0', length: 1144, width: 18 },
    { theta: 250, color: '#F0F0F0', length: 1144, width: 18 },
    { theta: 10, color: '#E0E8FA', length: 1144, width: 18 },
    { theta: 190, color: '#E0E8FA', length: 1144, width: 18 },
    { theta: 45, color: '#E0E8FA', length: 1144, width: 18 },
    { theta: 225, color: '#E0E8FA', length: 1144, width: 18 },
    { theta: 100, color: '#E0E8FA', length: 1144, width: 18 },
    { theta: 280, color: '#E0E8FA', length: 1144, width: 18 },
  ];

  // Radial items positioned around the center
  // r is now percentage (0-1) of edge distance along the angle
  const items: RadialItem[] = [
    // Knowledge icon + Knowledge (not clickable)
    {
      theta: 45,
      r: 0.5,
      content: (
        <div className="relative">
          <img src={KnowledgeIconSvg} alt="Knowledge" className="float-left" />
          <span className="block text-[#5F6F89] font-bold text-[22px] absolute ml-[60px] mt-[45px]" style={{ fontFamily: 'Arial' }}>Knowledge</span>
        </div>
      ),
    },
    // Novice icon + Novice (not clickable)
    {
      theta: 100,
      r: 0.5,
      content: (
        <div className="relative">
          <img src={NoviceIconSvg} alt="Novice" className="float-left" />
          <span className="block text-[#90A0BF] font-bold text-[22px] absolute ml-[-11px] mt-[60px]" style={{ fontFamily: 'Arial' }}>Novice</span>
        </div>
      ),
    },
    // Visualization icon + Visualization (not clickable)
    {
      theta: 280,
      r: 0.5,
      content: (
        <div className="relative">
          <img src={VisualizationIconSvg} alt="Visualization" className="float-left" />
          <span className="block text-[#5F6F89] font-bold text-[22px] absolute ml-[-45px] mt-[-55px]" style={{ fontFamily: 'Arial' }}>Visualization</span>
        </div>
      ),
    },
    // Center: center icon (clickable, enters main page)
    {
      theta: 0,
      r: 0,
      content: (
        <div className="cursor-pointer" onClick={onEnter}>
          <img src={CenterIcon} alt="Lab Logo" className="w-[87px] h-[63px]" />
        </div>
      ),
    },
  ];

  // Radial texts - text that follows the ray direction, ordered by angle
  const texts: RadialText[] = [
    { theta: 70, r: 0.2, fontSize: 14, text: 'VIDEO', color: '#000000' },
    { theta: 135, r: 0.2, fontSize: 14, text: 'TEAM', color: '#000000' },
    { theta: 170, r: 0.6, fontSize: 14, text: 'BLOG', color: '#000000' },
    { theta: 250, r: 0.3, fontSize: 14, text: 'RESEARCH AND AWARDS', color: '#000000' },
    { theta: 315, r: 0.4, fontSize: 14, text: 'ABOUT', color: '#000000' },
    { theta: 350, r: 0.35, fontSize: 14, text: 'NEW & EVENTS', color: '#000000' },
  ];

  return (
    <div ref={containerRef} className="fixed inset-0 bg-white flex items-center justify-center overflow-hidden">
      <RadialCanvas
        lines={lines}
        items={items}
        texts={texts}
        containerWidth={dimensions.width}
        containerHeight={dimensions.height}
      />
    </div>
  );
};

export default EntryPage;