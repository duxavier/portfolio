import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { ReactNode } from 'react';

interface HeaderProps {
  tenant: string;
  rightSlot?: ReactNode;
  onSearch?: (value: string) => void;
}

export function Header({ tenant, rightSlot, onSearch }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-border bg-panel px-6 py-4">
      <div className="flex items-center gap-4">
        <div className="text-lg font-semibold text-white">{tenant}</div>
        <div className="relative">
          <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-2.5 h-5 w-5 text-muted" />
          <input
            type="search"
            placeholder="Buscar pedido, SKU, EAN, cliente..."
            className="w-80 rounded-lg border border-border bg-surface py-2 pl-10 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary focus:outline-none"
            onChange={(e) => onSearch?.(e.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-3 text-sm text-slate-200">
        {rightSlot}
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface font-semibold">
          AO
        </div>
      </div>
    </header>
  );
}
