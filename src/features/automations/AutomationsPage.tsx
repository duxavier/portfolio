import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { automationRules } from '../../data/mockData';

export function AutomationsPage() {
  const [draft, setDraft] = useState({ if: '', then: '' });

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <div className="flex-1 rounded-xl border border-border bg-panel p-4">
          <div className="text-sm font-semibold text-white">Nova regra</div>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <div>
              <label className="text-xs uppercase text-muted">Se</label>
              <textarea
                value={draft.if}
                onChange={(e) => setDraft((prev) => ({ ...prev, if: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-border bg-surface p-2 text-white"
                rows={3}
                placeholder="Ex: marketplace = X e categoria = Y"
              />
            </div>
            <div>
              <label className="text-xs uppercase text-muted">Então</label>
              <textarea
                value={draft.then}
                onChange={(e) => setDraft((prev) => ({ ...prev, then: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-border bg-surface p-2 text-white"
                rows={3}
                placeholder="Ex: aplicar markup de 12%"
              />
            </div>
          </div>
          <div className="mt-3 flex justify-end gap-2 text-sm">
            <button className="rounded-lg border border-border px-3 py-2 text-slate-200">Cancelar</button>
            <button className="rounded-lg bg-primary px-3 py-2 font-semibold text-white">Salvar regra</button>
          </div>
        </div>
        <div className="w-80 rounded-xl border border-border bg-panel p-4 text-sm">
          <div className="text-xs uppercase text-muted">Sugestões rápidas</div>
          <ul className="mt-2 space-y-2 text-slate-200">
            <li>Se estoque &lt; 3 → Pausar ofertas em A e B</li>
            <li>Se marketplace = Magalu → Ajustar frete para SP</li>
            <li>Se preço ERP alterado → Atualizar marketplaces selecionados</li>
          </ul>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        {automationRules.map((rule) => (
          <div key={rule.name} className="rounded-xl border border-border bg-panel p-4 text-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase text-muted">{rule.type}</div>
                <div className="text-lg font-semibold text-white">{rule.name}</div>
              </div>
              <Badge tone={rule.status === 'ativo' ? 'success' : 'muted'}>{rule.status}</Badge>
            </div>
            <div className="mt-2 text-slate-200">{rule.condition}</div>
            <div className="text-muted">{rule.action}</div>
            <div className="mt-2 flex items-center justify-between text-xs text-muted">
              <span>Prioridade {rule.priority}</span>
              <button className="rounded-lg border border-border px-2 py-1 text-xs text-slate-200">Editar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
