export type ProductCategory =
  | 'todos'
  | 'envelopamento'
  | 'peliculas'
  | 'decorativo'
  | 'ppf'
  | 'bobinas_clientes';

export type ProductUnit =
  | 'metro linear'
  | 'm²'
  | 'bobina (15m)'
  | 'bobina (25m)'
  | 'bobina (50m)'
  | 'unidade';

export type ClientType =
  | 'Arquiteto / Designer de Interiores'
  | 'Marcenaria / Móveis Planejados'
  | 'Aplicador Especializado'
  | 'Cliente Residencial / Comercial'
  | 'Distribuidor Parceiro';

export type MaterialCondition =
  | 'Bobina Lacrada'
  | 'Sobra de Bobina (Impecável)'
  | 'Lote Promocional'
  | 'Rolo Fracionado';

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface ClientInfo {
  clientName: string;
  clientType: ClientType;
  contactPhone: string;
  neighborhood: string;
  city: string;
  condition: MaterialCondition;
  lotReason?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  brand: string;
  sku: string;
  price: number;
  unit: ProductUnit;
  description: string;
  technicalSpecs: TechnicalSpec[];
  image: string;
  inStock: boolean;
  stockQty: number;
  featured?: boolean;
  isClientProduct?: boolean;
  clientInfo?: ClientInfo;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
