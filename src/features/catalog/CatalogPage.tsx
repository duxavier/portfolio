import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { DataTable } from '../../components/ui/DataTable';
import { SidePanel } from '../../components/layout/SidePanel';
import { products } from '../../data/mockData';

interface Product {
  name: string;
  sku: string;
  ean: string;
  category: string;
  brand: string;
  curveA: boolean;
  status: string;
  marketplaces: { channel: string; status: string; price: number; promo: number; stock: number; rejection?: string }[];
}

export function CatalogPage() {
  const [selected, setSelected] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<'detalhes' | 'marketplaces'>('detalhes');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 text-sm">
        {['SKU/EAN', 'Categoria', 'Marca', 'Status', 'Curva A'].map((filter) => (
          <button key={filter} className="rounded-full border border-border bg-panel px-3 py-1 text-slate-200 hover:border-primary">
            {filter}
          </button>
        ))}
        <button className="rounded-lg border border-primary bg-primary/10 px-3 py-1 text-sm font-semibold text-white">Publicar em massa</button>
        <button className="rounded-lg border border-border px-3 py-1 text-sm text-slate-200">Pausar ofertas</button>
      </div>

      <DataTable
        data={products}
        getKey={(product) => product.sku}
        onRowClick={(product) => setSelected(product)}
        columns={[
          {
            header: 'Produto',
            render: (product) => (
              <div>
                <div className="font-semibold text-white">{product.name}</div>
                <div className="text-xs text-muted">SKU: {product.sku} · EAN: {product.ean}</div>
              </div>
            ),
            width: '26%',
          },
          { header: 'Categoria', render: (product) => product.category },
          { header: 'Marca', render: (product) => product.brand },
          { header: 'Curva A', render: (product) => (product.curveA ? <Badge tone="success">Sim</Badge> : <Badge tone="muted">Não</Badge>) },
          { header: 'Status', render: (product) => <Badge tone={product.status === 'rejeitado' ? 'danger' : 'info'}>{product.status}</Badge> },
        ]}
      />

      {selected && (
        <SidePanel title={`Produto ${selected.sku}`} onClose={() => setSelected(null)}>
          <div className="flex gap-2 text-sm">
            {['detalhes', 'marketplaces'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as 'detalhes' | 'marketplaces')}
                className={`rounded-lg px-3 py-2 ${activeTab === tab ? 'bg-primary text-white' : 'bg-surface text-slate-200'}`}
              >
                {tab === 'detalhes' ? 'Detalhes do produto' : 'Marketplaces'}
              </button>
            ))}
          </div>

          {activeTab === 'detalhes' ? (
            <div className="mt-3 space-y-2 text-sm">
              <div className="rounded-lg bg-surface p-3">
                <div className="text-xs uppercase text-muted">Nome</div>
                <div className="text-lg font-semibold text-white">{selected.name}</div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg bg-surface p-3">
                  <div className="text-xs uppercase text-muted">SKU interno</div>
                  <div className="font-semibold text-white">{selected.sku}</div>
                </div>
                <div className="rounded-lg bg-surface p-3">
                  <div className="text-xs uppercase text-muted">EAN</div>
                  <div className="font-semibold text-white">{selected.ean}</div>
                </div>
                <div className="rounded-lg bg-surface p-3">
                  <div className="text-xs uppercase text-muted">Categoria</div>
                  <div className="font-semibold text-white">{selected.category}</div>
                </div>
                <div className="rounded-lg bg-surface p-3">
                  <div className="text-xs uppercase text-muted">Marca</div>
                  <div className="font-semibold text-white">{selected.brand}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-3 space-y-2">
              {selected.marketplaces.map((offer) => (
                <div key={offer.channel} className="rounded-lg border border-border bg-surface p-3 text-sm">
                  <div className="flex items-center justify-between">
                    <div className="text-white">{offer.channel}</div>
                    <Badge
                      tone={
                        offer.status === 'Ativo'
                          ? 'success'
                          : offer.status === 'Rejeitado'
                            ? 'danger'
                            : offer.status === 'Pausado'
                              ? 'warning'
                              : 'muted'
                      }
                    >
                      {offer.status}
                    </Badge>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-muted">
                    <div>Preço: R$ {offer.price.toFixed(2)}</div>
                    <div>Promo: {offer.promo ? `R$ ${offer.promo.toFixed(2)}` : '—'}</div>
                    <div>Estoque: {offer.stock}</div>
                  </div>
                  {offer.rejection && <div className="mt-2 rounded bg-danger/10 px-2 py-1 text-xs text-danger">{offer.rejection}</div>}
                </div>
              ))}
            </div>
          )}
        </SidePanel>
      )}
    </div>
  );
}
