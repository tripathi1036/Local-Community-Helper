export const CATEGORIES = [
  { key: 'PLUMBER', label: 'Plumbers', icon: '🔧' },
  { key: 'ELECTRICIAN', label: 'Electricians', icon: '⚡' },
  { key: 'COOK', label: 'Cooks', icon: '🍳' },
  { key: 'CARPENTER', label: 'Carpenters', icon: '🪚' },
  { key: 'CLEANER', label: 'Cleaners', icon: '🧹' }
] as const;

export interface HelperService {
  id: number;
  title: string;
  description: string;
  category: string;
  location: string;
  price: number;
  rating: number;
  reviewCount?: number;
  vendorName: string;
  available: boolean;
}
export interface ServiceFilters { category?: string; location?: string; q?: string; }
