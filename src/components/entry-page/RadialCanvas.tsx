import React from 'react';

export interface RadialLineEndStyle {
  type: 'circle';
  color: string;
  radius: number;
}

export interface RadialLine {
  theta: number; // angle in degrees (0-360), 0 = right, 90 = bottom, 180 = left, 270 = top
  color: string;
  length?: number; // Optional - if not provided, auto-extend to screen edge
  width?: number;
  endStyle?: RadialLineEndStyle;
}

export interface RadialItem {
  theta: number; // angle in degrees
  r: number; // distance from center as percentage (0-1) of edge distance along this angle
  content: React.ReactNode;
  rotation?: number; // optional rotation override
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
  centerX?: number;
  centerY?: number;
}

const RadialCanvas: React.FC<RadialCanvasProps> = ({
  lines,
  items = [],
  texts = [],
  centerX = 960,
  centerY = 540,
}) => {
  // Calculate distance from center to edge along a given angle
  const getEdgeDistance = (theta: number): number => {
    const radians = ((theta - 90) * Math.PI) / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);

    const halfWidth = centerX;
    const halfHeight = centerY;

    if (Math.abs(cos) > Math.abs(sin)) {
      return halfWidth / Math.abs(cos);
    } else {
      return halfHeight / Math.abs(sin);
    }
  };

  const rToDistance = (theta: number, r: number): number => {
    const edgeDist = getEdgeDistance(theta);
    return edgeDist * r;
  };

  const toCartesian = (theta: number, distance: number): { x: number; y: number } => {
    const radians = ((theta - 90) * Math.PI) / 180;
    return {
      x: centerX + distance * Math.cos(radians),
      y: centerY + distance * Math.sin(radians),
    };
  };

  const toLineEnd = (theta: number, length: number): { x2: number; y2: number } => {
    const radians = ((theta - 90) * Math.PI) / 180;
    return {
      x2: centerX + length * Math.cos(radians),
      y2: centerY + length * Math.sin(radians),
    };
  };

  // Convert percentage position to viewport percentage for HTML positioning
  const toViewportPercent = (theta: number, r: number): { left: string; top: string } => {
    const distance = rToDistance(theta, r);
    const pos = toCartesian(theta, distance);
    const leftPercent = (pos.x / 1920) * 100;
    const topPercent = (pos.y / 1080) * 100;
    return {
      left: `${leftPercent}%`,
      top: `${topPercent}%`,
    };
  };

  return (
    <>
      {/* SVG for lines and text */}
      <svg
        className="absolute pointer-events-none"
        style={{ left: 0, top: 0, width: '100%', height: '100%' }}
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Render radial lines */}
        {lines.map((line, index) => {
          const lineLength = line.length ?? getEdgeDistance(line.theta);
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
              strokeLinecap="round"
            />
          );
        })}

        {/* Render radial line end styles */}
        {lines.map((line, index) => {
          if (!line.endStyle || line.endStyle.type !== 'circle') return null;
          const lineLength = line.length ?? getEdgeDistance(line.theta);
          const end = toLineEnd(line.theta, lineLength);
          return (
            <circle
              key={`line-end-${index}`}
              cx={end.x2}
              cy={end.y2}
              r={line.endStyle.radius}
              fill={line.endStyle.color}
            />
          );
        })}

        {/* Render radial texts */}
        {texts.map((textItem, index) => {
          const distance = rToDistance(textItem.theta, textItem.r);
          const pos = toCartesian(textItem.theta, distance);
          // Text rotation: theta 0 = right, rotate 90 to go UP along the line
          // So rotation = 90 - theta to align text with line direction
          let textRotation = textItem.theta - 90;
          if (textRotation > 90) textRotation += 180; // Normalize to 0-360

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

      {/* HTML overlay for items (supports arbitrary React components, no rotation) */}
      {items.map((item, index) => {
        const pos = toViewportPercent(item.theta, item.r);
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
