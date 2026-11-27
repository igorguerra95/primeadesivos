import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, ShoppingBag, MapPin, User, MessageSquare } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export const ProductDetailModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart, setIsCartOpen } = useStore();
  const [qty, setQty] = useState(1);

  if (!selectedProduct) return null;

  const handleAddAndClose = () => {
    addToCart(selectedProduct, qty);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Olá, Prime Adesivos! Gostaria de informações sobre o produto: *${selectedProduct.name}* (SKU: ${selectedProduct.sku}) no valor de R$ ${selectedProduct.price.toFixed(2)} / ${selectedProduct.unit}.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#09090B] border border-white/15 rounded-xl shadow-2xl overflow-hidden my-8 max-h-[92vh] flex flex-col">
        {/* Top Bar */}
        <div className="p-4 sm:p-5 bg-[#121216] border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="text-[#F97316] font-semibold">
              {selectedProduct.isClientProduct ? 'Anúncio de Cliente' : 'Linha Prime Adesivos'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{selectedProduct.sku}</span>
          </div>

          <button
            onClick={() => setSelectedProduct(null)}
            className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="Fechar ficha técnica"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Grid */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left: Gallery & Client Details */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#121216] aspect-[4/3]">
              <ResilientImage
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-xs text-zinc-400 flex items-center justify-between px-1">
              <span>Disponibilidade</span>
              <span className="font-mono text-zinc-200 tabular-nums">
                {selectedProduct.inStock
                  ? `${selectedProduct.stockQty} ${selectedProduct.unit}`
                  : 'Sob encomenda'}
              </span>
            </div>

            {selectedProduct.isClientProduct && selectedProduct.clientInfo && (
              <div className="p-4 rounded-xl bg-[#121216] border border-white/10 text-xs space-y-2">
                <p className="text-[#F97316] font-semibold flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  Anunciante Verificado
                </p>
                <p className="text-white font-medium">{selectedProduct.clientInfo.clientName}</p>
                <p className="text-zinc-400">{selectedProduct.clientInfo.clientType}</p>
                <p className="text-zinc-300 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F97316]" />
                  Retirada: {selectedProduct.clientInfo.neighborhood}, Belém - PA
                </p>
                {selectedProduct.clientInfo.lotReason && (
                  <p className="text-zinc-400 pt-2 border-t border-white/5">
                    {selectedProduct.clientInfo.lotReason}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase & Spec Module */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#F97316]">{selectedProduct.brand}</p>
                <h2 className="font-display text-2xl sm:text-3xl text-white font-bold mt-1 leading-tight">
                  {selectedProduct.name}
                </h2>
              </div>

              <div className="p-4 rounded-xl bg-[#121216] border border-white/10 flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-zinc-400 block">Valor para cotação</span>
                  <span className="font-mono text-3xl font-bold text-white tabular-nums">
                    R$ {selectedProduct.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <span className="text-xs text-zinc-400">por {selectedProduct.unit}</span>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-zinc-300 mb-1.5">Descrição Técnica</h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>

              {selectedProduct.technicalSpecs && selectedProduct.technicalSpecs.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-[#F97316] mb-2">
                    Ficha de Especificações
                  </h4>
                  <div className="rounded-lg border border-white/10 overflow-hidden divide-y divide-white/5 text-xs">
                    {selectedProduct.technicalSpecs.map((spec, i) => (
                      <div key={i} className="flex justify-between gap-4 py-2.5 px-3.5 bg-[#121216]">
                        <span className="text-zinc-400">{spec.label}</span>
                        <span className="text-zinc-100 font-medium text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-white/15 rounded-lg bg-[#121216] px-1.5 py-1">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-8 h-8 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                    aria-label="Diminuir quantidade"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-mono font-bold text-white text-sm tabular-nums">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-8 h-8 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                    aria-label="Aumentar quantidade"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddAndClose}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#FB923C] text-[#09090B] font-bold text-xs sm:text-sm py-3.5 px-6 rounded-lg transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 stroke-[2.25]" />
                  <span>Adicionar à Cotação</span>
                </button>
              </div>

              <a
                href={`https://wa.me/5500000000000?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#121216] hover:bg-[#18181D] border border-white/15 text-zinc-200 font-medium text-xs py-3 rounded-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#F97316]" />
                <span>Tirar dúvidas sobre aplicação no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
