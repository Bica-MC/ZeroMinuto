import React, { useState } from 'react';
import {
  Map, List, Star, Clock, Bike, Plus, ArrowLeft, CheckCircle2,
  Flame, Sparkles, Tag, Package
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import InteractiveMap from './InteractiveMap';

export default function CustomerHome({
  establishments,
  selectedCity,
  searchQuery,
  onAddToCart,
  onOpenParticular,
  orders
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('both'); // 'both' | 'map' | 'list'
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [activeStore, setActiveStore] = useState(null);

  const filteredStores = establishments.filter((store) => {
    const matchCity = selectedCity === 'Todas' || store.city === selectedCity;
    const matchCategory = selectedCategory === 'all' || store.category === selectedCategory;
    const matchOpen = !onlyOpen || store.isOpen;
    const matchSearch =
      !searchQuery ||
      store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.products.some((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCity && matchCategory && matchOpen && matchSearch;
  });

  // Página Individual do Estabelecimento (Vitrine)
  if (activeStore) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <button
          onClick={() => setActiveStore(null)}
          className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white bg-[#141414] border border-[#27272A] px-4 py-2 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar para lojas
        </button>

        {/* Banner & Cabeçalho da Loja */}
        <div className="relative rounded-3xl overflow-hidden bg-[#141414] border border-[#27272A]">
          <div className="h-56 w-full relative">
            <img src={activeStore.banner} alt={activeStore.name} className="w-full h-full object-cover opacity-65" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent" />
          </div>

          <div className="p-6 -mt-16 relative flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <img
                src={activeStore.logo}
                alt={activeStore.name}
                className="w-24 h-24 rounded-2xl object-cover border-4 border-[#141414] shadow-xl"
              />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E50914] text-white">
                    {activeStore.category}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${activeStore.isOpen ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                    {activeStore.isOpen ? 'Aberto agora' : 'Fechado'}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-black mt-1">{activeStore.name}</h1>
                <p className="text-sm text-[#A1A1AA]">{activeStore.description}</p>
                <p className="text-xs text-[#A1A1AA] mt-1">{activeStore.address}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#0A0A0A] border border-[#27272A] px-4 py-3 rounded-2xl text-sm">
              <div className="flex items-center gap-1 text-amber-400 font-bold">
                <Star className="w-4 h-4 fill-amber-400" /> {activeStore.rating}
                <span className="text-[#A1A1AA] font-normal text-xs">({activeStore.reviewsCount})</span>
              </div>
              <div className="h-4 w-px bg-[#27272A]" />
              <div className="flex items-center gap-1.5 text-[#A1A1AA]">
                <Clock className="w-4 h-4 text-[#E50914]" /> {activeStore.deliveryTime}
              </div>
              <div className="h-4 w-px bg-[#27272A]" />
              <div className="flex items-center gap-1.5 text-[#A1A1AA]">
                <Bike className="w-4 h-4 text-[#E50914]" /> R$ {activeStore.deliveryFee.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Cardápio / Produtos */}
        <div>
          <h2 className="text-xl font-extrabold mb-4">Cardápio & Produtos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeStore.products.map((product) => {
              const finalPrice = product.promoPrice || product.price;
              return (
                <div
                  key={product.id}
                  className="bg-[#141414] border border-[#27272A] hover:border-[#E50914]/60 rounded-2xl overflow-hidden flex flex-col justify-between transition-all group"
                >
                  <div>
                    <div className="h-44 overflow-hidden relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.promoPrice && (
                        <span className="absolute top-3 left-3 bg-[#E50914] text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                          PROMOÇÃO
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">{product.category}</span>
                      <h3 className="text-lg font-bold mt-0.5">{product.name}</h3>
                      <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-2">{product.description}</p>
                    </div>
                  </div>

                  <div className="p-4 pt-0 flex items-center justify-between">
                    <div>
                      {product.promoPrice && (
                        <span className="text-xs text-[#A1A1AA] line-through block">
                          R$ {product.price.toFixed(2)}
                        </span>
                      )}
                      <span className="text-lg font-black text-white">
                        R$ {finalPrice.toFixed(2)}
                      </span>
                    </div>

                    <button
                      disabled={!activeStore.isOpen}
                      onClick={() => onAddToCart(product, activeStore)}
                      className="flex items-center gap-1.5 bg-[#E50914] hover:bg-[#FF3030] disabled:bg-zinc-800 disabled:text-zinc-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Adicionar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
      {/* Banner Hero & Chamada Entregas Particulares */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#141414] via-[#181012] to-[#260709] border border-[#27272A] p-6 md:p-8 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E50914]/20 text-[#FF3030] text-xs font-bold mb-3">
              <Flame className="w-3.5 h-3.5" /> DELIVERY LOCAL INTELIGENTE
            </span>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
              Tudo o que você precisa em <span className="text-[#E50914]">Guaíba</span> e <span className="text-[#E50914]">Eldorado do Sul</span>.
            </h1>
            <p className="text-sm text-[#A1A1AA] mt-2 max-w-xl">
              Restaurantes, mercados, farmácias, conveniências e entregas particulares em tempo real com rastreamento ao vivo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={onOpenParticular}
              className="flex items-center gap-2 bg-[#E50914] hover:bg-[#FF3030] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-[#E50914]/30 transition-all"
            >
              <Package className="w-4 h-4" /> Solicitar Entrega Particular
            </button>
            <button
              onClick={() => setOnlyOpen(!onlyOpen)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                onlyOpen
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                  : 'bg-[#0A0A0A] border-[#27272A] text-[#A1A1AA] hover:text-white'
              }`}
            >
              {onlyOpen ? '✓ Mostrando só abertos' : 'Filtrar: Abertos agora'}
            </button>
          </div>
        </div>

        {/* Status Rápido de Pedido em Andamento */}
        <div className="bg-[#141414] border border-[#27272A] rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA]">Acompanhamento Ao Vivo</span>
              <span className="px-2 py-0.5 rounded-full text-[11px] bg-emerald-500/20 text-emerald-400 font-semibold">Online</span>
            </div>
            {orders[0] ? (
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black">Pedido #{orders[0].id}</span>
                  <span className="text-xs text-[#E50914] font-bold uppercase">{orders[0].status}</span>
                </div>
                <p className="text-xs text-[#A1A1AA]">{orders[0].establishmentName}</p>
                <div className="w-full bg-[#0A0A0A] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#E50914] h-full w-2/3 rounded-full animate-pulse" />
                </div>
                <p className="text-xs text-[#A1A1AA]">
                  Entregador: <strong className="text-white">{orders[0].courierName || 'Buscando próximo...'}</strong>
                </p>
              </div>
            ) : (
              <p className="text-sm text-[#A1A1AA] mt-4">Nenhum pedido ativo no momento.</p>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-[#27272A] flex items-center justify-between text-xs text-[#A1A1AA]">
            <span>Taxa transparente</span>
            <span className="text-white font-semibold">Pix & Cartão</span>
          </div>
        </div>
      </div>

      {/* Carrossel de Categorias */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                if (cat.id === 'Entregas Particulares') {
                  onOpenParticular();
                } else {
                  setSelectedCategory(cat.id);
                }
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold border whitespace-nowrap transition-all ${
                active
                  ? 'bg-[#E50914] border-[#E50914] text-white shadow-md shadow-[#E50914]/25'
                  : 'bg-[#141414] border-[#27272A] text-[#A1A1AA] hover:text-white hover:border-zinc-600'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Controle de Visualização: Mapa Interativo + Lista */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-black flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E50914]" /> Descoberta na Sua Região
            </h2>
            <p className="text-xs text-[#A1A1AA]">
              {filteredStores.length} estabelecimento(s) encontrado(s) — Dados demonstrativos identificados
            </p>
          </div>

          <div className="flex items-center bg-[#141414] border border-[#27272A] p-1 rounded-xl text-xs">
            <button
              onClick={() => setViewMode('both')}
              className={`px-3 py-1.5 rounded-lg font-semibold ${viewMode === 'both' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA]'}`}
            >
              Mapa + Lista
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold ${viewMode === 'map' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA]'}`}
            >
              <Map className="w-3.5 h-3.5" /> Mapa
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold ${viewMode === 'list' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA]'}`}
            >
              <List className="w-3.5 h-3.5" /> Lista
            </button>
          </div>
        </div>

        {(viewMode === 'both' || viewMode === 'map') && (
          <InteractiveMap
            establishments={filteredStores}
            selectedCity={selectedCity}
            onSelectStore={(store) => setActiveStore(store)}
          />
        )}

        {(viewMode === 'both' || viewMode === 'list') && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
            {filteredStores.map((store) => (
              <div
                key={store.id}
                onClick={() => setActiveStore(store)}
                className="bg-[#141414] border border-[#27272A] hover:border-[#E50914] rounded-2xl overflow-hidden cursor-pointer group transition-all hover:-translate-y-0.5"
              >
                <div className="h-40 relative overflow-hidden">
                  <img
                    src={store.banner}
                    alt={store.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-[#0A0A0A]/85 backdrop-blur px-2.5 py-1 rounded-lg text-xs font-bold border border-[#27272A]">
                    {store.city}
                  </span>
                  <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-bold ${store.isOpen ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-zinc-300'}`}>
                    {store.isOpen ? 'Aberto' : 'Fechado'}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <img src={store.logo} alt={store.name} className="w-12 h-12 rounded-xl object-cover border border-[#27272A]" />
                      <div>
                        <h3 className="font-bold text-base group-hover:text-[#E50914] transition-colors">{store.name}</h3>
                        <p className="text-xs text-[#A1A1AA]">{store.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-[#0A0A0A] px-2 py-1 rounded-lg text-xs font-bold text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {store.rating}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#27272A] flex items-center justify-between text-xs text-[#A1A1AA]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#E50914]" /> {store.deliveryTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bike className="w-3.5 h-3.5 text-[#E50914]" /> Entrega R$ {store.deliveryFee.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
