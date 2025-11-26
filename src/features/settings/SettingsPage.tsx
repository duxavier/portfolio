export function SettingsPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section className="rounded-xl border border-border bg-panel p-4 text-sm">
        <div className="text-lg font-semibold text-white">Usuários & Permissões</div>
        <p className="text-muted">Defina papéis e aprovações para ações críticas.</p>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-lg bg-surface px-3 py-2">
            <div>
              <div className="font-semibold text-white">Operador</div>
              <div className="text-xs text-muted">Pode tratar pedidos e erros</div>
            </div>
            <button className="rounded-lg border border-border px-3 py-1 text-xs text-slate-200">Editar</button>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-surface px-3 py-2">
            <div>
              <div className="font-semibold text-white">Gestor</div>
              <div className="text-xs text-muted">Gerencia integrações e banners</div>
            </div>
            <button className="rounded-lg border border-border px-3 py-1 text-xs text-slate-200">Editar</button>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-panel p-4 text-sm">
        <div className="text-lg font-semibold text-white">Configurações gerais</div>
        <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
          <label className="flex flex-col gap-1">
            <span className="text-xs uppercase text-muted">Timezone</span>
            <select className="rounded-lg border border-border bg-surface px-3 py-2 text-white">
              <option>America/Sao_Paulo (GMT-3)</option>
              <option>America/Mexico_City (GMT-6)</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs uppercase text-muted">Moeda</span>
            <select className="rounded-lg border border-border bg-surface px-3 py-2 text-white">
              <option>BRL</option>
              <option>USD</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs uppercase text-muted">Idioma</span>
            <select className="rounded-lg border border-border bg-surface px-3 py-2 text-white">
              <option>Português</option>
              <option>Inglês</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs uppercase text-muted">Auto-refresh</span>
            <select className="rounded-lg border border-border bg-surface px-3 py-2 text-white">
              <option>15s (recomendado)</option>
              <option>30s</option>
              <option>60s</option>
            </select>
          </label>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-panel p-4 text-sm md:col-span-2">
        <div className="text-lg font-semibold text-white">Notificações</div>
        <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
          {['E-mail', 'Slack/Teams', 'Webhooks'].map((channel) => (
            <label key={channel} className="flex items-center gap-2 rounded-lg bg-surface px-3 py-2">
              <input type="checkbox" className="h-4 w-4 rounded border-border bg-surface" />
              <span className="text-slate-200">{channel}</span>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
