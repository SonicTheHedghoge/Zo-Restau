import { Category, MenuItem, Feature, Offer } from './types';
import { 
  UtensilsCrossed, 
  Clock, 
  Music, 
  Users, 
  Salad,
  Flame
} from 'lucide-react';

export const PHONE_NUMBER = "94 868 000";
export const ADDRESS = "Rue Salah ben Youssef, Djerba, Tunisie";
export const GOOGLE_MAPS_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.498875501344!2d10.8576!3d33.8075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDQ4JzI3LjAiTiAxMMKwNTEnMjcuNCJF!5e0!3m2!1sen!2stn!4v1620000000000!5m2!1sen!2stn"; 

export const NAV_LINKS = [
  { name: 'Accueil', href: '#home' },
  { name: 'Spécialités', href: '#menu' },
  { name: 'Offres', href: '#offers' },
  { name: 'À Propos', href: '#features' },
  { name: 'Contact', href: '#contact' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Le Makloub Spécial',
    description: 'Pâte artisanale, escalope marinée, fromage fondant et légumes frais.',
    category: Category.ORIENTAL,
    image: 'https://picsum.photos/seed/makloub1/600/400',
    popular: true
  },
  {
    id: '2',
    name: 'Burger Zo Supreme',
    description: 'Double steak haché, cheddar, sauce maison, oignons caramélisés.',
    category: Category.FAST_FOOD,
    image: 'https://picsum.photos/seed/burger2/600/400',
    popular: true
  },
  {
    id: '3',
    name: 'Pizza Fruits de Mer',
    description: 'Tomate fraîche, mozzarella, crevettes, calamars, thon.',
    category: Category.SEAFOOD,
    image: 'https://picsum.photos/seed/pizza3/600/400',
    popular: false
  },
  {
    id: '4',
    name: 'Sandwich Kaftaji',
    description: 'Le classique tunisien revisité avec une touche moderne.',
    category: Category.FAST_FOOD,
    image: 'https://picsum.photos/seed/sand4/600/400',
    popular: false
  },
  {
    id: '5',
    name: 'Plateau Royal',
    description: 'Assortiment de poissons grillés et fruits de mer de la pêche du jour.',
    category: Category.SEAFOOD,
    image: 'https://picsum.photos/seed/fish5/600/400',
    popular: true
  },
  {
    id: '6',
    name: 'Délices Orientaux',
    description: 'Assiette variée de spécialités locales et grillades.',
    category: Category.ORIENTAL,
    image: 'https://picsum.photos/seed/orient6/600/400',
    popular: false
  },
  {
    id: '7',
    name: 'Frites Croustillantes',
    description: 'Pommes de terre fraîches, double cuisson.',
    category: Category.FAST_FOOD,
    image: 'https://picsum.photos/seed/fries7/600/400',
    popular: false
  },
  {
    id: '8',
    name: 'Desserts Gourmands',
    description: 'Tiramisu, Cheesecake ou Salade de fruits frais.',
    category: Category.SWEET,
    image: 'https://picsum.photos/seed/dessert8/600/400',
    popular: false
  }
];

export const FEATURES: Feature[] = [
  {
    id: 1,
    title: 'Produits Frais',
    description: 'Ingrédients sélectionnés chaque matin au marché local.',
    icon: Salad
  },
  {
    id: 2,
    title: 'Service Rapide',
    description: 'Votre repas chaud et prêt en un temps record.',
    icon: Clock
  },
  {
    id: 3,
    title: 'Ambiance',
    description: 'Un cadre convivial et musical pour vos sorties.',
    icon: Music
  },
  {
    id: 4,
    title: 'Convivialité',
    description: 'Idéal pour les repas en famille ou entre amis.',
    icon: Users
  },
  {
    id: 5,
    title: 'Large Choix',
    description: 'Du fast-food aux plats gastronomiques orientaux.',
    icon: UtensilsCrossed
  },
  {
    id: 6,
    title: 'Goût Unique',
    description: 'Des recettes secrètes qui font la différence.',
    icon: Flame
  }
];

export const OFFERS: Offer[] = [
  {
    id: 1,
    discount: '10%',
    condition: 'Pour toute consommation > 50 DT',
    codeName: 'BinYdik'
  },
  {
    id: 2,
    discount: '20%',
    condition: 'Pour toute consommation > 100 DT',
    codeName: 'BinYdik'
  }
];