import React, { useState } from 'react';
import { ShieldAlert, CheckCircle, XCircle, Settings, MapPin, DollarSign, Users } from 'lucide-react';

export default function AdminDashboard({
  establishments,
  couriers,
  setCouriers,
  orders,
  cities,
  setCities
}) {
  const [platformCommission, setPlatformCommission] = useState(12);
  const [serviceFee, setServiceFee] = useState(2.50);
  const [newCity, setNewCity] = useState('');

  const totalGMV = orders.reduce((acc, o) => acc + o.total, 0);
  const platformRevenue = totalGMV * (platformCommission / 100) + orders.length * serviceFee;

  const handleApproveCourier = (id, status) => {
    setCouriers((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  const handleAddCity = (e) => {
    e.preventDefault();
    if (!newCity.trim()) return;
    setCities([...cities, { name: newCity.trim(), state: 'RS', active: true }]);
    setNewCity('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="bg-gradient-to-r from-[#141414] to-[#23090c] border border-[#27272A] p-6 rounded-3xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase text-[#E50914]">Super Admin • Controle Central</span>
          <h1 className="text-2xl font-black mt-1">Governança & Monetização ZEROMINUTO</h1>
        </div>
        <div className="text-right">
          <div className="text-xs text-[#A1A1AA]">Receita Líquida Estimada da Plataforma</div>
          <div className="text-2xl font-black text-emerald-400">R$ {platformRevenue.toFixed(2)}</div>
        </div>
      </div>

      {/* Métricas Globais */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Volume Transacionado (GMV)</span>
          <div className="text-2xl font-black mt-1">R$ {totalGMV.toFixed(2)}</div>
        </div>
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Estabelecimentos</span>
          <div className="text-2xl font-black mt-1">{establishments.length}</div>
        </div>
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Entregadores</span>
          <div className="text-2xl font-black mt-1">{couriers.length}</div>
        </div>
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Cidades Ativas</span>
          <div className="text-2xl font-black mt-1 text-[#E50914]">{cities.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Aprovação de Entregadores */}
        <div className="lg:col-span-2 bg-[#141414] border border-[#27272A] rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-black">Aprovação de Entregadores & Frota</h2>
          <div className="space-y-3">
            {couriers.map((c) => (
              <div key={c.id} className="bg-[#0A0A0A] border border-[#27272A] p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{c.name}</span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      c.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {c.status === 'approved' ? 'Aprovado' : 'Aguardando Aprovação'}
                    </span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] mt-1">{c.vehicle} • Placa: {c.plate} • {c.city}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleApproveCourier(c.id, 'approved')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 text-xs font-bold flex items-center gap-1"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Aprovar
                  </button>
                  <button
                    onClick={() => handleApproveCourier(c.id, 'suspended')}
                    className="px-3 py-1.5 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 text-xs font-bold flex items-center gap-1"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Suspender
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Configuração Dinâmica de Taxas e Cidades */}
        <div className="bg-[#141414] border border-[#27272A] rounded-3xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-black flex items-center gap-2">
              <Settings className="w-5 h-5 text-[#E50914]" /> Taxas Configuráveis
            </h2>
            <div className="space-y-3 mt-3">
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">Comissão sobre Lojas (%)</label>
                <input
                  type="number"
                  value={platformCommission}
                  onChange={(e) => setPlatformCommission(Number(e.target.value))}
                  className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1">Taxa de Serviço por Pedido (R$)</label>
                <input
                  type="number"
                  step="0.50"
                  value={serviceFee}
                  onChange={(e) => setServiceFee(Number(e.target.value))}
                  className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#27272A]">
            <h3 className="text-sm font-black mb-2">Cobertura Geográfica</h3>
            <div className="space-y-1.5 mb-3">
              {cities.map((ct, i) => (
                <div key={i} className="flex items-center justify-between text-xs bg-[#0A0A0A] px-3 py-2 rounded-xl border border-[#27272A]">
                  <span>{ct.name} / {ct.state}</span>
                  <span className="text-emerald-400 font-bold">Ativa</span>
                </div>
              ))}
            </div>
            <form onSubmit={handleAddCity} className="flex gap-2">
              <input
                type="text"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="Nova cidade (ex: Canoas)"
                className="flex-1 bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-xs"
              />
              <button type="submit" className="px-3 py-2 bg-[#E50914] rounded-xl text-xs font-bold">
                + Add
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
