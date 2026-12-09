import React, { useState } from 'react';
import { X, Package, Bike, Car, MapPin } from 'lucide-react';

export default function ParticularDeliveryModal({ isOpen, onClose, onCreateParticular }) {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [itemDesc, setItemDesc] = useState('');
  const [vehicle, setVehicle] = useState('Motoboy');
  const [city, setCity] = useState('Guaíba');

  if (!isOpen) return null;

  const estimatedPrice = vehicle === 'Carro' ? 18.00 : vehicle === 'Bicicleta' ? 9.50 : 12.50;

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateParticular({
      pickup,
      dropoff,
      itemDesc,
      vehicle,
      city,
      total: estimatedPrice
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#141414] border border-[#27272A] rounded-3xl max-w-lg w-full p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
          <h2 className="text-lg font-black flex items-center gap-2">
            <Package className="w-5 h-5 text-[#E50914]" /> Entregas Particulares ZEROMINUTO
          </h2>
          <button onClick={onClose} className="text-[#A1A1AA] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1">Cidade</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
              >
                <option value="Guaíba">Guaíba/RS</option>
                <option value="Eldorado do Sul">Eldorado do Sul/RS</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#A1A1AA] mb-1">Modalidade</label>
              <select
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
              >
                <option value="Motoboy">🏍️ Motoboy</option>
                <option value="Bicicleta">🚲 Ciclista</option>
                <option value="Carro">🚗 Carro</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1">Local de Retirada</label>
            <input
              type="text"
              required
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="Ex: Rua São José, 120 - Centro"
              className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1">Local de Entrega</label>
            <input
              type="text"
              required
              value={dropoff}
              onChange={(e) => setDropoff(e.target.value)}
              placeholder="Ex: Av. Nestor de Moura Jardim, 900"
              className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1">O que será transportado?</label>
            <input
              type="text"
              required
              value={itemDesc}
              onChange={(e) => setItemDesc(e.target.value)}
              placeholder="Ex: Chaves, documentos, encomenda pequena..."
              className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div className="bg-[#0A0A0A] border border-[#27272A] p-4 rounded-2xl flex items-center justify-between">
            <div>
              <div className="text-xs text-[#A1A1AA]">Estimativa de corrida</div>
              <div className="text-xl font-black text-[#E50914]">R$ {estimatedPrice.toFixed(2)}</div>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#E50914] hover:bg-[#FF3030] rounded-xl font-bold text-sm text-white"
            >
              Chamar Entregador
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
