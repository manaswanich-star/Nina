
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: '8-in-1 Multivitamin Bites',
    category: 'Daily Wellness',
    price: 26.97,
    image: 'https://picsum.photos/seed/dog1/400/400',
    rating: 4.8,
    reviews: 1240,
    description: 'Supports hip & joint, skin health, gut health, and immune system.'
  },
  {
    id: '2',
    name: 'Salmon Oil Skin & Coat',
    category: 'Skin & Coat',
    price: 24.99,
    image: 'https://picsum.photos/seed/dog2/400/400',
    rating: 4.9,
    reviews: 856,
    description: 'Pure Alaskan Salmon oil for a shiny, healthy coat and itch relief.'
  },
  {
    id: '3',
    name: 'Probiotic Soft Chews',
    category: 'Gut Health',
    price: 29.99,
    image: 'https://picsum.photos/seed/dog3/400/400',
    rating: 4.7,
    reviews: 2103,
    description: 'Advanced digestive support with 6 strains of live bacteria.'
  },
  {
    id: '4',
    name: 'Calming Hemp Treats',
    category: 'Behavior',
    price: 32.50,
    image: 'https://picsum.photos/seed/dog4/400/400',
    rating: 4.6,
    reviews: 540,
    description: 'Helps keep your furry friend calm during storms and travel.'
  },
  {
    id: '5',
    name: 'Mobility Plus Advanced',
    category: 'Hip & Joint',
    price: 34.97,
    image: 'https://picsum.photos/seed/dog5/400/400',
    rating: 4.9,
    reviews: 3200,
    description: 'Extra strength Glucosamine for senior dogs and active breeds.'
  },
  {
    id: '6',
    name: 'Oral Care Dental Sticks',
    category: 'Dental',
    price: 18.99,
    image: 'https://picsum.photos/seed/dog6/400/400',
    rating: 4.5,
    reviews: 980,
    description: 'Fights plaque and tartar while freshening breath naturally.'
  }
];

export const THEME = {
  primary: 'bg-[#1D4D4F]', // Dark teal-green inspired by Zesty Paws
  primaryText: 'text-[#1D4D4F]',
  accent: 'bg-[#5CB85C]', // Brighter green for CTAs
  accentHover: 'hover:bg-[#4CAE4C]',
  lightGreen: 'bg-[#F4F9F4]',
  border: 'border-[#1D4D4F]/10'
};
