import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { integrationHealth } from '../../data/mockData';

const quickFilters = ['Hoje', 'Última hora', 'Só erros', 'BF Mode'];

const cards = [
  { title: 'Pedidos (24h)', value: '1.284', description: '+12% vs. dia anterior' },
  { title: 'Pedidos com erro', value: '32', status: 'danger' as const, description: '10 urgentes' },
  { title: 'Processando', value: '187', status: 'warning' as const },
  { title: 'Faturados/expedidos', value: '911', status: 'success' as const, description: '91% SLA cumprido' },
];

const criticalErrors = [
  { type: 'Pedido', count: 14 },
  { type: 'Produto', count: 6 },
  { type: 'Estoque', count: 8 },
  { type: 'Preço', count: 4 },
];

export function OperationalDashboard({ onNavigate }: { onNavigate: (target: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {quickFilters.map((filter) => (
          <button
            key={filter}
            className="rounded-full border border-border bg-panel px-3 py-1 text-sm text-slate-200 transition hover:border-primary"
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Card
            key={card.title}
            title={card.title}
            value={card.value}
            status={card.status}
            description={card.description}
            onClick={() => onNavigate('orders')}
          />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card
          title="Erros críticos"
          value={<div className="flex gap-3 text-base">{criticalErrors.map((error) => `${error.type}: ${error.count}`).join(' • ')}</div>}
          status="danger"
          onClick={() => onNavigate('errors')}
        >
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
            {criticalErrors.map((error) => (
              <div key={error.type} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2">
                <span>{error.type}</span>
                <Badge tone="danger">{error.count}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Saúde das integrações" description="Últimos sinais" onClick={() => onNavigate('integrations')}>
          <div className="space-y-2">
            {integrationHealth.map((item) => (
              <div key={item.channel} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-sm">
                <div>
                  <div className="font-medium text-white">{item.channel}</div>
                  <div className="text-xs text-muted">Última sync: {item.lastSync}</div>
                </div>
                <Badge
                  tone={item.status === 'OK' ? 'success' : item.status === 'Lento' ? 'warning' : 'danger'}
                >
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Ações rápidas" description="Automatize o repetitivo">
          <div className="space-y-2 text-sm">
            <button className="flex w-full items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 transition hover:border-primary">
              Reprocessar pedidos com erro
              <span className="text-primary">Ctrl + R</span>
            </button>
            <button className="flex w-full items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 transition hover:border-primary">
              Notificar integrações lentas
              <span className="text-primary">Ctrl + N</span>
            </button>
            <button className="flex w-full items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 transition hover:border-primary">
              Ajustar preços BF Mode
              <span className="text-primary">Ctrl + B</span>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
