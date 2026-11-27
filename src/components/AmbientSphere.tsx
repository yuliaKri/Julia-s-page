import React, { useId } from 'react';
import styled, { keyframes } from 'styled-components';

const circleDrift = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) rotate(-12deg); }
  50% { transform: translate3d(-24px, 18px, 0) rotate(6deg); }
`;

const sphereTurn = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// Decorative only: outside the document flow and always below interactive content.
const AmbientCircle = styled.svg`
  position: absolute;
  z-index: 0;
  top: 46px;
  right: calc(50% - 760px);
  width: 520px;
  height: 520px;
  pointer-events: none;
  user-select: none;
  opacity: 0.68;
  transform: rotate(-12deg);
  animation: ${circleDrift} 12s ease-in-out infinite;

  @media (max-width: 640px) {
    top: 78px;
    right: -100px;
    width: 260px;
    height: 260px;
    opacity: 0.6;
  }

  @media (prefers-reduced-motion: reduce) {
    &&,
    && * {
      animation: none;
    }
  }
`;

const SphereLines = styled.g`
  transform-origin: 260px 260px;
  animation: ${sphereTurn} 18s linear infinite;
`;

// A soft moving window reveals only a portion of the wireframe at a time.
// Its independent rotation makes the light appear to travel across the sphere.
const GradientSweep = styled.g`
  transform-origin: 260px 260px;
  animation: ${sphereTurn} 10s linear infinite;
`;

export const AmbientSphere: React.FC = () => {
  const id = useId().replace(/:/g, '');
  const colourId = `sphere-${id}-colour`;
  const revealId = `sphere-${id}-reveal`;
  const maskId = `sphere-${id}-mask`;

  return (
    <AmbientCircle
      data-ambient-sphere
      viewBox="0 0 520 520"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={colourId}
          x1="70"
          y1="60"
          x2="440"
          y2="460"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#aa87e7" />
          <stop offset="0.45" stopColor="#80c9d4" />
          <stop offset="1" stopColor="#d3a0d6" />
        </linearGradient>
        <radialGradient id={revealId}>
          <stop offset="0" stopColor="white" />
          <stop offset="0.3" stopColor="white" stopOpacity="0.95" />
          <stop offset="0.7" stopColor="white" stopOpacity="0.3" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="520" height="520">
          <GradientSweep data-sphere-reveal>
            <ellipse cx="330" cy="200" rx="205" ry="185" fill={`url(#${revealId})`} />
          </GradientSweep>
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <SphereLines data-sphere-lines stroke={`url(#${colourId})`} strokeWidth="0.8">
          {Array.from({ length: 15 }, (_, index) => (
            <ellipse key={`meridian-${index}`} cx="260" cy="260" rx={14 + index * 14} ry="218" />
          ))}
          {Array.from({ length: 9 }, (_, index) => (
            <ellipse
              key={`orbit-${index}`}
              cx="260"
              cy="260"
              rx="218"
              ry={12 + index * 24}
              transform="rotate(-32 260 260)"
            />
          ))}
        </SphereLines>
      </g>
    </AmbientCircle>
  );
};
