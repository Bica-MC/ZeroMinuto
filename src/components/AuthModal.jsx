import React, { useState } from 'react';
import { X, User, Store, Bike } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function AuthModal({ isOpen, mode, onClose, onAuthSuccess }) {
  const [authMode, setAuthMode] = useState(mode || 'register');
  const [role, setRole] = useState('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Guaíba');
  const [password, setPassword] = useState('');
  const [extraField, setExtraField] = useState(''); // CNPJ ou Placa/CNH
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSupabaseConfigured && supabase) {
        if (authMode === 'register') {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { full_name: name, phone, role, city, extra: extraField }
            }
          });
          if (error) throw error;
          if (data?.user) {
            await supabase.from('profiles').upsert({
              id: data.user.id,
              full_name: name,
              phone,
              role,
              city
            });
          }
        } else {
          const { error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) throw error;
        }
      }

      onAuthSuccess({
        name: name || email.split('@')[0],
        email,
        role,
        city
      });
      onClose();
    } catch (err) {
      alert('Erro de autenticação: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#141414] border border-[#27272A] rounded-3xl max-w-md w-full p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
          <h2 className="text-lg font-black">
            {authMode === 'login' ? 'Entrar no ZEROMINUTO' : 'Criar Conta ZEROMINUTO'}
          </h2>
          <button onClick={onClose} className="text-[#A1A1AA] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Seleção de Tipo de Usuário */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'customer', label: 'Cliente', icon: User },
            { id: 'establishment', label: 'Loja', icon: Store },
            { id: 'courier', label: 'Entregador', icon: Bike }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setRole(item.id)}
                className={`flex flex-col items-center gap-1 py-2.5 rounded-xl text-xs font-bold border ${
                  role === item.id
                    ? 'bg-[#E50914] border-[#E50914] text-white'
                    : 'bg-[#0A0A0A] border-[#27272A] text-[#A1A1AA]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {authMode === 'register' && (
            <>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={role === 'establishment' ? 'Nome Comercial da Loja' : 'Nome Completo'}
                className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(51) 99999-9999"
                  className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-sm"
                />
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3 py-2.5 text-sm"
                >
                  <option value="Guaíba">Guaíba - RS</option>
                  <option value="Eldorado do Sul">Eldorado do Sul - RS</option>
                </select>
              </div>
              {role !== 'customer' && (
                <input
                  type="text"
                  required
                  value={extraField}
                  onChange={(e) => setExtraField(e.target.value)}
                  placeholder={role === 'establishment' ? 'CNPJ ou CPF do responsável' : 'Modalidade (Moto/Carro/Bike) e Placa'}
                  className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-sm"
                />
              )}
            </>
          )}

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-sm"
          />

          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha segura"
            className="w-full bg-[#0A0A0A] border border-[#27272A] rounded-xl px-3.5 py-2.5 text-sm"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#E50914] hover:bg-[#FF3030] font-black text-sm text-white"
          >
            {loading ? 'Processando...' : authMode === 'login' ? 'Acessar Plataforma' : 'Concluir Cadastro'}
          </button>
        </form>

        <div className="text-center text-xs text-[#A1A1AA]">
          {authMode === 'login' ? (
            <>
              Não tem conta?{' '}
              <button onClick={() => setAuthMode('register')} className="text-[#E50914] font-bold">
                Cadastre-se agora
              </button>
            </>
          ) : (
            <>
              Já possui cadastro?{' '}
              <button onClick={() => setAuthMode('login')} className="text-[#E50914] font-bold">
                Fazer login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
