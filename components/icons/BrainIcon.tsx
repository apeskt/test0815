
import React from 'react';

interface IconProps {
  className?: string;
}

export const BrainIcon: React.FC<IconProps> = ({ className }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 14a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 14a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 16a3.5 3.5 0 0 0 0 -7h-.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.5 16a3.5 3.5 0 0 1 0 -7h.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v.8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v2.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.5v-2.5" />
    </svg>
  );
};
