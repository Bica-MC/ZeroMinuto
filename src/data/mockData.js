export const CATEGORIES = [
  { id: 'all', name: 'Todos', icon: '⚡' },
  { id: 'Hamburguerias', name: 'Hamburguerias', icon: '🍔' },
  { id: 'Pizzarias', name: 'Pizzarias', icon: '🍕' },
  { id: 'Lanches', name: 'Lanches', icon: '🍟' },
  { id: 'Restaurantes', name: 'Restaurantes', icon: '🍱' },
  { id: 'Bebidas', name: 'Bebidas', icon: '🥤' },
  { id: 'Mercados', name: 'Mercados', icon: '🛒' },
  { id: 'Padarias', name: 'Padarias', icon: '🥖' },
  { id: 'Docerias', name: 'Docerias', icon: '🍰' },
  { id: 'Conveniências', name: 'Conveniências', icon: '🏪' },
  { id: 'Entregas Particulares', name: 'Entregas Particulares', icon: '📦' }
];

export const INITIAL_ESTABLISHMENTS = [
  {
    id: 'est-1',
    name: 'Brutus Burger Guaíba [Demo]',
    category: 'Hamburguerias',
    city: 'Guaíba',
    address: 'Av. Nestor de Moura Jardim, 450 - Centro, Guaíba/RS',
    lat: -30.1135,
    lng: -51.3248,
    rating: 4.9,
    reviewsCount: 318,
    deliveryTime: '25-35 min',
    deliveryFee: 6.00,
    isOpen: true,
    featured: true,
    banner: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=80',
    logo: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80',
    description: 'Hambúrgueres artesanais na brasa com blend Angus e maionese defumada.',
    products: [
      { id: 'p-101', name: 'Zero Smash Duplo', description: 'Dois blends 100g, cheddar inglês, bacon crocante e molho Zero.', price: 32.90, promoPrice: 27.90, category: 'Burgers', available: true, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80' },
      { id: 'p-102', name: 'Brutus Costela BBQ', description: 'Hambúrguer 180g de costela, cebola caramelizada e barbecue.', price: 36.50, category: 'Burgers', available: true, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=500&q=80' },
      { id: 'p-103', name: 'Batata Rústica Páprica', description: 'Porção 350g com alecrim e maionese da casa.', price: 18.00, category: 'Acompanhamentos', available: true, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80' }
    ]
  },
  {
    id: 'est-2',
    name: 'Fornalha Eldorado Pizzaria [Demo]',
    category: 'Pizzarias',
    city: 'Eldorado do Sul',
    address: 'Av. Getúlio Vargas, 1120 - Centro, Eldorado do Sul/RS',
    lat: -30.0842,
    lng: -51.6175,
    rating: 4.8,
    reviewsCount: 245,
    deliveryTime: '35-45 min',
    deliveryFee: 7.50,
    isOpen: true,
    featured: true,
    banner: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80',
    logo: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=200&q=80',
    description: 'Massa de longa fermentação assada em forno a lenha.',
    products: [
      { id: 'p-201', name: 'Pizza Grande Calabresa Especial', description: '8 fatias, mussarela, calabresa artesanal e cebola roxa.', price: 58.00, promoPrice: 49.90, category: 'Pizzas', available: true, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80' },
      { id: 'p-202', name: 'Pizza 4 Queijos Gaúcha', description: 'Provolone, gorgonzola, parmesão e mussarela.', price: 64.00, category: 'Pizzas', available: true, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80' }
    ]
  },
  {
    id: 'est-3',
    name: 'Adega & Conveniência Guaíba [Demo]',
    category: 'Bebidas',
    city: 'Guaíba',
    address: 'Rua São José, 210 - Orla, Guaíba/RS',
    lat: -30.1160,
    lng: -51.3195,
    rating: 4.9,
    reviewsCount: 412,
    deliveryTime: '15-25 min',
    deliveryFee: 5.00,
    isOpen: true,
    featured: false,
    banner: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80',
    logo: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=200&q=80',
    description: 'Bebidas geladas, energéticos, gelo e tabacaria com entrega expressa.',
    products: [
      { id: 'p-301', name: 'Combo Heineken Long Neck (6 un)', description: 'Trincando de gelada.', price: 42.00, category: 'Cervejas', available: true, image: 'https://images.unsplash.com/photo-1618885472179-5e474019f2a9?auto=format&fit=crop&w=500&q=80' },
      { id: 'p-302', name: 'Refrigerante 2L + Gelo 3kg', description: 'Ideal para o churrasco.', price: 19.90, category: 'Sem Álcool', available: true, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=80' }
    ]
  },
  {
    id: 'est-4',
    name: 'Mercadinho Sans Souci [Demo]',
    category: 'Mercados',
    city: 'Eldorado do Sul',
    address: 'Rua Principal, 88 - Sans Souci, Eldorado do Sul/RS',
    lat: -30.0910,
    lng: -51.6080,
    rating: 4.7,
    reviewsCount: 129,
    deliveryTime: '25-40 min',
    deliveryFee: 6.50,
    isOpen: true,
    featured: false,
    banner: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80',
    logo: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=200&q=80',
    description: 'Hortifrúti fresco, padaria e itens essenciais do dia a dia.',
    products: [
      { id: 'p-401', name: 'Kit Churrasco Rápido', description: 'Carvão 3kg, sal grosso e pão de alho.', price: 34.90, category: 'Mercearia', available: true, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80' }
    ]
  },
  {
    id: 'est-5',
    name: 'Doce Sabor Confeitaria [Demo]',
    category: 'Docerias',
    city: 'Guaíba',
    address: 'Rua Sete de Setembro, 390 - Centro, Guaíba/RS',
    lat: -30.1112,
    lng: -51.3282,
    rating: 5.0,
    reviewsCount: 198,
    deliveryTime: '20-30 min',
    deliveryFee: 5.50,
    isOpen: false,
    featured: false,
    banner: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1000&q=80',
    logo: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=200&q=80',
    description: 'Bolos no pote, tortas artesanais e cafés especiais.',
    products: [
      { id: 'p-501', name: 'Torta de Morango com Ninho', description: 'Fatia generosa 250g.', price: 16.50, category: 'Tortas', available: true, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=500&q=80' }
    ]
  }
];

export const INITIAL_ORDERS = [
  {
    id: 'ZM-9482',
    customerName: 'Lucas Andrade',
    customerAddress: 'Rua Cônego Scherer, 180 - Guaíba/RS',
    establishmentId: 'est-1',
    establishmentName: 'Brutus Burger Guaíba [Demo]',
    city: 'Guaíba',
    items: [
      { name: 'Zero Smash Duplo', qty: 2, price: 27.90 },
      { name: 'Batata Rústica Páprica', qty: 1, price: 18.00 }
    ],
    total: 79.80,
    deliveryFee: 6.00,
    paymentMethod: 'Pix',
    status: 'preparing',
    courierName: 'Rafael Motos (Honda CG 160)',
    createdAt: '22:14'
  },
  {
    id: 'ZM-9483',
    customerName: 'Mariana Costa',
    customerAddress: 'Av. Brasil, 540 - Eldorado do Sul/RS',
    establishmentId: 'est-2',
    establishmentName: 'Fornalha Eldorado Pizzaria [Demo]',
    city: 'Eldorado do Sul',
    items: [
      { name: 'Pizza Grande Calabresa Especial', qty: 1, price: 49.90 }
    ],
    total: 57.40,
    deliveryFee: 7.50,
    paymentMethod: 'Cartão de Crédito',
    status: 'ready',
    courierName: null,
    createdAt: '22:25'
  }
];

export const INITIAL_COURIERS = [
  {
    id: 'cour-1',
    name: 'Rafael Mendes',
    city: 'Guaíba',
    vehicle: 'Moto - Honda CG 160',
    plate: 'IXX-9A21',
    rating: 4.95,
    deliveriesCount: 428,
    status: 'approved',
    online: true,
    earningsToday: 118.50,
    earningsWeek: 642.00
  },
  {
    id: 'cour-2',
    name: 'Diego Ferreira',
    city: 'Eldorado do Sul',
    vehicle: 'Moto - Yamaha Fazer 250',
    plate: 'JBC-4E12',
    rating: 4.88,
    deliveriesCount: 215,
    status: 'pending',
    online: false,
    earningsToday: 0,
    earningsWeek: 0
  }
];

export const INITIAL_TICKETS = [
  {
    id: 'SUP-1042',
    userRole: 'customer',
    userName: 'Lucas Andrade',
    orderId: 'ZM-9482',
    subject: 'Pedido em preparo há 20 min',
    priority: 'Alta',
    status: 'Em análise pela IA',
    createdAt: '22:34',
    summary: 'ZERO ASSISTENTE verificou que o estabelecimento está finalizando a embalagem e já acionou o entregador Rafael Mendes.'
  }
];
