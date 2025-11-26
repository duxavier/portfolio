import { useMemo, useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { pricingGrid } from '../../data/mockData';

type PricingRow = {
  sku: string;
  name: string;
  curveA: boolean;
  values: Record<string, { price: number; promo: number; stock: number } | undefined>;
};

export function PricingPage() {
  const [grid, setGrid] = useState<PricingRow[]>(() => pricingGrid as PricingRow[]);
  const channels = useMemo(() => Array.from(new Set(grid.flatMap((row) => Object.keys(row.values)))), [grid]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        {['Curva A', 'Estoque < 3', 'Sem estoque em canal'].map((filter) => (
          <button key={filter} className="rounded-full border border-border bg-panel px-3 py-1 text-slate-200 hover:border-primary">
            {filter}
          </button>
        ))}
        <button className="rounded-lg border border-primary bg-primary/10 px-3 py-1 text-sm font-semibold text-white">Aplicar valor para canais</button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-panel">
        <table className="min-w-full text-sm text-slate-200">
          <thead className="bg-surface/70 text-xs uppercase text-muted">
            <tr>
              <th className="px-3 py-2 text-left">SKU</th>
              <th className="px-3 py-2 text-left">Produto</th>
              {channels.map((channel) => (
                <th key={channel} className="px-3 py-2 text-left">
                  {channel}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.map((row) => (
              <tr key={row.sku} className="border-t border-border/70">
                <td className="px-3 py-3 font-semibold text-white">{row.sku}</td>
                <td className="px-3 py-3">
                  <div className="font-semibold text-white">{row.name}</div>
                  <div className="text-xs text-muted">{row.curveA ? 'Curva A' : 'Long tail'}</div>
                </td>
                {channels.map((channel) => {
                  const cell = row.values[channel as keyof typeof row.values];
                  if (!cell) {
                    return (
                      <td key={channel} className="px-3 py-3 text-xs text-muted">
                        —
                      </td>
                    );
                  }
                  const divergent =
                    (channel !== 'ERP' && cell.price !== row.values.ERP?.price) || (channel !== 'ERP' && cell.stock !== row.values.ERP?.stock);
                  return (
                    <td key={channel} className={`px-3 py-3 ${divergent ? 'bg-warning/10' : ''}`}>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs text-muted">Preço</label>
                        <input
                          defaultValue={cell.price}
                          className="rounded border border-border bg-surface px-2 py-1 text-sm text-white"
                          onBlur={(e) => {
                            const value = Number(e.target.value);
                            setGrid((prev) =>
                              prev.map((item) =>
                                item.sku === row.sku
                                  ? { ...item, values: { ...item.values, [channel]: { ...cell, price: value } } }
                                  : item,
                              ),
                            );
                          }}
                        />
                        <label className="text-xs text-muted">Promo</label>
                        <input
                          defaultValue={cell.promo}
                          className="rounded border border-border bg-surface px-2 py-1 text-sm text-white"
                          onBlur={(e) => {
                            const value = Number(e.target.value);
                            setGrid((prev) =>
                              prev.map((item) =>
                                item.sku === row.sku
                                  ? { ...item, values: { ...item.values, [channel]: { ...cell, promo: value } } }
                                  : item,
                              ),
                            );
                          }}
                        />
                        <label className="text-xs text-muted">Estoque</label>
                        <input
                          defaultValue={cell.stock}
                          className="rounded border border-border bg-surface px-2 py-1 text-sm text-white"
                          onBlur={(e) => {
                            const value = Number(e.target.value);
                            setGrid((prev) =>
                              prev.map((item) =>
                                item.sku === row.sku
                                  ? { ...item, values: { ...item.values, [channel]: { ...cell, stock: value } } }
                                  : item,
                              ),
                            );
                          }}
                        />
                        {divergent && <Badge tone="warning">Divergente do ERP</Badge>}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
