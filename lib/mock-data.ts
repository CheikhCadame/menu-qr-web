import type { Restaurant, MenuCategory, MenuItem } from '@/types'

export const mockRestaurant: Restaurant = {
  id: 'demo_restaurant',
  slug: 'le-baobab',
  name: 'Restaurant Le Baobab',
  address: 'Avenue Léopold Sédar Senghor, Thiès',
  phone: '+221 77 123 45 67',
  googleReviewUrl: 'https://g.page/r/YOUR_GOOGLE_REVIEW_ID/review',
  primaryColor: '#D4A017',
  accentColor: '#1B5E20',
  isOpen: true,
  currency: 'FCFA',
  taxRate: 0.10,
  whatsappNumber: '221771234567',
}

export const mockCategories: MenuCategory[] = [
  { id: 'entrees',  name: 'Entrées',  nameWolof: 'Biir ak bëccëg', icon: '🥗', order: 0 },
  { id: 'plats',    name: 'Plats',    nameWolof: 'Lekk',           icon: '🍽️', order: 1 },
  { id: 'boissons', name: 'Boissons', nameWolof: 'Naan',           icon: '🥤', order: 2 },
  { id: 'desserts', name: 'Desserts', nameWolof: 'Sugu',           icon: '🍮', order: 3 },
]

export const mockMenuItems: MenuItem[] = [
  // Entrées
  {
    id: 'e1', name: 'Salade Composée', nameWolof: 'Salati',
    description: 'Salade fraîche, tomates, concombres, vinaigrette citron',
    price: 2500, categoryId: 'entrees',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
    allergens: ['gluten'], isAvailable: true, isPopular: false, preparationMinutes: 5,
    tags: ['vegan'],
  },
  {
    id: 'e2', name: 'Accras de Crevettes', nameWolof: 'Accra Jën',
    description: 'Beignets croustillants aux crevettes, sauce tartare maison',
    price: 3500, categoryId: 'entrees',
    imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600',
    allergens: ['fruits de mer', 'gluten', 'oeufs'], isAvailable: true, isPopular: true, preparationMinutes: 10,
    relatedItems: ['p1', 'b1'],
  },
  {
    id: 'e3', name: 'Soupe Kandia', nameWolof: 'Suppu Kañja',
    description: 'Soupe traditionnelle huile de palme, okra et poisson fumé',
    price: 3000, categoryId: 'entrees',
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600',
    allergens: ['poisson'], isAvailable: true, isPopular: true, preparationMinutes: 5,
  },
  // Plats
  {
    id: 'p1', name: 'Thiéboudienne', nameWolof: 'Ceebu Jën',
    description: 'Riz au poisson sénégalais, légumes mijotés sauce tomate. Le plat national !',
    price: 5000, categoryId: 'plats',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600',
    allergens: ['poisson'], isAvailable: true, isPopular: true, preparationMinutes: 20,
    tags: ['halal'], relatedItems: ['b1', 'b2'],
  },
  {
    id: 'p2', name: 'Yassa Poulet', nameWolof: 'Yàsa Ganaar',
    description: 'Poulet mariné citron-oignon braisé, servi avec riz blanc',
    price: 4500, categoryId: 'plats',
    imageUrl: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600',
    allergens: [], isAvailable: true, isPopular: true, preparationMinutes: 25,
    tags: ['halal'], relatedItems: ['b3'],
  },
  {
    id: 'p3', name: 'Mafé Bœuf', nameWolof: 'Mafé Nag',
    description: 'Ragout de bœuf à la pâte d\'arachide, riz ou couscous',
    price: 5500, categoryId: 'plats',
    imageUrl: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600',
    allergens: ['arachides'], isAvailable: true, isPopular: false, preparationMinutes: 30,
    tags: ['halal'],
  },
  {
    id: 'p4', name: 'Thiébou Yapp', nameWolof: 'Ceebu Yàpp',
    description: 'Riz à la viande de bœuf, légumes et sauce tomate épicée',
    price: 5000, categoryId: 'plats',
    imageUrl: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600',
    allergens: [], isAvailable: true, isPopular: false, preparationMinutes: 25,
    tags: ['halal'],
  },
  {
    id: 'p5', name: 'Poulet DG', nameWolof: 'Ganaar DG',
    description: 'Poulet sauté aux légumes et plantains frits, sauce épicée',
    price: 6000, categoryId: 'plats',
    imageUrl: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600',
    allergens: [], isAvailable: false, isPopular: true, preparationMinutes: 30,
    tags: ['spicy'],
  },
  // Boissons
  {
    id: 'b1', name: 'Bissap', nameWolof: 'Bisaab',
    description: 'Jus d\'hibiscus fraîchement préparé, sucré à la menthe',
    price: 1000, categoryId: 'boissons',
    imageUrl: 'https://images.unsplash.com/photo-1596803244618-8dea25989d73?w=600',
    allergens: [], isAvailable: true, isPopular: true, preparationMinutes: 2,
    tags: ['vegan'],
  },
  {
    id: 'b2', name: 'Bouye', nameWolof: 'Buy',
    description: 'Jus de baobab crémeux, riche en vitamine C',
    price: 1500, categoryId: 'boissons',
    imageUrl: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600',
    allergens: [], isAvailable: true, isPopular: true, preparationMinutes: 2,
    tags: ['vegan'],
  },
  {
    id: 'b3', name: 'Gingembre Frais', nameWolof: 'Ginnam',
    description: 'Jus de gingembre pressé, citron et miel',
    price: 1200, categoryId: 'boissons',
    imageUrl: 'https://images.unsplash.com/photo-1573062922644-8f8d9e1fa8cf?w=600',
    allergens: [], isAvailable: true, isPopular: false, preparationMinutes: 2,
  },
  {
    id: 'b4', name: 'Eau Minérale', nameWolof: 'Ndox',
    description: 'Eau fraîche 50cl ou 1,5L',
    price: 500, categoryId: 'boissons',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600',
    allergens: [], isAvailable: true, isPopular: false, preparationMinutes: 1,
  },
  // Desserts
  {
    id: 'd1', name: 'Thiakry', nameWolof: 'Caakri',
    description: 'Semoule de mil au yaourt, raisins secs et noix de coco',
    price: 1500, categoryId: 'desserts',
    imageUrl: 'https://images.unsplash.com/photo-1567327613485-fbc7bf196198?w=600',
    allergens: ['lait', 'gluten'], isAvailable: true, isPopular: true, preparationMinutes: 5,
  },
  {
    id: 'd2', name: 'Salade de Fruits', nameWolof: 'Salati Fruits',
    description: 'Assortiment de fruits tropicaux frais de saison',
    price: 2000, categoryId: 'desserts',
    imageUrl: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600',
    allergens: [], isAvailable: true, isPopular: false, preparationMinutes: 5,
    tags: ['vegan'],
  },
]
