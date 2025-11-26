export const mockOrders = [
  {
    id: 'HUB-9214',
    marketplaceId: 'MLB-554488',
    marketplace: 'Mercado Livre',
    hubStatus: 'Erro',
    erpStatus: 'Aguardando',
    marketplaceStatus: 'Pagto aprovado',
    customer: 'Ana Oliveira',
    total: 389.9,
    zipcode: '04045-003',
    error: 'NF rejeitada - CFOP inválido',
    items: [
      { name: 'Fone Bluetooth X100', qty: 1, price: 289.9 },
      { name: 'Cabo USB-C 1m', qty: 1, price: 100 },
    ],
    timeline: [
      { label: 'Importado do marketplace', at: '09:05' },
      { label: 'Enviado ao ERP', at: '09:06' },
      { label: 'NF rejeitada', at: '09:08' },
    ],
    lastUpdate: '09:10',
  },
  {
    id: 'HUB-9208',
    marketplaceId: 'SF-31992',
    marketplace: 'Shopee',
    hubStatus: 'Processando',
    erpStatus: 'Em picking',
    marketplaceStatus: 'Pago',
    customer: 'Carlos Santos',
    total: 189.9,
    zipcode: '01218-100',
    items: [{ name: 'Mouse sem fio', qty: 1, price: 189.9 }],
    timeline: [
      { label: 'Importado do marketplace', at: '08:40' },
      { label: 'Enviado ao ERP', at: '08:41' },
      { label: 'Separação em andamento', at: '08:55' },
    ],
    lastUpdate: '09:00',
  },
  {
    id: 'HUB-9199',
    marketplaceId: 'AMZ-91120',
    marketplace: 'Amazon',
    hubStatus: 'Faturado',
    erpStatus: 'NF emitida',
    marketplaceStatus: 'Despachado',
    customer: 'Juliana Costa',
    total: 1299.9,
    zipcode: '04544-000',
    items: [{ name: 'Notebook Slim i5 8GB', qty: 1, price: 1299.9 }],
    timeline: [
      { label: 'Importado do marketplace', at: '07:10' },
      { label: 'Enviado ao ERP', at: '07:11' },
      { label: 'NF emitida', at: '07:20' },
      { label: 'Rastreamento enviado', at: '07:25' },
    ],
    lastUpdate: '07:30',
  },
];

export const integrationHealth = [
  { channel: 'Mercado Livre', status: 'OK', latency: 'normal', lastSync: '09:10' },
  { channel: 'Amazon', status: 'Lento', latency: '70s', lastSync: '08:59' },
  { channel: 'Magalu', status: 'Erro', latency: 'timeout', lastSync: '08:50' },
  { channel: 'Shopee', status: 'OK', latency: 'normal', lastSync: '09:12' },
];

export const errorList = [
  {
    id: 'ERR-91',
    type: 'Pedido',
    origin: 'ERP',
    message: 'CFOP inválido para UF destino',
    occurrences: 12,
    status: 'novo',
    context: 'HUB-9214',
    detail: 'ERP rejeitou NF 248912 por CFOP 5102 incorreto. Reenvie com CFOP 6108.',
  },
  {
    id: 'ERR-92',
    type: 'Estoque',
    origin: 'Marketplace',
    message: 'Divergência de saldo Amazon vs ERP',
    occurrences: 5,
    status: 'em análise',
    context: 'SKU-3321',
    detail: 'Amazon reporta 0 unidades, ERP possui 6. Última sincronização falhou por throttling.',
  },
  {
    id: 'ERR-93',
    type: 'Integração',
    origin: 'HUB',
    message: 'Callback do Magalu expirado',
    occurrences: 2,
    status: 'novo',
    context: 'Webhook Magalu',
    detail: 'Token expirado. Gere novo token na configuração da integração e teste a conexão.',
  },
];

export const products = [
  {
    name: 'Notebook Slim i5',
    sku: 'NB-001',
    ean: '7891231231231',
    category: 'Informática',
    brand: 'Aurum',
    curveA: true,
    status: 'ativo',
    marketplaces: [
      { channel: 'Mercado Livre', status: 'Ativo', price: 3299.9, promo: 2999.9, stock: 8 },
      { channel: 'Amazon', status: 'Ativo', price: 3399.9, promo: 3099.9, stock: 7 },
      { channel: 'Magalu', status: 'Rejeitado', price: 3499.9, promo: 0, stock: 0, rejection: 'Título com caracteres especiais' },
    ],
  },
  {
    name: 'Mouse sem fio Pro',
    sku: 'MS-220',
    ean: '7891112223334',
    category: 'Acessórios',
    brand: 'Aurum',
    curveA: true,
    status: 'ativo',
    marketplaces: [
      { channel: 'Mercado Livre', status: 'Ativo', price: 189.9, promo: 159.9, stock: 34 },
      { channel: 'Shopee', status: 'Pausado', price: 179.9, promo: 149.9, stock: 12 },
      { channel: 'Amazon', status: 'Ativo', price: 189.9, promo: 0, stock: 30 },
    ],
  },
  {
    name: 'Suporte de Notebook',
    sku: 'SP-010',
    ean: '7895556667778',
    category: 'Acessórios',
    brand: 'Flexi',
    curveA: false,
    status: 'incompleto',
    marketplaces: [
      { channel: 'Mercado Livre', status: 'Inativo', price: 129.9, promo: 0, stock: 0, rejection: 'Aguardando imagens' },
      { channel: 'Magalu', status: 'Ativo', price: 139.9, promo: 0, stock: 3 },
    ],
  },
];

export const pricingGrid = [
  {
    sku: 'NB-001',
    name: 'Notebook Slim i5',
    curveA: true,
    values: {
      ERP: { price: 3199.9, promo: 0, stock: 9 },
      'Mercado Livre': { price: 3299.9, promo: 2999.9, stock: 8 },
      Amazon: { price: 3399.9, promo: 3099.9, stock: 7 },
      Magalu: { price: 3499.9, promo: 0, stock: 0 },
    },
  },
  {
    sku: 'MS-220',
    name: 'Mouse sem fio Pro',
    curveA: true,
    values: {
      ERP: { price: 179.9, promo: 0, stock: 40 },
      'Mercado Livre': { price: 189.9, promo: 159.9, stock: 34 },
      Amazon: { price: 189.9, promo: 0, stock: 30 },
      Shopee: { price: 179.9, promo: 149.9, stock: 12 },
    },
  },
  {
    sku: 'SP-010',
    name: 'Suporte de Notebook',
    curveA: false,
    values: {
      ERP: { price: 109.9, promo: 0, stock: 2 },
      Magalu: { price: 139.9, promo: 0, stock: 3 },
      Shopee: { price: 119.9, promo: 0, stock: 0 },
    },
  },
];

export const integrations = [
  {
    id: 'int-1',
    name: 'Bling ERP',
    type: 'ERP',
    status: 'Conectado',
    lastEvent: 'NF 44991 recebida há 2m',
    logs: ['Token validado', 'Webhook recebido', 'NF importada com sucesso'],
  },
  {
    id: 'int-2',
    name: 'Mercado Livre',
    type: 'Marketplace',
    status: 'Erro',
    lastEvent: 'Callback 401 há 5m',
    logs: ['Token expirado', 'Requisição 401', 'Refresh token pendente'],
  },
  {
    id: 'int-3',
    name: 'Amazon',
    type: 'Marketplace',
    status: 'Conectado',
    lastEvent: 'Pedido importado há 1m',
    logs: ['Pedido AMZ-91120 importado', 'Atualização de preço concluída'],
  },
];

export const automationRules = [
  {
    name: 'Markup padrão Amazon',
    type: 'preço',
    status: 'ativo',
    priority: 1,
    condition: 'Se marketplace = Amazon e categoria = Informática',
    action: 'Aplicar markup de 12% e arredondar para .90',
  },
  {
    name: 'Estoque de segurança Curva A',
    type: 'estoque',
    status: 'ativo',
    priority: 2,
    condition: 'Se estoque < 3 e curva A',
    action: 'Pausar ofertas em Magalu e Amazon',
  },
  {
    name: 'Roteamento PED B2B',
    type: 'roteamento',
    status: 'inativo',
    priority: 3,
    condition: 'Se UF destino = RS e valor > 800',
    action: 'Enviar para CD Sul',
  },
];
