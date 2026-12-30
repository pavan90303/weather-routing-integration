import React from 'react';

interface RiskBadgeProps {
  level?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ level = 'LOW', status, size = 'md' }) => {
  let effectiveLevel = level;
  if (status) {
    if (status.includes('SAFE')) effectiveLevel = 'LOW';
    else if (status.includes('MONITOR')) effectiveLevel = 'MEDIUM';
    else effectiveLevel = 'HIGH';
  }

  const getStyles = () => {
    switch (effectiveLevel) {
      case 'LOW':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'MEDIUM':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'HIGH':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'CRITICAL':
        return 'bg-rose-200 text-rose-950 border-rose-400 font-bold';
    }
  };

  const sizeClasses = {
    sm: 'text-xs px-2.5 py-0.5 font-bold',
    md: 'text-xs px-3 py-1 font-extrabold',
    lg: 'text-sm px-4 py-1.5 font-black',
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded-full border tracking-wide uppercase ${getStyles()} ${sizeClasses}`}
    >
      {effectiveLevel} RISK
    </span>
  );
};
