import React from 'react';
import { useStore } from '../context/StoreContext';
import { PlusCircle, ArrowRight, Check } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export const ClientSectorBanner: React.FC = () => {
  const {
    setIsClientModalOpen,
    products,
    setOnlyClientProducts,
    setActiveCategory,
    setSelectedProduct,
  } = useStore();

  const clientProducts = products.filter((p) => p.isClientProduct);

  const scrollToCatalogAndFilter = () => {
    setOnlyClientProducts(true);
    setActiveCategory('todos');
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="setor-cliente"
      className="py-20 px-4 md:px-8 bg-[#121216] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#F97316] mb-2">
              Setor Exclusivo do Cliente & Especificador
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-white font-bold tracking-tight text-balance">
              Anuncie Bobinas e Sobras de Projetos de Interiores
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
              Sobrou vinil arquitetônico, película de controle solar, revestimento decorativo ou PPF
              de bancada após a entrega de uma obra? Cadastre seu material gratuitamente para
              arquitetos, marceneiros e clientes em Belém.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => setIsClientModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#FB923C] text-[#09090B] font-bold text-sm px-6 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 stroke-[2.25]" />
              <span>Cadastrar Meu Material</span>
            </button>

            <button
              onClick={scrollToCatalogAndFilter}
              className="inline-flex items-center justify-center gap-2 bg-[#09090B] hover:bg-[#18181D] border border-white/15 text-zinc-200 text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="tabular-nums">Ver Lotes de Clientes ({clientProducts.length})</span>
              <ArrowRight className="w-4 h-4 text-[#F97316]" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#09090B] border border-white/10 p-6 rounded-xl">
            <span className="font-mono text-xs font-semibold text-[#F97316] block mb-2">
              01. Cadastro Técnico
            </span>
            <h3 className="font-display text-lg font-semibold text-white mb-2">
              Informe Metragem e Acabamento
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Preencha a linha (Envelopamento, Película, Decorativo ou PPF), largura do rolo,
              metragem disponível e preço por metro ou bobina.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-300 pt-3 border-t border-white/5">
              <Check className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Publicação imediata e gratuita</span>
            </div>
          </div>

          <div className="bg-[#09090B] border border-white/10 p-6 rounded-xl">
            <span className="font-mono text-xs font-semibold text-[#F97316] block mb-2">
              02. Conferência de Lote
            </span>
            <h3 className="font-display text-lg font-semibold text-white mb-2">
              Estado de Cola e Textura
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Todos os anúncios detalham armazenamento climatizado, largura útil e substratos
              indicados para total segurança do especificador.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-300 pt-3 border-t border-white/5">
              <Check className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Especificação técnica padronizada</span>
            </div>
          </div>

          <div className="bg-[#09090B] border border-white/10 p-6 rounded-xl">
            <span className="font-mono text-xs font-semibold text-[#F97316] block mb-2">
              03. Negociação Direta
            </span>
            <h3 className="font-display text-lg font-semibold text-white mb-2">
              Cotação e Retirada Rápida
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Seu material entra imediatamente na vitrine oficial da Prime Adesivos com contato
              direto entre escritórios de interiores, marcenarias e compradores.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-300 pt-3 border-t border-white/5">
              <Check className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Economia circular para obras limpas</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Últimas Bobinas e Lotes de Clientes
              </h3>
              <p className="text-xs text-zinc-400">
                Materiais cadastrados por arquitetos, marcenarias e clientes parceiros
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#F97316]">
              {clientProducts.length} anúncios ativos
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {clientProducts.slice(0, 3).map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedProduct(item)}
                className="card-prime rounded-xl p-4 flex flex-col justify-between cursor-pointer"
              >
                <div className="flex gap-3.5">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover border border-white/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#F97316] font-medium truncate">
                      {item.clientInfo?.condition || 'Lote de Cliente'} ·{' '}
                      {item.clientInfo?.neighborhood || 'Belém'}
                    </p>
                    <h4 className="text-sm font-semibold text-white line-clamp-2 leading-snug mt-0.5">
                      {item.name}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1 truncate">
                      Por {item.clientInfo?.clientName || 'Parceiro'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-baseline justify-between">
                  <span className="font-mono text-base font-bold text-white tabular-nums">
                    R$ {item.price.toFixed(2).replace('.', ',')}
                    <span className="text-xs font-sans font-normal text-zinc-400">
                      {' '}
                      / {item.unit}
                    </span>
                  </span>
                  <span className="text-xs font-medium text-[#F97316]">Ver ficha</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
