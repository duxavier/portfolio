import { ReactNode } from 'react';

interface NavItem {
  id: string;
  label: string;
  icon?: ReactNode;
}

interface SidebarProps {
  items: ReadonlyArray<NavItem>;
  active: string;
  onSelect: (id: string) => void;
}

export function Sidebar({ items, active, onSelect }: SidebarProps) {
  return (
    <aside className="flex h-full w-60 flex-col border-r border-border bg-panel text-sm text-slate-200">
      <div className="px-4 pb-3 pt-5 text-xs uppercase tracking-widest text-muted">Navegação</div>
      <nav className="flex-1 space-y-1 px-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition hover:bg-surface ${
              active === item.id ? 'bg-surface text-white' : 'text-slate-300'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="border-t border-border px-4 py-4 text-xs text-muted">
        Atalhos para ações em massa e filtros salvos podem ser acessados pelo ícone de estrela nas listas.
      </div>
    </aside>
  );
}
