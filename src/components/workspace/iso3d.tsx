import React from 'react';

/**
 * Project 3D coordinates (x, y, z) into 2D isometric SVG space.
 */
export function isoProject(
  x: number,
  y: number,
  z = 0,
  originX = 200,
  originY = 50,
  scaleX = 18,
  scaleY = 9,
  scaleZ = 18
): [number, number] {
  const sx = originX + (x - y) * scaleX;
  const sy = originY + (x + y) * scaleY - z * scaleZ;
  return [sx, sy];
}

interface IsoBlockProps {
  x: number;
  y: number;
  h: number;
  w?: number;
  d?: number;
  topColor: string;
  leftColor: string;
  rightColor: string;
  strokeColor?: string;
  opacity?: number;
  originX?: number;
  originY?: number;
  scaleX?: number;
  scaleY?: number;
  scaleZ?: number;
  title?: string;
}

/**
 * Reusable 3D extruded isometric prism for grids, bar charts, and ranking towers.
 */
export function IsoBlock({
  x,
  y,
  h,
  w = 0.88,
  d = 0.88,
  topColor,
  leftColor,
  rightColor,
  strokeColor = '#272727',
  opacity = 1,
  originX = 200,
  originY = 50,
  scaleX = 18,
  scaleY = 9,
  scaleZ = 18,
  title,
}: IsoBlockProps) {
  const p = (px: number, py: number, pz: number) =>
    isoProject(px, py, pz, originX, originY, scaleX, scaleY, scaleZ);

  const [tx, ty] = p(x, y, h);
  const [rx, ry] = p(x + w, y, h);
  const [bx, by] = p(x + w, y + d, h);
  const [lx, ly] = p(x, y + d, h);

  const [rbX, rbY] = p(x + w, y, 0);
  const [bbX, bbY] = p(x + w, y + d, 0);
  const [lbX, lbY] = p(x, y + d, 0);

  return (
    <g opacity={opacity}>
      {title && <title>{title}</title>}
      <polygon
        points={`${tx},${ty} ${rx},${ry} ${bx},${by} ${lx},${ly}`}
        fill={topColor}
        stroke={strokeColor}
        strokeWidth="0.7"
      />
      <polygon
        points={`${lx},${ly} ${bx},${by} ${bbX},${bbY} ${lbX},${lbY}`}
        fill={leftColor}
        stroke={strokeColor}
        strokeWidth="0.7"
      />
      <polygon
        points={`${bx},${by} ${rx},${ry} ${rbX},${rbY} ${bbX},${bbY}`}
        fill={rightColor}
        stroke={strokeColor}
        strokeWidth="0.7"
      />
    </g>
  );
}

interface IsoFloorGridProps {
  size?: number;
  divisions?: number;
  originX?: number;
  originY?: number;
  scaleX?: number;
  scaleY?: number;
}

/**
 * Tilted 3D isometric coordinate floor plane.
 */
export function IsoFloorGrid({
  size = 10,
  divisions = 5,
  originX = 210,
  originY = 48,
  scaleX = 16,
  scaleY = 8,
}: IsoFloorGridProps) {
  const p = (x: number, y: number) => isoProject(x, y, 0, originX, originY, scaleX, scaleY, 18);
  const [p0x, p0y] = p(0, 0);
  const [p1x, p1y] = p(size, 0);
  const [p2x, p2y] = p(size, size);
  const [p3x, p3y] = p(0, size);

  const lines: React.ReactNode[] = [];
  const step = size / divisions;
  for (let i = 1; i < divisions; i++) {
    const v = i * step;
    const [a1, b1] = p(v, 0);
    const [a2, b2] = p(v, size);
    const [c1, d1] = p(0, v);
    const [c2, d2] = p(size, v);
    lines.push(
      <line key={`vx-${i}`} x1={a1} y1={b1} x2={a2} y2={b2} stroke="#272727" strokeWidth="0.7" />,
      <line key={`vy-${i}`} x1={c1} y1={d1} x2={c2} y2={d2} stroke="#272727" strokeWidth="0.7" />
    );
  }

  return (
    <g>
      <polygon
        points={`${p0x},${p0y} ${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}`}
        fill="#08080A"
        stroke="#313131"
        strokeWidth="0.9"
      />
      {lines}
    </g>
  );
}

interface IsoSphereNodeProps {
  x: number;
  y: number;
  z: number;
  radius?: number;
  color: string;
  strokeColor?: string;
  label?: string;
  originX?: number;
  originY?: number;
  scaleX?: number;
  scaleY?: number;
  scaleZ?: number;
}

/**
 * 3D elevated sphere with vertical projection stem to the floor plane (z=0).
 */
export function IsoSphereNode({
  x,
  y,
  z,
  radius = 4.5,
  color,
  strokeColor = '#FFFFFF',
  label,
  originX = 210,
  originY = 48,
  scaleX = 16,
  scaleY = 8,
  scaleZ = 18,
}: IsoSphereNodeProps) {
  const [fx, fy] = isoProject(x, y, 0, originX, originY, scaleX, scaleY, scaleZ);
  const [sx, sy] = isoProject(x, y, z, originX, originY, scaleX, scaleY, scaleZ);

  return (
    <g>
      <line
        x1={fx}
        y1={fy}
        x2={sx}
        y2={sy}
        stroke={color}
        strokeWidth="0.9"
        strokeDasharray="2 2"
        opacity="0.55"
      />
      <circle cx={fx} cy={fy} r={Math.max(1.5, radius * 0.4)} fill={color} opacity="0.45" />
      <circle cx={sx} cy={sy} r={radius} fill={color} stroke={strokeColor} strokeWidth="0.9" />
      <circle cx={sx - radius * 0.3} cy={sy - radius * 0.3} r={radius * 0.28} fill="#FFFFFF" opacity="0.7" />
      {label && (
        <text
          x={sx}
          y={sy - radius - 3}
          textAnchor="middle"
          fill={color}
          fontSize="7"
          fontFamily="monospace"
          fontWeight="bold"
        >
          {label}
        </text>
      )}
    </g>
  );
}

