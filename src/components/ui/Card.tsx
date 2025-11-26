import { ReactNode } from 'react';

interface CardProps {
  title: string;
  value?: ReactNode;
  description?: ReactNode;
  onClick?: () => void;
  status?: 'success' | 'warning' | 'danger' | 'muted';
  children?: ReactNode;
}

export function Card({ title, value, description, onClick, status, children }: CardProps) {
  const statusColor =
    status === 'success'
      ? 'border-success/40'
      : status === 'warning'
        ? 'border-warning/50'
        : status === 'danger'
          ? 'border-danger/50'
          : 'border-border';

  return (
    <div
      className={`flex cursor-pointer flex-col rounded-xl border ${statusColor} bg-panel p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>{title}</span>
        {description && <span className="text-xs text-muted">{description}</span>}
      </div>
      <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
      {children && <div className="mt-3 text-sm text-slate-300">{children}</div>}
    </div>
  );
}
