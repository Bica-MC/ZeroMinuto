import React, { useState } from 'react';
import { Store, DollarSign, ShoppingBag, Plus, Check, Clock, Power } from 'lucide-react';

export default function MerchantDashboard({ establishments, setEstablishments, orders, onUpdateOrderStatus }) {
  const [selectedStoreId, setSelectedStoreId] = useState(establishments[0]?.id || '');
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdCat, setNewProdCat] = useState('Destaques');

  const store = establishments.find((s) => s.id === selectedStoreId) || establishments[0];

  const handleToggleStoreOpen = () => {
    setEstablishments((prev) =>
      prev.map((s) => (s.id === store.id ? { ...s, isOpen: !s.isOpen } : s))
    );
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;
    const newItem = {
      id: 'p-' + Date.now(),
      name: newProdName,
      description: 'Produto adicionado pelo painel do lojista.',
      price: parseFloat(newProdPrice),
      category: newProdCat,
      available: true,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80'
    };
    setEstablishments((prev) =>
      prev.map((s) => (s.id === store.id ? { ...s, products: [newItem, ...s.products] } : s))
    );
    setNewProdName('');
    setNewProdPrice('');
  };

  const storeOrders = orders.filter((o) => o.establishmentId === store?.id || o.establishmentId === 'particular');
  const revenue = storeOrders.reduce((acc, o) => acc + o.total, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#141414] border border-[#27272A] p-5 rounded-3xl">
        <div>
          <span className="text-xs font-bold uppercase text-[#E50914]">Painel do Estabelecimento</span>
          <div className="flex items-center gap-3 mt-1">
            <select
              value={store?.id}
              onChange={(e) => setSelectedStoreId(e.target.value)}
              className="bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-base font-bold text-white"
            >
              {establishments.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleToggleStoreOpen}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
            store?.isOpen
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              : 'bg-red-500/20 text-red-400 border border-red-500/40'
          }`}
        >
          <Power className="w-4 h-4" />
          {store?.isOpen ? 'Loja Aberta (Pausar)' : 'Loja Pausada (Abrir)'}
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Faturamento Hoje</span>
          <div className="text-2xl font-black mt-1 text-white">R$ {revenue.toFixed(2)}</div>
        </div>
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Pedidos Ativos</span>
          <div className="text-2xl font-black mt-1 text-[#E50914]">{storeOrders.length}</div>
        </div>
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Avaliação Média</span>
          <div className="text-2xl font-black mt-1 text-amber-400">⭐ {store?.rating}</div>
        </div>
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Itens no Cardápio</span>
          <div className="text-2xl font-black mt-1 text-white">{store?.products.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gestão de Pedidos */}
        <div className="lg:col-span-2 bg-[#141414] border border-[#27272A] rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-black">Pedidos em Tempo Real</h2>
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="bg-[#0A0A0A] border border-[#27272A] p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm">#{order.id}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#E50914]/20 text-[#E50914] font-bold uppercase">
                      {order.status}
                    </span>
                    <span className="text-xs text-[#A1A1AA]">{order.createdAt}</span>
                  </div>
                  <p className="text-xs text-white font-semibold mt-1">{order.customerName} — {order.customerAddress}</p>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                    {order.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}
                  </p>
                  <p className="text-sm font-black text-emerald-400 mt-1">R$ {order.total.toFixed(2)} ({order.paymentMethod})</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => onUpdateOrderStatus(order.id, 'preparing')}
                    className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 text-xs font-bold hover:bg-amber-500/30"
                  >
                    Preparando
                  </button>
                  <button
                    onClick={() => onUpdateOrderStatus(order.id, 'ready')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-bold hover:bg-emerald-500/30"
                  >
                    Pronto p/ Entrega
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cadastro Rápido de Produto */}
        <div className="bg-[#141414] border border-[#27272A] rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-black">Adicionar Produto</h2>
          <form onSubmit={handleAddProduct} className="space-y-3">
            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1">Nome do Item</label>
              <input
                type="text"
                required
                value={newProdName}
                onChange={(e) => setNewProdName(e.target.value)}
                placeholder="Ex: X-Bacon Artesanal"
                className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1">Preço (R$)</label>
              <input
                type="number"
                step="0.01"
                required
                value={newProdPrice}
                onChange={(e) => setNewProdPrice(e.target.value)}
                placeholder="29.90"
                className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1">Categoria</label>
              <input
                type="text"
                value={newProdCat}
                onChange={(e) => setNewProdCat(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-[#E50914] hover:bg-[#FF3030] rounded-xl text-sm font-bold flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Publicar no Cardápio
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
