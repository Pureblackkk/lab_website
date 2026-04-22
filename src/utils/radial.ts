/**
 * Calculate the center point of a container based on its dimensions
 * @param width container width in pixels
 * @param height container height in pixels
 * @returns { centerX, centerY } center coordinates
 */
export const getContainerCenter = (width: number, height: number): { centerX: number; centerY: number } => {
  return {
    centerX: width / 2,
    centerY: height / 2,
  };
};

/**
 * Calculate the distance from center to the edge of the container along a given angle
 * @param theta angle in degrees (0-360), 0 = right, 90 = down, 180 = left, 270 = up
 * @param centerX center X coordinate
 * @param centerY center Y coordinate
 * @param width container width
 * @param height container height
 * @returns distance to edge along the angle
 */
export const getEdgeDistance = (
  theta: number,
  centerX: number,
  centerY: number,
  _width: number,
  _height: number
): number => {
  const adjusted_angle = Math.abs(theta % 180 - 90) * (Math.PI / 180);
  const boundryTheta = Math.atan2(centerY, centerX);
  const halfWidth = centerX;
  const halfHeight = centerY;

  if (adjusted_angle <= boundryTheta) {
    return halfWidth / Math.abs(Math.cos(adjusted_angle));
  } else {
    return halfHeight / Math.abs(Math.sin(adjusted_angle));
  }

  // if (Math.abs(cos) > Math.abs(sin)) {
  //   return halfWidth / Math.abs(cos);
  // } else {
  //   return halfHeight / Math.abs(sin);
  // }
};

/**
 * Convert theta and relative distance (r) to cartesian coordinates
 * @param theta angle in degrees
 * @param r relative distance (0-1) from center to edge
 * @param centerX center X coordinate
 * @param centerY center Y coordinate
 * @param width container width
 * @param height container height
 * @returns { x, y } cartesian coordinates
 */
export const thetaToCartesian = (
  theta: number,
  r: number,
  centerX: number,
  centerY: number,
  _width: number,
  _height: number
): { x: number; y: number } => {
  const edgeDist = getEdgeDistance(theta, centerX, centerY, 0, 0);
  console.log('edDist:', edgeDist);
  const distance = edgeDist * r;
  const radians = ((theta - 90) * Math.PI) / 180;
  return {
    x: centerX + distance * Math.cos(radians),
    y: centerY + distance * Math.sin(radians),
  };
};

/**
 * Convert theta to viewport percentage position
 * @param theta angle in degrees
 * @param r relative distance (0-1)
 * @param centerX center X coordinate
 * @param centerY center Y coordinate
 * @param width container width
 * @param height container height
 * @returns { left, top } viewport percentage strings
 */
export const thetaToViewportPercent = (
  theta: number,
  r: number,
  centerX: number,
  centerY: number,
  width: number,
  height: number
): { left: string; top: string } => {
  const pos = thetaToCartesian(theta, r, centerX, centerY, width, height);
  const leftPercent = (pos.x / width) * 100;
  const topPercent = (pos.y / height) * 100;
  console.log('thetaToViewportPercent:', { theta, r, pos, leftPercent, topPercent });
  return {
    left: `${leftPercent}%`,
    top: `${topPercent}%`,
  };
};
