export enum ProductCategory {
  SUIT = 'Terno',
  DRESS = 'Vestido',
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // In Soles
  description: string;
  image: string;
  tags: string[]; // For AI context (e.g., "boda", "graduación", "noche")
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface CartItem extends Product {
  quantity: number;
}