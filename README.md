# ZEROMINUTO — Plataforma Local de Delivery & Entregas

> **Seu pedido. Sua cidade. Em minutos.**  
> Operação inicial: **Guaíba e Eldorado do Sul — RS, Brasil**.

## Estrutura do Projeto

```text
zerominuto-delivery-platform/
├── .github/workflows/deploy.yml   # Deploy automático no GitHub Pages
├── supabase/schema.sql            # Banco de dados PostgreSQL + RLS
├── src/
│   ├── components/
│   │   ├── AdminDashboard.jsx     # Painel Super Admin (aprovações, taxas, cidades)
│   │   ├── AuthModal.jsx          # Cadastro e Login (Cliente, Loja, Entregador)
│   │   ├── CartDrawer.jsx         # Carrinho, cupons e checkout
│   │   ├── CourierDashboard.jsx   # Painel mobile do entregador + emergência
│   │   ├── CustomerHome.jsx       # Vitrine, categorias, busca e loja individual
│   │   ├── Header.jsx             # Cabeçalho, seletor de cidade e alternador de portais
│   │   ├── InteractiveMap.jsx     # Mapa real Leaflet + OpenStreetMap Dark Mode
│   │   ├── MerchantDashboard.jsx  # Painel do lojista (pedidos e cardápio)
│   │   ├── ParticularDeliveryModal.jsx # Solicitação de entregas particulares
│   │   ├── ProfilesView.jsx       # Perfis públicos e privados com conquistas
│   │   └── SupportCenter.jsx      # ZERO ASSISTENTE (Suporte IA 24h)
│   ├── data/mockData.js           # Dados demonstrativos de Guaíba e Eldorado do Sul
│   ├── lib/supabase.js            # Cliente oficial Supabase
│   ├── App.jsx                    # Orquestrador principal
│   ├── main.jsx                   # Ponto de entrada React
│   └── index.css                  # Estilos globais Tailwind + tema escuro
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Como Rodar Localmente e Publicar no GitHub Pages

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Crie um arquivo `.env` baseado no `.env.example` com suas chaves do Supabase.
3. Rode em modo desenvolvimento:
   ```bash
   npm run dev
   ```
4. Para publicar no GitHub Pages:
   - Suba este repositório para o GitHub (branch `main`).
   - No GitHub, vá em **Settings > Pages > Source** e selecione **GitHub Actions**.
   - Adicione `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em **Settings > Secrets and variables > Actions**.
   - Ou rode manualmente `npm run deploy` para publicar via branch `gh-pages`.
