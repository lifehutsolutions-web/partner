import React from 'react';
import { TrendingUp, TrendingDown, Info } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  subtext?: string;
  icon: React.ReactNode;
  badge?: string;
  infoTooltip?: string;
  highlight?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  subtext,
  icon,
  badge,
  infoTooltip,
  highlight = false,
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-md border p-4 transition-all duration-200 hover:shadow-2xs ${
        highlight
          ? 'bg-blue-600 text-white border-blue-700 shadow-2xs'
          : 'bg-white text-gray-900 border-gray-200 shadow-2xs'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span className={`text-xs font-medium tracking-tight ${highlight ? 'text-blue-100' : 'text-gray-500'}`}>
              {title}
            </span>
            {infoTooltip && (
              <span title={infoTooltip} className="cursor-help">
                <Info className={`h-3.5 w-3.5 ${highlight ? 'text-blue-200' : 'text-gray-400'}`} />
              </span>
            )}
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-2xl font-bold tracking-tight ${highlight ? 'text-white' : 'text-gray-900'}`}>
              {value}
            </span>
            {badge && (
              <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${highlight ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-700 border border-blue-200'}`}>
                {badge}
              </span>
            )}
          </div>
        </div>

        <div
          title={`${title}: ${value}`}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition-colors ${
            highlight ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700'
          }`}
        >
          {icon}
        </div>
      </div>

      {(change || subtext) && (
        <div className="mt-3 flex items-center justify-between border-t border-gray-100/20 pt-2 text-xs">
          {change && (
            <span
              className={`inline-flex items-center font-semibold text-xs ${
                highlight
                  ? 'text-white'
                  : isPositive ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {isPositive ? (
                <TrendingUp className="mr-1 h-3.5 w-3.5" />
              ) : (
                <TrendingDown className="mr-1 h-3.5 w-3.5" />
              )}
              {change}
            </span>
          )}
          {subtext && (
            <span className={`truncate text-[11px] ${highlight ? 'text-blue-100' : 'text-gray-500'}`}>
              {subtext}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
