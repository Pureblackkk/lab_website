import React from 'react';
import { getContainerCenter, getEdgeDistance, thetaToViewportPercent } from '@/utils/radial';

export interface RadialLineEndStyle {
  type: 'circle';
  color: string;
  radius: number;
  opacity?: number;
}

export interface RadialLine {
  theta: number;
  color: string;
  length?: number;
  width?: number;
  opacity?: number;
  endStyle?: RadialLineEndStyle;
}

export interface RadialItem {
  theta: number;
  r: number;
  content: React.ReactNode;
}

export interface RadialText {
  theta: number;
  r: number;
  text: string;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  anchor?: 'start' | 'middle' | 'end';
}

interface RadialCanvasProps {
  lines: RadialLine[];
  items?: RadialItem[];
  texts?: RadialText[];
  containerWidth?: number;
  containerHeight?: number;
}

const RadialCanvas: React.FC<RadialCanvasProps> = ({
  lines,
  items = [],
  texts = [],
  containerWidth = 1920,
  containerHeight = 1080,
}) => {
  const { centerX, centerY } = getContainerCenter(containerWidth, containerHeight);

  const toLineEnd = (theta: number, length: number): { x2: number; y2: number } => {
    const radians = ((theta - 90) * Math.PI) / 180;
    return {
      x2: centerX + length * Math.cos(radians),
      y2: centerY + length * Math.sin(radians),
    };
  };

  const rToDistance = (theta: number, r: number): number => {
    const edgeDist = getEdgeDistance(theta, centerX, centerY, containerWidth, containerHeight);
    return edgeDist * r;
  };

  const toCartesian = (theta: number, distance: number): { x: number; y: number } => {
    const radians = ((theta - 90) * Math.PI) / 180;
    return {
      x: centerX + distance * Math.cos(radians),
      y: centerY + distance * Math.sin(radians),
    };
  };

  return (
    <>
      <svg
        className="absolute pointer-events-none"
        style={{ left: 0, top: 0, width: '100%', height: '100%' }}
        viewBox={`0 0 ${containerWidth} ${containerHeight}`}
        preserveAspectRatio="xMidYMid slice"
      >
        {lines.map((line, index) => {
          const edgeDist = getEdgeDistance(line.theta, centerX, centerY, containerWidth, containerHeight);
          const lineLength = (line.length ?? 1) * edgeDist;
          const end = toLineEnd(line.theta, lineLength);
          return (
            <line
              key={`line-${index}`}
              x1={centerX}
              y1={centerY}
              x2={end.x2}
              y2={end.y2}
              stroke={line.color}
              strokeWidth={line.width || 2}
              strokeOpacity={line.opacity ?? 1}
              strokeLinecap="round"
            />
          );
        })}

        {lines.map((line, index) => {
          if (!line.endStyle || line.endStyle.type !== 'circle') return null;
          const lineLength = (line.length ?? 1) * getEdgeDistance(line.theta, centerX, centerY, containerWidth, containerHeight);
          const end = toLineEnd(line.theta, lineLength);
          return (
            <circle
              key={`line-end-${index}`}
              cx={end.x2}
              cy={end.y2}
              r={line.endStyle.radius}
              fill={line.endStyle.color}
              fillOpacity={line.endStyle.opacity ?? 1}
            />
          );
        })}

        {texts.map((textItem, index) => {
          const distance = rToDistance(textItem.theta, textItem.r);
          const pos = toCartesian(textItem.theta, distance);
          let textRotation = textItem.theta - 90;
          if (textRotation > 90) textRotation += 180;

          return (
            <text
              key={`text-${index}`}
              x={pos.x}
              y={pos.y}
              fill={textItem.color || '#5F6F89'}
              fontSize={textItem.fontSize || 24}
              fontFamily={textItem.fontFamily || 'Arial'}
              fontWeight={textItem.fontWeight || 'bold'}
              textAnchor={textItem.anchor || 'middle'}
              dominantBaseline="central"
              transform={`rotate(${textRotation}, ${pos.x}, ${pos.y})`}
            >
              {textItem.text}
            </text>
          );
        })}
      </svg>

      {items.map((item, index) => {
        const pos = thetaToViewportPercent(item.theta, item.r, centerX, centerY, containerWidth, containerHeight);
        return (
          <div
            key={`item-${index}`}
            className="absolute"
            style={{
              left: pos.left,
              top: pos.top,
              transform: `translate(-50%, -50%)`,
            }}
          >
            {item.content}
          </div>
        );
      })}
    </>
  );
};

export default RadialCanvas;
