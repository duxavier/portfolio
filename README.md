# HUB Marketplace Front-end (React + TypeScript + Tailwind)

Interface inicial para um HUB de marketplace B2B focado em operação de sellers multicanal (Mercado Livre, Amazon, Magalu, Shopee, etc.) e integrações com ERPs. O foco é eficiência operacional: menos cliques, painéis laterais para contexto e ações em massa.

## Stack
- React + TypeScript + Vite
- Tailwind CSS para estilização
- Heroicons para ícones

## Estrutura de pastas
```
src/
  components/
    layout/ (Header, Sidebar, MainLayout, SidePanel)
    ui/ (Card, Badge, DataTable)
  data/ (mocks de pedidos, integrações, catálogo, preços, regras)
  features/
    dashboard/ (OperationalDashboard)
    orders/ (OrdersPage com painel lateral e atalhos)
    errors/ (ErrorsPage com monitor e painel de detalhes)
    catalog/ (CatalogPage com abas de detalhes/marketplaces)
    pricing/ (PricingPage com grid editável de preço/estoque)
    integrations/ (IntegrationsPage com saúde por canal)
    automations/ (AutomationsPage com regra “se/então”)
    settings/ (SettingsPage com permissões e preferências)
  App.tsx (controle de navegação via sidebar)
```

## Scripts
- `npm run dev` – modo desenvolvimento
- `npm run build` – build de produção (TypeScript + Vite)
- `npm run preview` – pré-visualizar build

## UX implementada
- Navegação lateral persistente + header com busca global
- Dashboard com filtros rápidos, cartões clicáveis, saúde de integrações
- Pedidos com tabela, filtros rápidos, pesquisas salvas, ações em massa e painel lateral com timeline e erros
- Monitor de erros com painel detalhado e ações de reprocessamento
- Catálogo com abas de detalhes/marketplaces e ações em massa
- Preços & Estoque em grid editável com destaque de divergência
- Integrações com status, logs e botão “Testar conexão”
- Automações com editor “se/então” e lista de regras
- Configurações de usuários, timezone/moeda/idioma e notificações

Substitua os mocks de `src/data/mockData.ts` por dados reais conforme as integrações ficarem prontas.
