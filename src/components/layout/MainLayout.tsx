import { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface MainLayoutProps {
  headerActions?: ReactNode;
  sidebarItems: ReadonlyArray<{ id: string; label: string; icon?: ReactNode }>;
  active: string;
  onNavigate: (id: string) => void;
  children: ReactNode;
  onSearch?: (value: string) => void;
}

export function MainLayout({
  children,
  sidebarItems,
  active,
  onNavigate,
  headerActions,
  onSearch,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen bg-surface text-slate-100">
      <Sidebar items={sidebarItems} active={active} onSelect={onNavigate} />
      <div className="flex flex-1 flex-col">
        <Header tenant="Aurum Commerce" rightSlot={headerActions} onSearch={onSearch} />
        <main className="flex-1 overflow-y-auto bg-surface p-6 pb-16">{children}</main>
      </div>
    </div>
  );
}
