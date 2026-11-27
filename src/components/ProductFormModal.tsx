import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, CheckCircle, AlertCircle, Image as ImageIcon, User, Tag } from 'lucide-react';
import { ProductCategory, ProductUnit, ClientType, MaterialCondition } from '../types';
import { PRESET_IMAGE_OPTIONS } from '../data/initialProducts';
import { ResilientImage } from './ResilientImage';

export const ProductFormModal: React.FC = () => {
  const { isClientModalOpen, setIsClientModalOpen, addProduct, setOnlyClientProducts } = useStore();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('envelopamento');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState<ProductUnit>('metro linear');
  const [stockQty, setStockQty] = useState('10');
  const [condition, setCondition] = useState<MaterialCondition>('Sobra de Bobina (Impecável)');
  const [clientType, setClientType] = useState<ClientType>('Arquiteto / Designer de Interiores');
  const [clientName, setClientName] = useState('');
  const [contactPhone, setContactPhone] = useState('(00) 00000-0000');
  const [neighborhood, setNeighborhood] = useState('Umarizal');
  const [lotReason, setLotReason] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGE_OPTIONS[0].url);
  const [customImageMode, setCustomImageMode] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isClientModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!name.trim()) {
      setErrorMessage('Informe o título do material ou bobina.');
      return;
    }
    const parsedPrice = parseFloat(price.replace(',', '.'));
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setErrorMessage('Informe um preço válido maior que zero.');
      return;
    }
    const parsedStock = parseInt(stockQty, 10);
    if (isNaN(parsedStock) || parsedStock <= 0) {
      setErrorMessage('Informe uma quantidade ou metragem válida.');
      return;
    }
    if (!clientName.trim()) {
      setErrorMessage('Informe seu nome ou nome do escritório anunciante.');
      return;
    }

    addProduct({
      name: name.trim(),
      category,
      brand: brand.trim() || 'Prime Partner',
      price: parsedPrice,
      unit,
      stockQty: parsedStock,
      inStock: true,
      description:
        description.trim() ||
        `Revestimento cadastrado no Setor do Cliente Prime Adesivos. Condição: ${condition}. Retirada em ${neighborhood}, Belém - PA.`,
      image: imageUrl.trim() || PRESET_IMAGE_OPTIONS[0].url,
      technicalSpecs: [
        { label: 'Condição da Bobina', value: condition },
        { label: 'Perfil do Anunciante', value: clientType },
        { label: 'Localização', value: `${neighborhood}, Belém - PA` },
        { label: 'Quantidade Disponível', value: `${parsedStock} ${unit}` },
        { label: 'Status', value: 'Publicado via Setor do Cliente' },
      ],
      isClientProduct: true,
      clientInfo: {
        clientName: clientName.trim(),
        clientType,
        contactPhone: contactPhone.trim(),
        neighborhood: neighborhood.trim(),
        city: 'Belém - PA',
        condition,
        lotReason: lotReason.trim() || 'Excedente de projeto de interiores armazenado em local climatizado.',
      },
    });

    setIsClientModalOpen(false);
    setOnlyClientProducts(true);

    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#09090B] border border-white/15 rounded-xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        <div className="p-6 bg-[#121216] border-b border-white/10 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-semibold text-[#F97316] mb-1">
              Setor do Cliente · Prime Adesivos
            </p>
            <h3 className="font-display text-2xl font-bold text-white">
              Cadastrar Revestimento, Película ou PPF de Interiores
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Publique sobras de bobina ou lotes fechados diretamente no catálogo oficial.
            </p>
          </div>

          <button
            onClick={() => setIsClientModalOpen(false)}
            className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 overflow-y-auto space-y-6 flex-1 text-zinc-200 text-xs sm:text-sm"
        >
          {errorMessage && (
            <div className="p-3.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-[#F97316] border-b border-white/10 pb-2 flex items-center gap-2">
              <Tag className="w-3.5 h-3.5" />
              Especificações do Material
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Título do Material / Lote *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Rolo 12m Envelopamento Carvalho Escuro para Móveis 1,22m"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Categoria *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProductCategory)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3 text-white focus:outline-none focus:border-[#F97316]"
                >
                  <option value="envelopamento">Envelopamento de Móveis & Portas</option>
                  <option value="peliculas">Películas Solares & Privacidade para Vidros</option>
                  <option value="decorativo">Vinil Decorativo para Paredes & Painéis</option>
                  <option value="ppf">PPF Proteção de Bancadas & Mesas</option>
                  <option value="bobinas_clientes">Sobras & Bobinas de Clientes</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Marca / Fabricante
                </label>
                <input
                  type="text"
                  placeholder="Ex: 3M Di-Noc, LG Hausys, Alltak Decor, SolarGard..."
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Preço (R$) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-zinc-400 font-mono text-xs">
                    R$
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="110,00"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 pl-9 pr-3 text-white font-mono placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Unidade *
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as ProductUnit)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3 text-white focus:outline-none focus:border-[#F97316]"
                >
                  <option value="metro linear">Metro Linear</option>
                  <option value="m²">m² (Metro quadrado)</option>
                  <option value="bobina (15m)">Bobina (15m)</option>
                  <option value="bobina (25m)">Bobina (25m)</option>
                  <option value="bobina (50m)">Bobina (50m)</option>
                  <option value="unidade">Unidade</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Quantidade Disponível *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={stockQty}
                  onChange={(e) => setStockQty(e.target.value)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3 text-white font-mono focus:outline-none focus:border-[#F97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Condição do Material *
                </label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as MaterialCondition)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3 text-white focus:outline-none focus:border-[#F97316]"
                >
                  <option value="Sobra de Bobina (Impecável)">Sobra de Bobina (Impecável)</option>
                  <option value="Bobina Lacrada">Bobina Lacrada na Caixa</option>
                  <option value="Rolo Fracionado">Rolo Fracionado</option>
                  <option value="Lote Promocional">Lote Promocional</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h4 className="text-xs font-semibold text-[#F97316] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                Imagem de Referência
              </h4>
              <button
                type="button"
                onClick={() => setCustomImageMode(!customImageMode)}
                className="text-xs text-zinc-400 hover:text-[#F97316] underline cursor-pointer"
              >
                {customImageMode ? 'Escolher da Galeria' : 'Inserir URL Externa'}
              </button>
            </div>

            {customImageMode ? (
              <input
                type="url"
                placeholder="https://..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#F97316]"
              />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {PRESET_IMAGE_OPTIONS.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setImageUrl(opt.url)}
                    className={`relative rounded-lg overflow-hidden border transition-colors p-1 text-left cursor-pointer ${
                      imageUrl === opt.url
                        ? 'border-[#F97316] bg-[#F97316]/10'
                        : 'border-white/10 hover:border-white/30 bg-[#121216]'
                    }`}
                  >
                    <ResilientImage
                      src={opt.url}
                      alt={opt.label}
                      className="w-full h-14 object-cover rounded"
                    />
                    <span className="text-[10px] text-zinc-300 block truncate mt-1">
                      {opt.label}
                    </span>
                    {imageUrl === opt.url && (
                      <span className="absolute top-2 right-2 bg-[#F97316] text-[#09090B] rounded-full p-0.5">
                        <CheckCircle className="w-3 h-3" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-[#F97316] border-b border-white/10 pb-2 flex items-center gap-2">
              <User className="w-3.5 h-3.5" />
              Dados do Anunciante
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Perfil *
                </label>
                <select
                  value={clientType}
                  onChange={(e) => setClientType(e.target.value as ClientType)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3 text-white focus:outline-none focus:border-[#F97316]"
                >
                  <option value="Arquiteto / Designer de Interiores">
                    Arquiteto / Designer de Interiores
                  </option>
                  <option value="Marcenaria / Móveis Planejados">
                    Marcenaria / Móveis Planejados
                  </option>
                  <option value="Aplicador Especializado">Aplicador Especializado</option>
                  <option value="Cliente Residencial / Comercial">
                    Cliente Residencial / Comercial
                  </option>
                  <option value="Distribuidor Parceiro">Distribuidor Parceiro</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Nome / Escritório *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Marina Costa Interiores"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  WhatsApp *
                </label>
                <input
                  type="text"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3.5 text-white font-mono focus:outline-none focus:border-[#F97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Bairro em Belém *
                </label>
                <input
                  type="text"
                  required
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3.5 text-white focus:outline-none focus:border-[#F97316]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Observação do Lote
                </label>
                <input
                  type="text"
                  placeholder="Ex: Sobra de projeto de cozinha planejada, bobina intacta sem vincos"
                  value={lotReason}
                  onChange={(e) => setLotReason(e.target.value)}
                  className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Descrição Técnica Adicional
              </label>
              <textarea
                rows={3}
                placeholder="Informe largura da bobina (1,22m), textura, resistência à umidade e superfícies recomendadas..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#121216] border border-white/15 rounded-lg py-2.5 px-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
            <span className="text-xs text-zinc-400">
              O anúncio entra imediatamente no catálogo da Prime Adesivos.
            </span>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsClientModalOpen(false)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-white/15 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#F97316] hover:bg-[#FB923C] text-[#09090B] font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                Publicar Material
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
