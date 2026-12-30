import React from 'react';
import { LucideIcon } from 'lucide-react';
import { RiskBadge } from '../safety/RiskBadge';
import { RiskLevel } from '../../types';

interface SummaryCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  subtext?: string;
  riskLevel?: RiskLevel;
  iconColorClass?: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  unit,
  icon: Icon,
  subtext,
  riskLevel,
  iconColorClass = 'bg-blue-50 text-blue-600',
}) => {
  return (
    <div className="flex flex-col justify-between p-5 bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${iconColorClass} shrink-0`}>
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {title}
          </span>
        </div>

        {riskLevel && <RiskBadge level={riskLevel} size="sm" />}
      </div>

      <div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {value}
          </span>
          {unit && <span className="text-sm font-semibold text-slate-500">{unit}</span>}
        </div>

        {subtext && <p className="mt-1 text-xs text-slate-500 font-medium">{subtext}</p>}
      </div>
    </div>
  );
};
