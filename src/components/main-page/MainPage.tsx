import React, { useRef, useState, useEffect } from 'react';
import LabLogo from '@/components/common/LabLogo';
import Navigation from '@/components/navigation/Navigation';
import RadialCanvas, { RadialLine, RadialItem } from '@/components/common/RadialCanvas';
import CenterIcon from '@/assets/center-icon.svg';
import ProjectItem from '@/components/common/ProjectItem';
import { ProjectData } from '@/data/main-projects-config/types';
import { parseJSONL } from '@/utils/jsonl';
import { getIconUrl } from '@/utils/icons';

// Load projects from JSONL
import projectsJsonl from '@/data/main-projects-config/projects.jsonl?raw';
const projects: ProjectData[] = parseJSONL<ProjectData>(projectsJsonl);

interface MainPageProps {
  onNavigate?: (section: string) => void;
  onBackToMain?: () => void;
}

const MainPage: React.FC<MainPageProps> = ({ onNavigate, onBackToMain }) => {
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

  const handleNavClick = (item: string) => {
    if (onNavigate) {
      onNavigate(item);
    }
  };

  // Radial lines with endStyle (circle at endpoint)
  const lines: RadialLine[] = [
    // Decoration lines
    { theta: 10, color: '#E0E8FA', width: 18, opacity: 0.2 },
    { theta: 190, color: '#E0E8FA', width: 18, opacity: 0.2 },
    { theta: 70, color: '#E0E8FA', width: 18, opacity: 0.2 },
    { theta: 250, color: '#E0E8FA', width: 18, opacity: 0.2 },
    { theta: 135, color: '#F0F0F0', width: 18, opacity: 0.2 },
    { theta: 315, color: '#F0F0F0', width: 18, opacity: 0.2 },

    // Project lines - length is relative distance (0-1)
    { theta: 45, color: '#F8F8F8', width: 9, length: 0.7, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 225, color: '#F8F8F8', width: 9, length: 0.6, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 100, color: '#F8F8F8', width: 9, length: 0.4, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 280, color: '#F8F8F8', width: 9, length: 0.4, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 120, color: '#F8F8F8', width: 8, length: 0.5, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 300, color: '#F8F8F8', width: 8, length: 0.3, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 160, color: '#F8F8F8', width: 5, length: 0.5, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
    { theta: 340, color: '#F8F8F8', width: 5, length: 0.3, endStyle: { type: 'circle', color: '#D9D9D9', radius: 8 } },
  ];

  // Project line lengths map for calculating item positions (sorted by theta ascending)
  const projectLineLengths: Record<number, number> = {
    45: 0.7,
    100: 0.4,
    120: 0.5,
    160: 0.5,
    225: 0.6,
    280: 0.4,
    300: 0.3,
    340: 0.3,
  };

  // Generate project items based on projects data from JSONL
  const projectItems: RadialItem[] = projects.map((project) => {
    const lineLength = projectLineLengths[project.theta] || 0.5;
    return {
      theta: project.theta,
      r: lineLength + project.rOffset,
      content: (
        <ProjectItem
          iconUrl={getIconUrl(project.icon)}
          text={project.text}
          textPosition={project.textPosition}
          iconSize={project.iconSize}
          textColor={project.textColor}
          fontSize={project.fontSize}
        />
      ),
    };
  });

  // Center icon item
  const centerItem: RadialItem = {
    theta: 0,
    r: 0,
    content: (
      <div className="cursor-pointer">
        <img src={CenterIcon} alt="Lab Logo" className="w-[87px] h-[63px]" />
      </div>
    ),
  };

  const items: RadialItem[] = [centerItem, ...projectItems];

  return (
    <div className="fixed inset-0 bg-white flex flex-col overflow-hidden">
      {/* Upper half - Header area */}
      <div className="h-[120px] flex items-center justify-between px-[40px]">
        {/* Left: Lab Logo - clickable to go to entry page */}
        <div>
          <LabLogo variant="full" onClick={onBackToMain} />
        </div>

        {/* Right: Horizontal Navigation */}
        <div className="mr-[60px]">
          <Navigation
            variant="horizontal"
            position="top-right"
            onNavClick={handleNavClick}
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