import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { SidePanel } from '../../components/layout/SidePanel';
import { integrations } from '../../data/mockData';

export function IntegrationsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = integrations.find((integration) => integration.id === selectedId);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 text-sm">
        {['Tipo', 'Status', 'Canal'].map((filter) => (
          <button key={filter} className="rounded-full border border-border bg-panel px-3 py-1 text-slate-200 hover:border-primary">
            {filter}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-danger" />
          Problema crítico? Banners globais serão exibidos aqui.
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {integrations.map((integration) => (
          <Card
            key={integration.id}
            title={`${integration.type} · ${integration.name}`}
            description={`Último evento: ${integration.lastEvent}`}
            status={integration.status === 'Conectado' ? 'success' : integration.status === 'Erro' ? 'danger' : 'warning'}
            onClick={() => setSelectedId(integration.id)}
          >
            <div className="flex items-center justify-between text-sm">
              <Badge tone={integration.status === 'Conectado' ? 'success' : integration.status === 'Erro' ? 'danger' : 'warning'}>
                {integration.status}
              </Badge>
              <button className="rounded-lg border border-border px-2 py-1 text-xs text-slate-200">Testar conexão</button>
            </div>
          </Card>
        ))}
      </div>

      {selected && (
        <SidePanel title={selected.name} onClose={() => setSelectedId(null)}>
          <div className="space-y-3 text-sm">
            <div className="rounded-lg bg-surface p-3">
              <div className="text-xs uppercase text-muted">Status</div>
              <div className="flex items-center gap-2 text-lg font-semibold text-white">
                <Badge tone={selected.status === 'Conectado' ? 'success' : selected.status === 'Erro' ? 'danger' : 'warning'}>
                  {selected.status}
                </Badge>
                <span className="text-sm text-muted">{selected.lastEvent}</span>
              </div>
            </div>
            <div className="rounded-lg bg-surface p-3">
              <div className="text-xs uppercase text-muted">Logs recentes</div>
              <ul className="mt-2 space-y-1 text-slate-200">
                {selected.logs.map((log) => (
                  <li key={log} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary" /> {log}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <button className="rounded-lg bg-primary px-3 py-2 font-semibold text-white">Reautenticar</button>
              <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Pausar integrações</button>
              <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Abrir documentação</button>
              <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Alertar time de TI</button>
            </div>
          </div>
        </SidePanel>
      )}
    </div>
  );
}
