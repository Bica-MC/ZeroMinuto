import React, { useState } from 'react';
import { Bike, Navigation, CheckCircle, AlertTriangle, DollarSign, Power } from 'lucide-react';

export default function CourierDashboard({ orders, onUpdateOrderStatus, onTriggerEmergency }) {
  const [isOnline, setIsOnline] = useState(true);
  const [earnings, setEarnings] = useState(118.50);

  const availableOrders = orders.filter((o) => o.status !== 'delivered');

  const handleCompleteDelivery = (orderId, fee) => {
    onUpdateOrderStatus(orderId, 'delivered');
    setEarnings((prev) => prev + (fee || 7.00));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
      {/* Header do Entregador */}
      <div className="bg-[#141414] border border-[#27272A] rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#E50914] flex items-center justify-center font-black text-lg">
            RM
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black">Rafael Mendes</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400">VERIFICADO</span>
            </div>
            <p className="text-xs text-[#A1A1AA]">Honda CG 160 • Guaíba & Eldorado do Sul</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold ${
              isOnline ? 'bg-emerald-500 text-black' : 'bg-zinc-800 text-zinc-300'
            }`}
          >
            <Power className="w-4 h-4" />
            {isOnline ? 'Online para Corridas' : 'Offline'}
          </button>

          <button
            onClick={onTriggerEmergency}
            title="Botão de Emergência"
            className="p-2.5 rounded-xl bg-red-600/20 border border-red-500 text-red-400 hover:bg-red-600 hover:text-white transition-colors"
          >
            <AlertTriangle className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Ganhos */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Ganhos Hoje</span>
          <div className="text-2xl font-black text-emerald-400 mt-1">R$ {earnings.toFixed(2)}</div>
        </div>
        <div className="bg-[#141414] border border-[#27272A] p-5 rounded-2xl">
          <span className="text-xs text-[#A1A1AA]">Entregas Disponíveis</span>
          <div className="text-2xl font-black text-white mt-1">{isOnline ? availableOrders.length : 0}</div>
        </div>
      </div>

      {/* Lista de Corridas */}
      <div className="space-y-4">
        <h2 className="text-lg font-black">Chamados de Entrega na Região</h2>
        {!isOnline ? (
          <div className="bg-[#141414] border border-[#27272A] p-8 rounded-2xl text-center text-[#A1A1AA] text-sm">
            Fique online para receber entregas em Guaíba e Eldorado do Sul.
          </div>
        ) : availableOrders.length === 0 ? (
          <div className="bg-[#141414] border border-[#27272A] p-8 rounded-2xl text-center text-[#A1A1AA] text-sm">
            Nenhuma corrida pendente no momento.
          </div>
        ) : (
          availableOrders.map((order) => (
            <div key={order.id} className="bg-[#141414] border border-[#27272A] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-[#E50914] text-white text-xs font-black">
                  GANHO: R$ {(order.deliveryFee || 7.00).toFixed(2)}
                </span>
                <span className="text-xs text-[#A1A1AA]">Pedido #{order.id} • {order.city}</span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="bg-[#0A0A0A] p-3 rounded-xl border border-[#27272A]">
                  <span className="text-[11px] uppercase text-[#A1A1AA] block">Retirada</span>
                  <strong className="text-white">{order.establishmentName}</strong>
                </div>
                <div className="bg-[#0A0A0A] p-3 rounded-xl border border-[#27272A]">
                  <span className="text-[11px] uppercase text-[#A1A1AA] block">Entrega para {order.customerName}</span>
                  <strong className="text-white">{order.customerAddress}</strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => onUpdateOrderStatus(order.id, 'picked_up')}
                  className="py-2.5 rounded-xl bg-[#1C1C1F] hover:bg-[#27272A] text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Navigation className="w-4 h-4 text-[#E50914]" /> Confirmar Retirada
                </button>
                <button
                  onClick={() => handleCompleteDelivery(order.id, order.deliveryFee)}
                  className="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black flex items-center justify-center gap-1.5"
                >
                  <CheckCircle className="w-4 h-4" /> Concluir Entrega
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
