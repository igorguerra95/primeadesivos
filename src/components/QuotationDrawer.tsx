import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Trash2, ShoppingBag, Send } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export const QuotationDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartTotal,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [environmentDetails, setEnvironmentDetails] = useState('');
  const [notes, setNotes] = useState('');

  if (!isCartOpen) return null;

  const handleSendQuoteWhatsApp = () => {
    if (cart.length === 0) return;

    const itemsText = cart
      .map(
        (item, index) =>
          `${index + 1}. *${item.product.name}*\n   Qtd: ${item.quantity} ${item.product.unit} | R$ ${(
            item.product.price * item.quantity
          )
            .toFixed(2)
            .replace('.', ',')} (${item.product.isClientProduct ? 'Lote de Cliente' : 'Prime Adesivos'})`
      )
      .join('\n\n');

    const fullMessage =
      `*SOLICITAÇÃO DE COTAÇÃO — PRIME ADESIVOS*\n\n` +
      `*Cliente / Arquiteto:* ${customerName.trim() || 'Não informado'}\n` +
      `*WhatsApp:* ${customerPhone.trim() || 'Não informado'}\n` +
      `*Ambiente / Projeto:* ${environmentDetails.trim() || 'Não informado'}\n\n` +
      `*ITENS SELECIONADOS:*\n${itemsText}\n\n` +
      `*ESTIMATIVA TOTAL:* R$ ${cartTotal.toFixed(2).replace('.', ',')}\n\n` +
      (notes.trim() ? `*Observações:* ${notes.trim()}\n\n` : '') +
      `Gostaria de confirmar disponibilidade em estoque e agendar visita técnica ou retirada.`;

    const encoded = encodeURIComponent(fullMessage);
    window.open(`https://wa.me/5500000000000?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#09090B] border-l border-white/15 shadow-2xl flex flex-col">
          <div className="p-5 bg-[#121216] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#F97316]" />
              <h3 className="font-display text-lg font-bold text-white">Lista de Cotação</h3>
              <span className="font-mono text-xs text-[#F97316] tabular-nums">
                ({cart.length})
              </span>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 cursor-pointer"
              aria-label="Fechar cotação"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-zinc-400">
                <ShoppingBag className="w-12 h-12 text-[#F97316]/40 mb-3" />
                <h4 className="font-display text-lg text-white font-semibold mb-1">
                  Lista de cotação vazia
                </h4>
                <p className="text-xs max-w-xs mb-6">
                  Selecione revestimentos de envelopamento, películas arquitetônicas, vinis
                  decorativos ou PPF de bancadas no catálogo.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 rounded-lg bg-[#F97316] text-[#09090B] font-bold text-xs cursor-pointer"
                >
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-[#121216] border border-white/10 rounded-xl p-3 flex gap-3 items-center justify-between"
                    >
                      <ResilientImage
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-lg object-cover border border-white/10 shrink-0"
                      />

                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] text-[#F97316] font-medium block truncate">
                          {item.product.brand}
                        </span>
                        <h5 className="text-xs font-semibold text-white truncate">
                          {item.product.name}
                        </h5>
                        <p className="font-mono text-[11px] text-zinc-300 mt-0.5 tabular-nums">
                          R$ {item.product.price.toFixed(2).replace('.', ',')} / {item.product.unit}
                        </p>

                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateCartQty(item.product.id, -1)}
                            className="w-6 h-6 rounded bg-[#09090B] border border-white/15 text-zinc-300 hover:text-white flex items-center justify-center text-xs cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-mono text-xs font-semibold text-white px-1 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQty(item.product.id, 1)}
                            className="w-6 h-6 rounded bg-[#09090B] border border-white/15 text-zinc-300 hover:text-white flex items-center justify-center text-xs cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-mono text-xs font-bold text-white block tabular-nums">
                          R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-zinc-400 hover:text-rose-400 p-1 mt-2 inline-block cursor-pointer"
                          title="Remover"
                          aria-label="Remover item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-[#121216] border border-[#F97316]/30 flex justify-between items-baseline">
                  <span className="text-xs font-medium text-zinc-300">Subtotal estimado</span>
                  <span className="font-mono text-2xl font-bold text-white tabular-nums">
                    R$ {cartTotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  <span className="text-xs font-semibold text-[#F97316] block">
                    Dados para Orçamento
                  </span>

                  <input
                    type="text"
                    placeholder="Seu Nome ou Escritório de Arquitetura"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#121216] border border-white/10 rounded-lg py-2 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />

                  <input
                    type="text"
                    placeholder="Seu WhatsApp"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-[#121216] border border-white/10 rounded-lg py-2 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />

                  <input
                    type="text"
                    placeholder="Ambiente (cozinha, sacada, mesa, escritório...)"
                    value={environmentDetails}
                    onChange={(e) => setEnvironmentDetails(e.target.value)}
                    className="w-full bg-[#121216] border border-white/10 rounded-lg py-2 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />

                  <textarea
                    rows={2}
                    placeholder="Observações (instalação no local ou retirada do material)..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#121216] border border-white/10 rounded-lg py-2 px-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />
                </div>
              </>
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-5 bg-[#121216] border-t border-white/10 space-y-2.5">
              <button
                onClick={handleSendQuoteWhatsApp}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#FB923C] text-[#09090B] font-bold text-xs sm:text-sm py-3.5 px-4 rounded-lg transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Cotação pelo WhatsApp</span>
              </button>

              <button
                onClick={clearCart}
                className="w-full text-center text-xs text-zinc-400 hover:text-rose-400 transition-colors py-1 cursor-pointer"
              >
                Esvaziar lista
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
