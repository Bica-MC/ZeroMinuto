import React from 'react';
import {
  MapPin, Search, ShoppingBag, User, Store, Bike, ShieldAlert,
  Headphones, Package, Menu, LogOut
} from 'lucide-react';

export default function Header({
  activePortal,
  setActivePortal,
  selectedCity,
  setSelectedCity,
  searchQuery,
  setSearchQuery,
  cartCount,
  onOpenCart,
  onOpenAuth,
  currentUser,
  onLogout,
  onOpenParticular
}) {
  const portals = [
    { id: 'customer', label: 'Explorar', icon: Store },
    { id: 'merchant', label: 'Painel Loja', icon: Store },
    { id: 'courier', label: 'Entregador', icon: Bike },
    { id: 'admin', label: 'Admin Master', icon: ShieldAlert },
    { id: 'support', label: 'ZERO IA', icon: Headphones },
    { id: 'profiles', label: 'Perfis', icon: User }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#27272A]">
      {/* Barra Superior de Portais */}
      <div className="bg-[#141414] border-b border-[#27272A]/80 px-4 py-1.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-[#A1A1AA]">
            <span className="inline-block w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
            <span>Operação ativa: <strong className="text-white">Guaíba & Eldorado do Sul — RS</strong></span>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto py-0.5">
            {portals.map((p) => {
              const Icon = p.icon;
              const isActive = activePortal === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePortal(p.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#E50914] text-white shadow-sm shadow-[#E50914]/40'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-[#1C1C1F]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cabeçalho Principal */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Logotipo ZEROMINUTO */}
        <div
          onClick={() => setActivePortal('customer')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E50914] to-[#990008] flex items-center justify-center font-black text-xl tracking-tighter shadow-lg shadow-[#E50914]/30 group-hover:scale-105 transition-transform">
            Z0
          </div>
          <div>
            <div className="text-xl font-black tracking-tight leading-none">
              ZERO<span className="text-[#E50914]">MINUTO</span>
            </div>
            <p className="text-[11px] text-[#A1A1AA] tracking-wide">
              Seu pedido. Sua cidade. Em minutos.
            </p>
          </div>
        </div>

        {/* Seletor de Cidade e Busca Inteligente */}
        <div className="flex-1 max-w-2xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="flex items-center bg-[#141414] border border-[#27272A] rounded-xl px-3 py-2 text-sm">
            <MapPin className="w-4 h-4 text-[#E50914] mr-2 shrink-0" />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer pr-2"
            >
              <option value="Todas" className="bg-[#141414]">Guaíba e Eldorado</option>
              <option value="Guaíba" className="bg-[#141414]">Guaíba - RS</option>
              <option value="Eldorado do Sul" className="bg-[#141414]">Eldorado do Sul - RS</option>
            </select>
          </div>

          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar lanches, pizzas, bebidas ou lojas..."
              className="w-full bg-[#141414] border border-[#27272A] focus:border-[#E50914] rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-[#A1A1AA] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Ações do Usuário */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenParticular}
            className="hidden md:flex items-center gap-2 bg-[#141414] hover:bg-[#1C1C1F] border border-[#27272A] hover:border-[#E50914]/60 text-white px-3.5 py-2 rounded-xl text-sm font-semibold transition-all"
          >
            <Package className="w-4 h-4 text-[#E50914]" />
            Entrega Particular
          </button>

          {currentUser ? (
            <div className="flex items-center gap-2 bg-[#141414] border border-[#27272A] px-3 py-1.5 rounded-xl">
              <div className="w-7 h-7 rounded-full bg-[#E50914] flex items-center justify-center text-xs font-bold">
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold leading-tight">{currentUser.name}</div>
                <div className="text-[10px] text-[#A1A1AA] uppercase">{currentUser.role}</div>
              </div>
              <button
                onClick={onLogout}
                title="Sair"
                className="p-1 text-[#A1A1AA] hover:text-[#E50914] transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="px-3.5 py-2 rounded-xl text-sm font-semibold text-white hover:bg-[#141414] transition-colors"
              >
                Entrar
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-[#E50914] hover:bg-[#FF3030] text-white shadow-md shadow-[#E50914]/25 transition-all"
              >
                Criar conta
              </button>
            </div>
          )}

          <button
            onClick={onOpenCart}
            className="relative p-2.5 bg-[#141414] hover:bg-[#1C1C1F] border border-[#27272A] rounded-xl transition-colors"
            aria-label="Carrinho"
          >
            <ShoppingBag className="w-5 h-5 text-white" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#E50914] text-white text-[11px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
