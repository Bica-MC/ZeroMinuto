import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, CreditCard, QrCode, CheckCircle2 } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, onRemoveItem, onClearCart, onPlaceOrder }) {
  const [address, setAddress] = useState('Av. Nestor de Moura Jardim, 310 - Guaíba/RS');
  const [paymentMethod, setPaymentMethod] = useState('Pix');
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryFee = cart.length > 0 ? 6.00 : 0;
  const total = Math.max(0, subtotal + deliveryFee - discount);

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'ZERO10') {
      setDiscount(10);
    } else {
      alert('Cupom inválido. Experimente: ZERO10');
    }
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    onPlaceOrder({
      items: cart,
      address,
      paymentMethod,
      deliveryFee,
      total
    });
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#141414] border-l border-[#27272A] h-full flex flex-col justify-between p-6 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#27272A]">
            <h2 className="text-lg font-black flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#E50914]" /> Sua Sacola ZEROMINUTO
            </h2>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#1C1C1F] text-[#A1A1AA]">
              <X className="w-5 h-5" />
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="py-16 text-center text-[#A1A1AA] space-y-2">
              <ShoppingBag className="w-12 h-12 mx-auto text-zinc-700" />
              <p className="font-semibold text-white">Seu carrinho está vazio</p>
              <p className="text-xs">Escolha um restaurante ou loja em Guaíba ou Eldorado do Sul.</p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-[#0A0A0A] border border-[#27272A] p-3 rounded-xl">
                  <div>
                    <div className="text-sm font-bold">{item.qty}x {item.name}</div>
                    <div className="text-xs text-[#A1A1AA]">{item.storeName}</div>
                    <div className="text-xs font-bold text-[#E50914] mt-1">
                      R$ {(item.price * item.qty).toFixed(2)}
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem(idx)}
                    className="p-2 text-[#A1A1AA] hover:text-[#E50914]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {/* Endereço & Pagamento */}
              <form onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-[#27272A]">
                <div>
                  <label className="block text-xs font-semibold text-[#A1A1AA] mb-1">Endereço de Entrega</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#A1A1AA] mb-1">Cupom Promocional (Use ZERO10)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="ZERO10"
                      className="flex-1 bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2 text-sm text-white uppercase"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-4 py-2 bg-[#1C1C1F] hover:bg-[#27272A] rounded-xl text-xs font-bold"
                    >
                      Aplicar
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#A1A1AA] mb-1">Forma de Pagamento</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Pix', 'Cartão na Entrega'].map((method) => (
                      <button
                        type="button"
                        key={method}
                        onClick={() => setPaymentMethod(method)}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold border ${
                          paymentMethod === method
                            ? 'bg-[#E50914]/20 border-[#E50914] text-white'
                            : 'bg-[#0A0A0A] border-[#27272A] text-[#A1A1AA]'
                        }`}
                      >
                        {method === 'Pix' ? <QrCode className="w-4 h-4 text-[#E50914]" /> : <CreditCard className="w-4 h-4 text-[#E50914]" />}
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#27272A] space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#A1A1AA]">
                    <span>Subtotal</span>
                    <span>R$ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#A1A1AA]">
                    <span>Taxa de entrega</span>
                    <span>R$ {deliveryFee.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Desconto cupom</span>
                      <span>- R$ {discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-black pt-2 border-t border-[#27272A]">
                    <span>Total</span>
                    <span className="text-[#E50914]">R$ {total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#E50914] hover:bg-[#FF3030] font-black text-sm text-white shadow-lg shadow-[#E50914]/30 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Finalizar Pedido Agora
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
