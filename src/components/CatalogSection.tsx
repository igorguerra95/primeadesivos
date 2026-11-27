import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  Search,
  ShoppingBag,
  Eye,
  Trash2,
  PlusCircle,
  SlidersHorizontal,
  X,
  Layers,
} from 'lucide-react';
import { ProductCategory } from '../types';
import { ResilientImage } from './ResilientImage';

const CATEGORIES: { label: string; value: ProductCategory }[] = [
  { label: 'Todos', value: 'todos' },
  { label: 'Envelopamento', value: 'envelopamento' },
  { label: 'Películas', value: 'peliculas' },
  { label: 'Decorativo', value: 'decorativo' },
  { label: 'PPF Superfícies', value: 'ppf' },
  { label: 'Bobinas de Clientes', value: 'bobinas_clientes' },
];

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  todos: 'Geral',
  envelopamento: 'Envelopamento',
  peliculas: 'Películas',
  decorativo: 'Decorativo',
  ppf: 'PPF Superfícies',
  bobinas_clientes: 'Lote de Cliente',
};

export const CatalogSection: React.FC = () => {
  const {
    products,
    activeCategory,
    setActiveCategory,
    searchTerm,
    setSearchTerm,
    onlyClientProducts,
    setOnlyClientProducts,
    sortBy,
    setSortBy,
    addToCart,
    setSelectedProduct,
    setIsClientModalOpen,
    deleteProduct,
  } = useStore();

  const filteredProducts = products.filter((product) => {
    if (activeCategory !== 'todos' && product.category !== activeCategory) {
      return false;
    }
    if (onlyClientProducts && !product.isClientProduct) {
      return false;
    }
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchName = product.name.toLowerCase().includes(term);
      const matchBrand = product.brand.toLowerCase().includes(term);
      const matchDesc = product.description.toLowerCase().includes(term);
      const matchClient = product.clientInfo?.clientName.toLowerCase().includes(term);
      const matchNeighborhood = product.clientInfo?.neighborhood.toLowerCase().includes(term);
      return matchName || matchBrand || matchDesc || matchClient || matchNeighborhood;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'newest')
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return 0;
  });

  const clientProductsCount = products.filter((p) => p.isClientProduct).length;

  return (
    <section id="catalogo" className="py-20 px-4 md:px-8 bg-[#09090B] border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#F97316] mb-2">
              Catálogo Técnico para Interiores
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-white font-bold tracking-tight">
              Envelopamento, Películas, Decorativo e PPF
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-2">
              Revestimentos arquitetônicos por metro linear, m² ou bobina fechada para móveis,
              vidros, paredes e bancadas — além das oportunidades cadastradas por clientes e
              arquitetos.
            </p>
          </div>

          <button
            onClick={() => setIsClientModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 bg-[#121216] hover:bg-[#18181D] border border-[#F97316]/50 text-[#FDBA74] text-xs font-semibold px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4 text-[#F97316]" />
            <span>Cadastrar Produto no Catálogo</span>
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeCategory === cat.value
                  ? 'bg-[#F97316] text-[#09090B]'
                  : 'bg-[#121216] text-zinc-300 hover:text-white border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="bg-[#121216] border border-white/10 rounded-xl p-4 mb-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Buscar por mármore, carvalho, jateada, PPF bancada, móveis, bairro..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#09090B] border border-white/10 rounded-lg py-2.5 pl-10 pr-9 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-3 text-zinc-400 hover:text-white"
                aria-label="Limpar busca"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setOnlyClientProducts(!onlyClientProducts)}
              className={`px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                onlyClientProducts
                  ? 'bg-[#F97316] text-[#09090B]'
                  : 'bg-[#09090B] text-zinc-300 border border-white/10 hover:border-[#F97316]/60'
              }`}
            >
              Somente Anúncios de Clientes ({clientProductsCount})
            </button>

            <div className="flex items-center gap-2 bg-[#09090B] border border-white/10 px-3 py-2 rounded-lg text-xs text-zinc-300">
              <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-transparent text-white focus:outline-none cursor-pointer"
                aria-label="Ordenar catálogo"
              >
                <option value="relevance" className="bg-[#09090B]">
                  Relevância
                </option>
                <option value="price_asc" className="bg-[#09090B]">
                  Menor Preço
                </option>
                <option value="price_desc" className="bg-[#09090B]">
                  Maior Preço
                </option>
                <option value="newest" className="bg-[#09090B]">
                  Mais Recentes
                </option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-zinc-400 mb-6">
          <span className="tabular-nums">
            Exibindo <strong className="text-white">{sortedProducts.length}</strong> produtos
          </span>
          {(onlyClientProducts || activeCategory !== 'todos' || searchTerm) && (
            <button
              onClick={() => {
                setOnlyClientProducts(false);
                setActiveCategory('todos');
                setSearchTerm('');
              }}
              className="text-[#F97316] hover:underline cursor-pointer"
            >
              Limpar filtros
            </button>
          )}
        </div>

        {sortedProducts.length === 0 ? (
          <div className="bg-[#121216] rounded-xl border border-white/10 p-12 text-center max-w-lg mx-auto my-8">
            <Layers className="w-10 h-10 text-[#F97316] mx-auto mb-3 opacity-80" />
            <h3 className="font-display text-xl text-white font-semibold mb-2">
              Nenhum material encontrado
            </h3>
            <p className="text-xs text-zinc-400 mb-6">
              Ajuste os filtros de busca ou cadastre um novo material diretamente no Setor do
              Cliente.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setOnlyClientProducts(false);
                  setActiveCategory('todos');
                  setSearchTerm('');
                }}
                className="px-4 py-2.5 rounded-lg border border-white/15 text-xs text-white hover:bg-white/5 cursor-pointer"
              >
                Resetar Filtros
              </button>
              <button
                onClick={() => setIsClientModalOpen(true)}
                className="px-5 py-2.5 rounded-lg bg-[#F97316] text-[#09090B] font-bold text-xs cursor-pointer"
              >
                Cadastrar Produto
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => (
              <article
                key={product.id}
                className="card-prime rounded-xl overflow-hidden flex flex-col justify-between group"
              >
                <div
                  onClick={() => setSelectedProduct(product)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181D] cursor-pointer"
                >
                  <ResilientImage
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />

                  {product.isClientProduct && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Remover o anúncio "${product.name}"?`)) {
                          deleteProduct(product.id);
                        }
                      }}
                      className="absolute top-3 right-3 p-2 rounded-lg bg-[#09090B]/80 hover:bg-rose-600 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                      title="Excluir anúncio"
                      aria-label="Excluir anúncio"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-zinc-400 mb-1.5">
                      <span className="truncate">
                        <span className="text-[#F97316] font-semibold">
                          {CATEGORY_LABELS[product.category]}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{product.brand}</span>
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500 shrink-0">
                        {product.sku}
                      </span>
                    </div>

                    <h3
                      onClick={() => setSelectedProduct(product)}
                      className="font-display text-base font-semibold text-white leading-snug line-clamp-2 hover:text-[#F97316] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </h3>

                    <p className="text-zinc-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {product.isClientProduct && product.clientInfo && (
                      <p className="text-[11px] text-[#FDBA74] mt-2.5 truncate">
                        Anúncio de Cliente · {product.clientInfo.clientName} (
                        {product.clientInfo.neighborhood})
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10">
                    <div className="flex items-baseline justify-between mb-3.5">
                      <span className="font-mono text-lg font-bold text-white tabular-nums">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="text-xs text-zinc-400">por {product.unit}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#09090B] border border-white/15 text-zinc-200 hover:text-white hover:border-[#F97316]/60 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#F97316]" />
                        <span>Especificações</span>
                      </button>

                      <button
                        onClick={() => addToCart(product, 1)}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#F97316] hover:bg-[#FB923C] text-[#09090B] font-bold text-xs transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 stroke-[2.25]" />
                        <span>Cotar</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
