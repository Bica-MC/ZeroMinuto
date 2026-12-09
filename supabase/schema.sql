-- ============================================================================
-- SCHEMA COMPLETO DO BANCO DE DADOS — ZEROMINUTO (Guaíba & Eldorado do Sul/RS)
-- Execute este script no SQL Editor do seu projeto Supabase
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ENUMS
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('customer', 'courier', 'establishment', 'admin', 'super_admin');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE approval_status AS ENUM ('pending', 'approved', 'rejected', 'suspended');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE order_status AS ENUM ('pending', 'accepted', 'preparing', 'ready', 'picked_up', 'delivered', 'canceled');
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 1. CIDADES ATENDIDAS
CREATE TABLE IF NOT EXISTS public.cities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  state TEXT NOT NULL DEFAULT 'RS',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO public.cities (name, state) VALUES
  ('Guaíba', 'RS'),
  ('Eldorado do Sul', 'RS')
ON CONFLICT (name) DO NOTHING;

-- 2. PERFIS DE USUÁRIOS
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  cpf TEXT,
  phone TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'customer',
  city TEXT NOT NULL DEFAULT 'Guaíba',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ENTREGADORES
CREATE TABLE IF NOT EXISTS public.couriers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
  vehicle_type TEXT NOT NULL, -- Moto, Carro, Bicicleta
  vehicle_plate TEXT,
  cnh_url TEXT,
  id_doc_url TEXT,
  pix_key TEXT,
  status approval_status DEFAULT 'pending',
  is_available BOOLEAN DEFAULT FALSE,
  rating NUMERIC(3,2) DEFAULT 5.00,
  deliveries_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. ESTABELECIMENTOS
CREATE TABLE IF NOT EXISTS public.establishments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  legal_name TEXT,
  document_number TEXT,
  category TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'Guaíba',
  address TEXT NOT NULL,
  lat NUMERIC(10,7),
  lng NUMERIC(10,7),
  logo_url TEXT,
  banner_url TEXT,
  description TEXT,
  pix_key TEXT,
  delivery_fee NUMERIC(10,2) DEFAULT 6.00,
  status approval_status DEFAULT 'pending',
  is_open BOOLEAN DEFAULT TRUE,
  rating NUMERIC(3,2) DEFAULT 5.00,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PRODUTOS
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  establishment_id UUID REFERENCES public.establishments(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  promo_price NUMERIC(10,2),
  category TEXT NOT NULL,
  image_url TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PEDIDOS & ENTREGAS PARTICULARES
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT NOT NULL UNIQUE,
  customer_id UUID REFERENCES public.profiles(id),
  establishment_id UUID REFERENCES public.establishments(id),
  courier_id UUID REFERENCES public.couriers(id),
  is_particular BOOLEAN DEFAULT FALSE,
  pickup_address TEXT,
  delivery_address TEXT NOT NULL,
  city TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  delivery_fee NUMERIC(10,2) DEFAULT 0,
  total_amount NUMERIC(10,2) NOT NULL,
  status order_status DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. ITENS DO PEDIDO
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id),
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price NUMERIC(10,2) NOT NULL
);

-- 8. CONFIGURAÇÕES DA PLATAFORMA (MONETIZAÇÃO)
CREATE TABLE IF NOT EXISTS public.platform_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  establishment_commission_pct NUMERIC(5,2) DEFAULT 12.00,
  customer_service_fee NUMERIC(10,2) DEFAULT 2.50,
  particular_commission_pct NUMERIC(5,2) DEFAULT 15.00,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO public.platform_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- 9. CHAMADOS DE SUPORTE IA (ZERO ASSISTENTE)
CREATE TABLE IF NOT EXISTS public.support_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  protocol TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES public.profiles(id),
  order_id UUID REFERENCES public.orders(id),
  priority TEXT NOT NULL DEFAULT 'Média',
  status TEXT NOT NULL DEFAULT 'Novo chamado',
  subject TEXT NOT NULL,
  ai_summary TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- HABILITAR ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.couriers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.establishments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;

-- POLÍTICAS DE ACESSO (RLS)
CREATE POLICY "Perfis visíveis pelo próprio usuário" ON public.profiles
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Estabelecimentos aprovados são públicos" ON public.establishments
  FOR SELECT USING (status = 'approved' OR auth.uid() = owner_id);

CREATE POLICY "Lojista gerencia próprio estabelecimento" ON public.establishments
  FOR ALL USING (auth.uid() = owner_id);

CREATE POLICY "Produtos são públicos para leitura" ON public.products
  FOR SELECT USING (TRUE);

CREATE POLICY "Lojista gerencia próprios produtos" ON public.products
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.establishments e
      WHERE e.id = products.establishment_id AND e.owner_id = auth.uid()
    )
  );

CREATE POLICY "Pedidos visíveis aos envolvidos" ON public.orders
  FOR SELECT USING (
    auth.uid() = customer_id OR
    EXISTS (SELECT 1 FROM public.establishments e WHERE e.id = orders.establishment_id AND e.owner_id = auth.uid())
  );

CREATE POLICY "Clientes podem criar pedidos" ON public.orders
  FOR INSERT WITH CHECK (auth.uid() = customer_id);
