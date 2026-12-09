import React, { useState } from 'react';
import { Award, Shield, Star, MapPin, CheckCircle } from 'lucide-react';

export default function ProfilesView({ establishments, couriers }) {
  const [tab, setTab] = useState('establishment');

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center gap-2 bg-[#141414] border border-[#27272A] p-1.5 rounded-2xl w-fit">
        <button
          onClick={() => setTab('establishment')}
          className={`px-4 py-2 rounded-xl text-xs font-bold ${tab === 'establishment' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA]'}`}
        >
          Perfil Vitrine Loja
        </button>
        <button
          onClick={() => setTab('courier')}
          className={`px-4 py-2 rounded-xl text-xs font-bold ${tab === 'courier' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA]'}`}
        >
          Perfil Entregador
        </button>
        <button
          onClick={() => setTab('customer')}
          className={`px-4 py-2 rounded-xl text-xs font-bold ${tab === 'customer' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA]'}`}
        >
          Perfil Cliente
        </button>
      </div>

      {tab === 'establishment' && establishments[0] && (
        <div className="bg-[#141414] border border-[#27272A] rounded-3xl overflow-hidden">
          <img src={establishments[0].banner} alt="" className="w-full h-48 object-cover opacity-70" />
          <div className="p-6 -mt-12 relative space-y-4">
            <div className="flex items-end gap-4">
              <img src={establishments[0].logo} alt="" className="w-20 h-20 rounded-2xl border-4 border-[#141414]" />
              <div>
                <h2 className="text-2xl font-black">{establishments[0].name}</h2>
                <p className="text-xs text-[#A1A1AA]">{establishments[0].address}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Loja Bem Avaliada ({establishments[0].rating}★)
              </span>
              <span className="px-3 py-1 rounded-full bg-[#E50914]/20 text-[#FF3030] text-xs font-bold">
                Destaque da Semana em Guaíba
              </span>
            </div>
          </div>
        </div>
      )}

      {tab === 'courier' && couriers[0] && (
        <div className="bg-[#141414] border border-[#27272A] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#E50914] flex items-center justify-center text-2xl font-black">
              {couriers[0].name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black">{couriers[0].name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Entregador Verificado
                </span>
              </div>
              <p className="text-xs text-[#A1A1AA] mt-1">{couriers[0].vehicle} • Atuação: {couriers[0].city}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#27272A]">
              <span className="text-xs text-[#A1A1AA]">Avaliação</span>
              <div className="text-xl font-black text-amber-400">⭐ {couriers[0].rating}</div>
            </div>
            <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#27272A]">
              <span className="text-xs text-[#A1A1AA]">Entregas Concluídas</span>
              <div className="text-xl font-black">{couriers[0].deliveriesCount}</div>
            </div>
            <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#27272A]">
              <span className="text-xs text-[#A1A1AA]">Privacidade</span>
              <div className="text-xs font-bold text-emerald-400 mt-1">CPF/CNH Protegidos</div>
            </div>
          </div>
        </div>
      )}

      {tab === 'customer' && (
        <div className="bg-[#141414] border border-[#27272A] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center text-xl font-black">
              LA
            </div>
            <div>
              <h2 className="text-xl font-black">Lucas Andrade</h2>
              <p className="text-xs text-[#A1A1AA]">Guaíba/RS • Membro desde 2026</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#27272A]">
              <span className="text-xs text-[#A1A1AA]">Pontos Fidelidade</span>
              <div className="text-xl font-black text-[#E50914]">480 pts</div>
            </div>
            <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#27272A]">
              <span className="text-xs text-[#A1A1AA]">Selo</span>
              <div className="text-sm font-bold text-amber-400 mt-1">Cliente Frequente</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
