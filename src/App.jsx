import React, { useState } from 'react';
import { Store, Map, ShoppingBag, User, Headphones } from 'lucide-react';
import {
  INITIAL_ESTABLISHMENTS,
  INITIAL_ORDERS,
  INITIAL_COURIERS,
  INITIAL_TICKETS
} from './data/mockData';
import Header from './components/Header';
import CustomerHome from './components/CustomerHome';
import CartDrawer from './components/CartDrawer';
import ParticularDeliveryModal from './components/ParticularDeliveryModal';
import MerchantDashboard from './components/MerchantDashboard';
import CourierDashboard from './components/CourierDashboard';
import AdminDashboard from './components/AdminDashboard';
import SupportCenter from './components/SupportCenter';
import ProfilesView from './components/ProfilesView';
import AuthModal from './components/AuthModal';

export default function App() {
  const [activePortal, setActivePortal] = useState('customer');
  const [selectedCity, setSelectedCity] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');

  const [establishments, setEstablishments] = useState(INITIAL_ESTABLISHMENTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [couriers, setCouriers] = useState(INITIAL_COURIERS);
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [cities, setCities] = useState([
    { name: 'Guaíba', state: 'RS', active: true },
    { name: 'Eldorado do Sul', state: 'RS', active: true }
  ]);

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isParticularOpen, setIsParticularOpen] = useState(false);
  const [authModal, setAuthModal] = useState({ open: false, mode: 'register' });
  const [currentUser, setCurrentUser] = useState(null);

  const handleAddToCart = (product, store) => {
    const price = product.promoPrice || product.price;
    setCart((prev) => [
      ...prev,
      {
        productId: product.id,
        name: product.name,
        price,
        qty: 1,
        storeId: store.id,
        storeName: store.name,
        city: store.city
      }
    ]);
    setIsCartOpen(true);
  };

  const handleRemoveCartItem = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handlePlaceOrder = ({ items, address, paymentMethod, deliveryFee, total }) => {
    const newOrder = {
      id: 'ZM-' + Math.floor(1000 + Math.random() * 9000),
      customerName: currentUser?.name || 'Cliente Web',
      customerAddress: address,
      establishmentId: items[0]?.storeId || 'est-1',
      establishmentName: items[0]?.storeName || 'Estabelecimento Local',
      city: items[0]?.city || 'Guaíba',
      items: items.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      total,
      deliveryFee,
      paymentMethod,
      status: 'pending',
      courierName: null,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setOrders([newOrder, ...orders]);
    alert(`Pedido #${newOrder.id} realizado com sucesso! Acompanhe na tela inicial.`);
  };

  const handleCreateParticular = ({ pickup, dropoff, itemDesc, vehicle, city, total }) => {
    const newOrder = {
      id: 'PART-' + Math.floor(1000 + Math.random() * 9000),
      customerName: currentUser?.name || 'Solicitante Particular',
      customerAddress: `${pickup} ➔ ${dropoff}`,
      establishmentId: 'particular',
      establishmentName: `Entrega Particular (${vehicle})`,
      city,
      items: [{ name: itemDesc, qty: 1, price: total }],
      total,
      deliveryFee: total,
      paymentMethod: 'Pix',
      status: 'ready',
      courierName: null,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setOrders([newOrder, ...orders]);
    alert(`Chamado Particular #${newOrder.id} enviado aos entregadores de ${city}!`);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: newStatus,
              courierName: newStatus === 'picked_up' ? 'Rafael Mendes (Honda CG 160)' : o.courierName
            }
          : o
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pb-20 md:pb-10">
      <Header
        activePortal={activePortal}
        setActivePortal={setActivePortal}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
        onOpenParticular={() => setIsParticularOpen(true)}
      />

      <main>
        {activePortal === 'customer' && (
          <CustomerHome
            establishments={establishments}
            selectedCity={selectedCity}
            searchQuery={searchQuery}
            onAddToCart={handleAddToCart}
            onOpenParticular={() => setIsParticularOpen(true)}
            orders={orders}
          />
        )}

        {activePortal === 'merchant' && (
          <MerchantDashboard
            establishments={establishments}
            setEstablishments={setEstablishments}
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        )}

        {activePortal === 'courier' && (
          <CourierDashboard
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onTriggerEmergency={() => setActivePortal('support')}
          />
        )}

        {activePortal === 'admin' && (
          <AdminDashboard
            establishments={establishments}
            couriers={couriers}
            setCouriers={setCouriers}
            orders={orders}
            cities={cities}
            setCities={setCities}
          />
        )}

        {activePortal === 'support' && (
          <SupportCenter
            orders={orders}
            tickets={tickets}
            setTickets={setTickets}
          />
        )}

        {activePortal === 'profiles' && (
          <ProfilesView
            establishments={establishments}
            couriers={couriers}
          />
        )}
      </main>

      {/* Botão Flutuante ZERO ASSISTENTE IA */}
      {activePortal !== 'support' && (
        <button
          onClick={() => setActivePortal('support')}
          className="fixed bottom-20 md:bottom-6 right-5 z-30 flex items-center gap-2 bg-[#E50914] hover:bg-[#FF3030] text-white px-4 py-3 rounded-full shadow-2xl shadow-[#E50914]/40 font-bold text-xs transition-transform hover:scale-105"
        >
          <Headphones className="w-4 h-4" /> ZERO IA 24h
        </button>
      )}

      {/* Barra de Navegação Inferior Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#141414]/95 backdrop-blur border-t border-[#27272A] grid grid-cols-4 py-2 text-[11px]">
        <button
          onClick={() => setActivePortal('customer')}
          className={`flex flex-col items-center gap-1 ${activePortal === 'customer' ? 'text-[#E50914] font-bold' : 'text-[#A1A1AA]'}`}
        >
          <Store className="w-4 h-4" /> Lojas
        </button>
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center gap-1 text-[#A1A1AA]"
        >
          <ShoppingBag className="w-4 h-4" /> Sacola ({cart.length})
        </button>
        <button
          onClick={() => setActivePortal('support')}
          className={`flex flex-col items-center gap-1 ${activePortal === 'support' ? 'text-[#E50914] font-bold' : 'text-[#A1A1AA]'}`}
        >
          <Headphones className="w-4 h-4" /> Suporte IA
        </button>
        <button
          onClick={() => setActivePortal('profiles')}
          className={`flex flex-col items-center gap-1 ${activePortal === 'profiles' ? 'text-[#E50914] font-bold' : 'text-[#A1A1AA]'}`}
        >
          <User className="w-4 h-4" /> Perfil
        </button>
      </nav>

      {/* Modais */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onPlaceOrder={handlePlaceOrder}
      />

      <ParticularDeliveryModal
        isOpen={isParticularOpen}
        onClose={() => setIsParticularOpen(false)}
        onCreateParticular={handleCreateParticular}
      />

      <AuthModal
        isOpen={authModal.open}
        mode={authModal.mode}
        onClose={() => setAuthModal({ ...authModal, open: false })}
        onAuthSuccess={(user) => setCurrentUser(user)}
      />
    </div>
  );
}
