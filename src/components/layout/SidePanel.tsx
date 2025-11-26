import { XMarkIcon } from '@heroicons/react/24/outline';
import { ReactNode } from 'react';

interface SidePanelProps {
  title: string;
  children: ReactNode;
  onClose: () => void;
  width?: string;
}

export function SidePanel({ title, children, onClose, width = '28rem' }: SidePanelProps) {
  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/50" role="dialog" aria-modal>
      <div className="flex h-full flex-col border-l border-border bg-panel shadow-2xl" style={{ width }}>
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-300 hover:bg-surface" aria-label="Fechar painel">
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-3 scrollbar-thin">{children}</div>
      </div>
    </div>
  );
}
