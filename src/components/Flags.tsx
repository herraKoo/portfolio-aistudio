import React from 'react';
import { cn } from '@/src/lib/utils';

interface FlagProps {
  className?: string;
}

export const FinlandFlag: React.FC<FlagProps> = ({ className = "w-5 h-3.5" }) => (
  <svg 
    viewBox="0 0 18 11" 
    className={cn("rounded-[2px] shadow-[0_0_1px_rgba(0,0,0,0.35)] shrink-0 block", className)} 
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="18" height="11" fill="#FFFFFF" />
    <rect x="5" width="3" height="11" fill="#002F6C" />
    <rect y="4" width="18" height="3" fill="#002F6C" />
  </svg>
);

export const UKFlag: React.FC<FlagProps> = ({ className = "w-5 h-3.5" }) => (
  <svg 
    viewBox="0 0 60 30" 
    className={cn("rounded-[2px] shadow-[0_0_1px_rgba(0,0,0,0.35)] shrink-0 block", className)} 
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <clipPath id="uk-clip-s">
      <path d="M0,0 v30 h60 v-30 z"/>
    </clipPath>
    <clipPath id="uk-clip-t">
      <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/>
    </clipPath>
    <g clipPath="url(#uk-clip-s)">
      <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6"/>
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-clip-t)" stroke="#C8102E" strokeWidth="4"/>
      <path d="M30,0 v30 M0,15 h60" stroke="#FFFFFF" strokeWidth="10"/>
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
    </g>
  </svg>
);
