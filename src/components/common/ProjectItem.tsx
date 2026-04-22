import React from 'react';
import { TextPosition } from '@/data/main-projects-config/types';

interface ProjectItemProps {
  iconUrl: string;
  text: string;
  textPosition?: TextPosition;
  iconSize?: number;
  textColor?: string;
  fontSize?: number;
}

interface PositionStyle {
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  textAlign: 'left' | 'right' | 'center' | 'justify' | 'inherit';
  transform?: string;
}

const getTextPositionStyles = (position: TextPosition): PositionStyle => {
  switch (position) {
    case 'top':
      return { bottom: '110%', left: '50%', textAlign: 'center', transform: 'translateX(-50%)' };
    case 'bottom':
      return { top: '110%', left: '50%', textAlign: 'center', transform: 'translateX(-50%)' };
    case 'left':
      // text on the left side of icon - text ends at icon start, so right-align text
      return { top: '50%', right: '110%', textAlign: 'right', transform: 'translateY(-50%)' };
    case 'right':
      // text on the right side of icon - text starts at icon end, so left-align text
      return { top: '50%', left: '110%', textAlign: 'left', transform: 'translateY(-50%)' };
    case 'top-left':
      return { bottom: '110%', right: '110%', textAlign: 'left' };
    case 'top-right':
      return { bottom: '110%', left: '110%', textAlign: 'right' };
    case 'bottom-left':
      return { top: '110%', right: '110%', textAlign: 'left' };
    case 'bottom-right':
      return { top: '110%', left: '110%', textAlign: 'right' };
    default:
      return { top: '50%', left: '110%', textAlign: 'left', transform: 'translateY(-50%)' };
  }
};

const ProjectItem: React.FC<ProjectItemProps> = ({
  iconUrl,
  text,
  textPosition = 'right',
  iconSize = 100,
  textColor = '#808080',
  fontSize = 14,
}) => {
  const pos = getTextPositionStyles(textPosition);

  if (!iconUrl) {
    return null;
  }

  return (
    <div className="relative" style={{ width: iconSize, height: iconSize }}>
      <img
        src={iconUrl}
        alt={text}
        className="object-contain"
        style={{ width: iconSize, height: iconSize }}
      />
      <span
        className="absolute pointer-events-none"
        style={{
          ...pos,
          color: textColor,
          fontSize,
          fontWeight: 'bold',
          fontFamily: 'Arial',
          whiteSpace: 'pre',
          maxWidth: '500px',
          textAlign: 'center',
        }}
      >
        {text}
      </span>
    </div>
  );
};

export default ProjectItem;