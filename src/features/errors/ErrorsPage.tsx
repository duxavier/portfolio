import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { SidePanel } from '../../components/layout/SidePanel';
import { errorList } from '../../data/mockData';

export function ErrorsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedError = errorList.find((error) => error.id === selectedId);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 text-sm">
        {['Marketplace', 'Tipo de erro', 'Período', 'Status'].map((filter) => (
          <button key={filter} className="rounded-full border border-border bg-panel px-3 py-1 text-slate-200 hover:border-primary">
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {errorList.map((error) => (
          <button
            key={error.id}
            onClick={() => setSelectedId(error.id)}
            className="flex items-start justify-between rounded-xl border border-border bg-panel px-4 py-3 text-left transition hover:border-primary"
          >
            <div>
              <div className="flex items-center gap-2 text-xs uppercase text-muted">
                <Badge tone="muted">{error.type}</Badge>
                <span>Origem: {error.origin}</span>
              </div>
              <div className="mt-1 text-base font-semibold text-white">{error.message}</div>
              <div className="text-xs text-muted">Contexto: {error.context}</div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge tone={error.status === 'resolvido' ? 'success' : error.status === 'em análise' ? 'warning' : 'danger'}>
                {error.status}
              </Badge>
              <Badge tone="muted">{error.occurrences}x</Badge>
            </div>
          </button>
        ))}
      </div>

      {selectedError && (
        <SidePanel title={`Erro ${selectedError.id}`} onClose={() => setSelectedId(null)}>
          <div className="space-y-3 text-sm">
            <div className="rounded-lg bg-surface p-3">
              <div className="text-xs uppercase text-muted">Mensagem detalhada</div>
              <div className="text-base font-semibold text-white">{selectedError.message}</div>
              <p className="mt-2 text-slate-200">{selectedError.detail}</p>
            </div>
            <div className="rounded-lg bg-surface p-3 text-sm">
              <div className="text-xs uppercase text-muted">Ações</div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button className="rounded-lg bg-primary px-3 py-2 font-semibold text-white">Marcar como resolvido</button>
                <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Reprocessar item</button>
                <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Abrir pedido/produto</button>
                <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Compartilhar com TI</button>
              </div>
            </div>
            <div className="rounded-lg bg-surface p-3 text-sm">
              <div className="text-xs uppercase text-muted">Sugeridos</div>
              <ul className="list-disc space-y-1 pl-4 text-slate-200">
                <li>Verificar CFOP configurado no ERP</li>
                <li>Consultar throttling na API do marketplace</li>
                <li>Checar token expirado e renovar credenciais</li>
              </ul>
            </div>
          </div>
        </SidePanel>
      )}
    </div>
  );
}
