import React, { useState } from 'react';
import { Headphones, Send, AlertTriangle, ShieldCheck, Bot } from 'lucide-react';

export default function SupportCenter({ orders, tickets, setTickets }) {
  const [roleContext, setRoleContext] = useState('customer');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Olá! Sou o ZERO ASSISTENTE, a inteligência artificial 24h do ZEROMINUTO. Como posso ajudar você hoje em Guaíba ou Eldorado do Sul?'
    }
  ]);

  const quickPrompts = {
    customer: [
      'Meu pedido está atrasado',
      'Quero cancelar meu pedido',
      'O pedido veio errado'
    ],
    courier: [
      'Cliente não atende no endereço',
      'Estabelecimento está fechado',
      'Acidente ou emergência urgente'
    ],
    establishment: [
      'Entregador ainda não chegou',
      'Divergência no repasse financeiro',
      'Minha loja não aparece no mapa'
    ]
  };

  const handleSend = (customText) => {
    const query = customText || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user', text: query };
    let aiResponse = '';
    let priority = 'Média';

    const lower = query.toLowerCase();

    if (lower.includes('acidente') || lower.includes('emergência')) {
      priority = 'Crítica';
      aiResponse = '🚨 PRIORIDADE CRÍTICA ACIONADA: Sua segurança vem em primeiro lugar. Caso precise de socorro médico ou policial, ligue 192 (SAMU) ou 190. Já pausei sua rota automaticamente e encaminhei um atendente humano urgente.';
    } else if (lower.includes('atrasado') || lower.includes('demorando')) {
      priority = 'Alta';
      const activeOrder = orders[0];
      aiResponse = activeOrder
        ? `Consultei seu pedido #${activeOrder.id} (${activeOrder.establishmentName}). Status atual: "${activeOrder.status}". Já notifiquei o estabelecimento e o entregador ${activeOrder.courierName || 'designado'} para priorizar sua entrega. Protocolo aberto automaticamente.`
        : 'Não localizei pedidos atrasados ativos na sua conta no momento, mas abri um chamado de verificação.';
    } else if (lower.includes('cliente não atende')) {
      priority = 'Alta';
      aiResponse = 'Protocolo de espera iniciado (8 minutos). Por favor, realize 2 tentativas de ligação pelo chat do pedido e envie uma foto da fachada do endereço. Após esse prazo, a devolução remunerada será liberada.';
    } else {
      aiResponse = `Entendi sua solicitação ("${query}"). Consultei os registros autorizados do seu perfil (${roleContext}) e registrei uma ocorrência com acompanhamento em tempo real.`;
    }

    const newTicket = {
      id: 'SUP-' + Math.floor(1000 + Math.random() * 9000),
      userRole: roleContext,
      userName: 'Usuário Autenticado',
      orderId: orders[0]?.id || 'N/A',
      subject: query,
      priority,
      status: priority === 'Crítica' ? 'Encaminhado para atendimento humano' : 'Em análise pela IA',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      summary: aiResponse
    };

    setTickets([newTicket, ...tickets]);
    setMessages((prev) => [...prev, userMsg, { sender: 'ai', text: aiResponse }]);
    if (!customText) setInput('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Chat ZERO ASSISTENTE */}
      <div className="lg:col-span-2 bg-[#141414] border border-[#27272A] rounded-3xl flex flex-col h-[560px] overflow-hidden">
        <div className="p-4 border-b border-[#27272A] bg-[#0A0A0A] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E50914] flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-black">ZERO ASSISTENTE • Suporte IA 24h</h2>
              <span className="text-[11px] text-emerald-400">● Conectado aos pedidos e entregas</span>
            </div>
          </div>

          <select
            value={roleContext}
            onChange={(e) => setRoleContext(e.target.value)}
            className="bg-[#141414] border border-[#27272A] rounded-xl px-3 py-1.5 text-xs font-bold"
          >
            <option value="customer">Visão: Cliente</option>
            <option value="courier">Visão: Entregador</option>
            <option value="establishment">Visão: Estabelecimento</option>
          </select>
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
                  m.sender === 'user'
                    ? 'bg-[#E50914] text-white font-medium'
                    : 'bg-[#0A0A0A] border border-[#27272A] text-zinc-200'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Atalhos Rápidos */}
        <div className="px-4 py-2 border-t border-[#27272A] flex items-center gap-2 overflow-x-auto">
          {quickPrompts[roleContext].map((qp, i) => (
            <button
              key={i}
              onClick={() => handleSend(qp)}
              className="text-xs bg-[#0A0A0A] hover:bg-[#1C1C1F] border border-[#27272A] px-3 py-1.5 rounded-full whitespace-nowrap text-[#A1A1AA] hover:text-white"
            >
              {qp}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 bg-[#0A0A0A] border-t border-[#27272A] flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Descreva seu problema para o ZERO ASSISTENTE..."
            className="flex-1 bg-[#141414] border border-[#27272A] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914]"
          />
          <button
            type="submit"
            className="px-4 py-2.5 bg-[#E50914] hover:bg-[#FF3030] rounded-xl font-bold text-sm flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" /> Enviar
          </button>
        </form>
      </div>

      {/* Fila de Ocorrências & Protocolos */}
      <div className="bg-[#141414] border border-[#27272A] rounded-3xl p-5 space-y-4 overflow-y-auto max-h-[560px]">
        <h3 className="text-base font-black">Ocorrências & Protocolos</h3>
        <div className="space-y-3">
          {tickets.map((t) => (
            <div key={t.id} className="bg-[#0A0A0A] border border-[#27272A] p-3.5 rounded-2xl space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#E50914]">{t.id}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  t.priority === 'Crítica' ? 'bg-red-600 text-white' : 'bg-amber-500/20 text-amber-300'
                }`}>
                  Prioridade {t.priority}
                </span>
              </div>
              <div className="text-xs font-bold text-white">{t.subject}</div>
              <p className="text-[11px] text-[#A1A1AA]">{t.summary}</p>
              <div className="text-[10px] text-emerald-400 pt-1">{t.status} • {t.createdAt}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
