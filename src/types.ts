export type ProductCategory = 'all' | 'monofloral' | 'hive' | 'sets';

export interface ProductVariant {
  id: string;
  label: string;
  weightGrams: number;
  priceEGP: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  origin: string;
  harvestSeason: string;
  image: string;
  imageAlt: string;
  shortDesc: string;
  fullDesc: string;
  flavorNotes: string[];
  labSpecs: {
    moisture: string;
    purity: string;
    colorGrade: string;
  };
  tag?: string;
  popularScore: number;
  variants: ProductVariant[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export type PaymentMethodId = 'cod' | 'wallet' | 'instapay' | 'card' | 'fawry';

export interface Governorate {
  id: string;
  name: string;
  shippingFee: number;
  etaDays: string;
}

export interface PaymentMethodInfo {
  id: PaymentMethodId;
  label: string;
  subtitle: string;
  extraFee: number;
  instructions: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: Array<{
    productName: string;
    variantLabel: string;
    quantity: number;
    unitPrice: number;
    image: string;
  }>;
  customer: {
    fullName: string;
    phone: string;
    email?: string;
    governorateName: string;
    address: string;
    notes?: string;
  };
  paymentMethod: PaymentMethodId;
  paymentLabel: string;
  paymentRef?: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  paymentFee: number;
  total: number;
  etaDays: string;
  status: string;
}
