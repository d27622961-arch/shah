export type CategoryId =
  | 'all'
  | 'dresses'
  | 'sarees'
  | 'wedding'
  | 'abayas'
  | 'jewellery'
  | 'bangles'
  | 'beauty'
  | 'skincare'
  | 'handbags'
  | 'shoes'
  | 'accessories'
  | 'watches'
  | 'perfumes'
  | 'makeup'
  | 'hair-accessories'
  | 'home-living'
  | 'kids'
  | 'mens'
  | 'sale';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  material: string;
  price: number; // in PKR
  compareAtPrice?: number; // in PKR
  discountBadge?: string;
  tag?: string;
  shortDescription: string;
  fullDescription: string;
  details: string[];
  careOrIngredients: string;
  colors: ProductColor[];
  sizes: string[];
  sizeLabel: string;
  image: string;
  imageFocus?: 'top' | 'center';
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  isSpecialOffer?: boolean;
  rating: number;
  reviewCount: number;
  stock: number;
}

export interface CartItem {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface CustomerCheckoutInfo {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  paymentMethod: 'cod' | 'online';
  notes: string;
}

export interface PlacedOrder {
  orderNumber: string;
  createdAt: string;
  customer: CustomerCheckoutInfo;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  whatsappUrl: string;
  whatsappMessage: string;
}

export type AppView = 'home' | 'catalog' | 'product' | 'checkout' | 'confirmation';
