import React from 'react';
import { BUSINESS_INFO } from '../data/business';

interface RoofLogoProps {
  variant?: 'light' | 'dark';
}

/**
 * Recreated crisp vector emblem matching the official Just Roofs LLC yard sign
 * layered double-gable roof mark paired with the company wordmark.
 */
export const RoofLogo: React.FC<RoofLogoProps> = ({ variant = 'dark' }) => {
  const isLight = variant === 'light';
  const mainRoofFill = isLight ? '#FFFFFF' : '#1B365D';
  const accentSlopeFill = '#D5A34A';
  const ridgeStroke = isLight ? '#112440' : '#FFFFFF';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="44"
        height="28"
        viewBox="0 0 56 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Main rear pitched roof plane (bold trapezoid from yard sign) */}
        <path
          d="M19 6L41 6L54 24H31L19 6Z"
          fill={mainRoofFill}
        />
        {/* Crisp interior shadow cut separating the front gable from main roof */}
        <path
          d="M21.5 11L32.5 24H24L17 15.5L21.5 11Z"
          fill={accentSlopeFill}
        />
        {/* Front left overlapping gable roofline */}
        <path
          d="M2 24L17.5 8.5L31.5 24H26.5L17.5 14L7 24H2Z"
          fill={mainRoofFill}
        />
        {/* Clean crisp ridge highlight separating the overlapping planes */}
        <path
          d="M17.5 8.5L29 21.5"
          stroke={ridgeStroke}
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        {/* Architectural eave baseline */}
        <path
          d="M2 29H54"
          stroke={isLight ? 'rgba(213,163,74,0.8)' : '#D5A34A'}
          strokeWidth="2.2"
          strokeLinecap="square"
        />
      </svg>
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          isLight ? 'text-white' : 'text-navy-900'
        }`}
      >
        {BUSINESS_INFO.name}
      </span>
    </span>
  );
};
