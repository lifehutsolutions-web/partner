import React from 'react';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'sm' }) => {
  let colorClasses = 'bg-slate-100 text-slate-700 border-slate-200';

  const normalized = status.toLowerCase();

  if (['approved', 'paid', 'converted', 'completed', 'active', 'verified'].includes(normalized)) {
    colorClasses = 'bg-emerald-50 text-emerald-700 border-emerald-200/60 ring-emerald-500/10';
  } else if (['pending', 'processing', 'contacted', 'new', 'pending verification'].includes(normalized)) {
    colorClasses = 'bg-amber-50 text-amber-700 border-amber-200/60 ring-amber-500/10';
  } else if (['refunded', 'cancelled', 'lost', 'rejected', 'failed', 'unverified'].includes(normalized)) {
    colorClasses = 'bg-rose-50 text-rose-700 border-rose-200/60 ring-rose-500/10';
  } else if (['growth', 'pro', 'elite', 'high converting', 'best seller'].includes(normalized)) {
    colorClasses = 'bg-blue-50 text-blue-700 border-blue-200/60 ring-blue-500/10';
  }

  const sizeClasses =
    size === 'sm'
      ? 'px-2 py-0.5 text-xs font-medium'
      : size === 'md'
      ? 'px-2.5 py-1 text-xs font-semibold'
      : 'px-3 py-1 text-sm font-semibold';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border transition-colors ${colorClasses} ${sizeClasses}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          ['approved', 'paid', 'converted', 'completed', 'active', 'verified'].includes(normalized)
            ? 'bg-emerald-500'
            : ['pending', 'processing', 'contacted', 'new', 'pending verification'].includes(normalized)
            ? 'bg-amber-500'
            : ['refunded', 'cancelled', 'lost', 'rejected', 'failed'].includes(normalized)
            ? 'bg-rose-500'
            : 'bg-blue-500'
        }`}
      />
      {status}
    </span>
  );
};
