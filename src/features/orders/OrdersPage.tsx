import { useEffect, useMemo, useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { DataTable } from '../../components/ui/DataTable';
import { SidePanel } from '../../components/layout/SidePanel';
import { mockOrders } from '../../data/mockData';

interface Order {
  id: string;
  marketplaceId: string;
  marketplace: string;
  hubStatus: string;
  erpStatus: string;
  marketplaceStatus: string;
  customer: string;
  total: number;
  zipcode: string;
  error?: string;
  items: { name: string; qty: number; price: number }[];
  timeline: { label: string; at: string }[];
  lastUpdate: string;
}

const savedSearches = ['Pedidos com erro hoje', 'Pagos aguardando ERP', 'BF Mode - Prioridade'] as const;

export function OrdersPage() {
  const [selected, setSelected] = useState<Order | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [activeSavedSearch, setActiveSavedSearch] = useState<(typeof savedSearches)[number] | null>(null);
  const [activeRowIndex, setActiveRowIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!autoRefresh) return;
    const id = setInterval(() => setLastRefresh(new Date()), 15000);
    return () => clearInterval(id);
  }, [autoRefresh]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
        return;
      }
      if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        setActiveRowIndex((prev) => {
          const nextIndex = event.key === 'ArrowDown' ? (prev === null ? 0 : Math.min((prev ?? 0) + 1, mockOrders.length - 1)) : Math.max((prev ?? 0) - 1, 0);
          setSelected(mockOrders[nextIndex]);
          return nextIndex;
        });
      }
      if (event.key === 'Enter' && activeRowIndex !== null) {
        setSelected(mockOrders[activeRowIndex]);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeRowIndex]);

  const columns = useMemo(
    () => [
      {
        header: 'ID interno',
        render: (order: Order) => (
          <div className="flex items-center gap-2 font-semibold text-white">
            <input type="checkbox" className="h-4 w-4 rounded border-border bg-surface" />
            <span>{order.id}</span>
          </div>
        ),
      },
      { header: 'ID marketplace', render: (order: Order) => order.marketplaceId },
      {
        header: 'Marketplace',
        render: (order: Order) => (
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            {order.marketplace}
          </div>
        ),
      },
      { header: 'Status HUB', render: (order: Order) => <Badge tone={order.hubStatus === 'Erro' ? 'danger' : 'info'}>{order.hubStatus}</Badge> },
      { header: 'Status ERP', render: (order: Order) => <span className="text-slate-200">{order.erpStatus}</span> },
      { header: 'Status marketplace', render: (order: Order) => <span className="text-slate-200">{order.marketplaceStatus}</span> },
      {
        header: 'Erro',
        render: (order: Order) => (order.error ? <Badge tone="danger">{order.error}</Badge> : <span className="text-muted">—</span>),
      },
      { header: 'Atualizado', render: (order: Order) => order.lastUpdate },
    ],
    [],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {['Status HUB', 'Status ERP', 'Marketplace', 'Data', 'Erro', 'Valor', 'CEP'].map((filter) => (
          <button key={filter} className="rounded-full border border-border bg-panel px-3 py-1 text-slate-200 hover:border-primary">
            {filter}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <label className="flex items-center gap-2 text-xs text-muted">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="h-4 w-4 rounded border-border bg-surface"
            />
            Auto-refresh 15s
          </label>
          <span className="text-xs text-muted">Última atualização: {lastRefresh.toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        {savedSearches.map((saved) => (
          <button
            key={saved}
            onClick={() => setActiveSavedSearch(saved)}
            className={`rounded-full border px-3 py-1 ${activeSavedSearch === saved ? 'border-primary bg-primary/20 text-white' : 'border-border bg-panel text-slate-200'}`}
          >
            ⭐ {saved}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 text-sm">
        <button className="rounded-lg bg-primary/90 px-3 py-2 font-semibold text-white shadow hover:bg-primary">Reprocessar</button>
        <button className="rounded-lg border border-border px-3 py-2 text-slate-200 hover:border-primary">Reenviar ERP</button>
        <button className="rounded-lg border border-border px-3 py-2 text-slate-200 hover:border-primary">Atualizar marketplace</button>
      </div>

      <DataTable data={mockOrders} columns={columns} getKey={(order) => order.id} onRowClick={(order) => setSelected(order)} />

      {selected && (
        <SidePanel title={`Pedido ${selected.id}`} onClose={() => setSelected(null)}>
          <div className="space-y-4 text-sm">
            <div className="flex items-start justify-between rounded-lg bg-surface p-3">
              <div>
                <div className="text-xs uppercase text-muted">Cliente</div>
                <div className="text-lg font-semibold text-white">{selected.customer}</div>
                <div className="text-muted">CEP {selected.zipcode}</div>
              </div>
              <div className="text-right">
                <div className="text-xs uppercase text-muted">Total</div>
                <div className="text-lg font-semibold text-white">R$ {selected.total.toFixed(2)}</div>
                <Badge tone={selected.hubStatus === 'Erro' ? 'danger' : 'success'}>{selected.hubStatus}</Badge>
              </div>
            </div>

            {selected.error && (
              <div className="rounded-lg border border-danger/40 bg-danger/10 p-3 text-danger">
                <div className="font-semibold">Erro de negócio</div>
                <p className="text-sm text-danger/90">{selected.error}</p>
                <details className="mt-2 text-xs text-danger/80">
                  <summary>Ver detalhes técnicos</summary>
                  <p>Stack ERP: INVALID_CFOP - Revise operação interestadual.</p>
                </details>
              </div>
            )}

            <div>
              <div className="mb-2 text-xs uppercase text-muted">Itens</div>
              <div className="space-y-2">
                {selected.items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between rounded border border-border/60 bg-panel px-3 py-2">
                    <div>
                      <div className="font-medium text-white">{item.name}</div>
                      <div className="text-xs text-muted">Qtde {item.qty}</div>
                    </div>
                    <div className="font-semibold text-white">R$ {(item.price * item.qty).toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs uppercase text-muted">Linha do tempo</div>
              <ol className="space-y-2 text-sm">
                {selected.timeline.map((event) => (
                  <li key={event.label} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    <div>
                      <div className="text-white">{event.label}</div>
                      <div className="text-xs text-muted">{event.at}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <button className="rounded-lg bg-primary px-3 py-2 font-semibold text-white">Reprocessar</button>
              <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Reenviar ERP</button>
              <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Atualizar marketplace</button>
              <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Marcar como resolvido</button>
            </div>
          </div>
        </SidePanel>
      )}
    </div>
  );
}
