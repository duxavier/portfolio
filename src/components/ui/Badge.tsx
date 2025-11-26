import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'success' | 'warning' | 'danger' | 'muted' | 'info';
}

export function Badge({ children, tone = 'info' }: BadgeProps) {
  const colors: Record<NonNullable<BadgeProps['tone']>, string> = {
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    danger: 'bg-danger/10 text-danger',
    muted: 'bg-slate-700 text-slate-300',
    info: 'bg-slate-800 text-slate-200',
  };

  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${colors[tone]}`}>{children}</span>;
}
