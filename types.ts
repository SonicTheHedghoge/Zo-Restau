import { LucideIcon } from 'lucide-react';

export enum Category {
  FAST_FOOD = 'Fast Food',
  ORIENTAL = 'Oriental',
  SEAFOOD = 'Fruits de Mer',
  SWEET = 'Sucré & Boissons'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price?: string;
  category: Category;
  image: string;
  popular?: boolean;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Offer {
  id: number;
  discount: string;
  condition: string;
  codeName: string;
}