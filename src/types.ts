export type NailShape = 'almond' | 'coffin' | 'square' | 'stiletto' | 'round';
export type NailLength = 'short' | 'medium' | 'long';
export type NailFinish = 'glossy' | 'matte' | 'glitter' | 'custom';
export type ProductCategory = 'everyday-soft' | 'bold-glam';

export interface Product {
  id: string;
  name: string;
  description: string;
  style: string;
  category: ProductCategory;
  price: number;
  image: string; // fallback svg/placeholder if none
  altText: string; // for high-quality SEO/a11y descriptions
  sizes: ('S' | 'M' | 'L')[];
  finishes: NailFinish[];
  bestseller?: boolean;
  isNew?: boolean;
  stockLimit?: number; // Urgency without dishonesty: if set, show 'Only X sets left'
}

export interface CartItem {
  id: string; // combo of productId + size
  product: Product;
  size: 'S' | 'M' | 'L';
  finish: NailFinish;
  quantity: number;
}

export interface CustomOrderState {
  shape: NailShape;
  length: NailLength;
  finish: NailFinish;
  colorDirection: string;
  notes: string;
  inspirationFile: File | null;
  inspirationPreview: string | null;
}
