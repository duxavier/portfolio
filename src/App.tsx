import { useMemo, useState } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { OperationalDashboard } from './features/dashboard/OperationalDashboard';
import { OrdersPage } from './features/orders/OrdersPage';
import { ErrorsPage } from './features/errors/ErrorsPage';
import { CatalogPage } from './features/catalog/CatalogPage';
import { PricingPage } from './features/pricing/PricingPage';
import { IntegrationsPage } from './features/integrations/IntegrationsPage';
import { AutomationsPage } from './features/automations/AutomationsPage';
import { SettingsPage } from './features/settings/SettingsPage';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'orders', label: 'Pedidos', icon: '📦' },
  { id: 'errors', label: 'Erros & Logs', icon: '🚨' },
  { id: 'catalog', label: 'Catálogo', icon: '📚' },
  { id: 'pricing', label: 'Preços & Estoque', icon: '💲' },
  { id: 'integrations', label: 'Integrações', icon: '🔌' },
  { id: 'automations', label: 'Automações', icon: '⚙️' },
  { id: 'settings', label: 'Configurações', icon: '🛠️' },
] as const;

export type PageId = (typeof navItems)[number]['id'];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('dashboard');

  const headerActions = useMemo(
    () => (
      <div className="flex items-center gap-2 text-xs text-slate-200">
        <span className="rounded-full bg-success/10 px-2 py-1 text-success">SLA hoje: 91%</span>
        <span className="rounded-full bg-warning/10 px-2 py-1 text-warning">4 integrações lentas</span>
      </div>
    ),
    [],
  );

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <OperationalDashboard onNavigate={(target) => setActivePage(target as PageId)} />;
      case 'orders':
        return <OrdersPage />;
      case 'errors':
        return <ErrorsPage />;
      case 'catalog':
        return <CatalogPage />;
      case 'pricing':
        return <PricingPage />;
      case 'integrations':
        return <IntegrationsPage />;
      case 'automations':
        return <AutomationsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return null;
    }
  };

  return (
    <MainLayout
      headerActions={headerActions}
      sidebarItems={navItems}
      active={activePage}
      onNavigate={(id) => setActivePage(id as PageId)}
    >
      {renderPage()}
    </MainLayout>
  );
}
