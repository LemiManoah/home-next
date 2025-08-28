export type Product = {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  colors: string[];
  materials: string[];
  inStock: boolean;
  featured: boolean;
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Modern Leather Sofa',
    category: 'Living Room',
    subcategory: 'Sofas',
    price: 1299,
    rating: 4.8,
    image: '/products/sofa-1.jpg',
    description: 'Luxurious leather sofa with modern design and premium comfort.',
    colors: ['black', 'brown', 'gray'],
    materials: ['leather', 'wood'],
    inStock: true,
    featured: true,
  },
  {
    id: '2',
    name: 'Wooden Dining Table',
    category: 'Dining',
    subcategory: 'Dining Tables',
    price: 899,
    rating: 4.6,
    image: '/products/table-1.jpg',
    description: 'Elegant wooden dining table that seats up to 6 people.',
    colors: ['brown', 'white'],
    materials: ['wood', 'metal'],
    inStock: true,
    featured: true,
  },
  // Add more products as needed
];

export const categories = [
  'Living Room',
  'Bedroom',
  'Dining',
  'Office',
  'Outdoor',
];

export const subcategories = {
  'Living Room': ['Sofas', 'Chairs', 'Coffee Tables', 'TV Stands'],
  'Bedroom': ['Beds', 'Dressers', 'Nightstands', 'Wardrobes'],
  'Dining': ['Dining Tables', 'Dining Chairs', 'Bar Stools', 'Buffets'],
  'Office': ['Desks', 'Office Chairs', 'Bookcases', 'Filing Cabinets'],
  'Outdoor': ['Patio Sets', 'Sun Loungers', 'Outdoor Dining', 'Hammocks'],
};

export const colors = [
  'black', 'white', 'gray', 'brown', 'beige', 'blue', 'green', 'red'
];

export const materials = [
  'wood', 'metal', 'glass', 'leather', 'fabric', 'plastic'
];

export const priceRanges = [
  { label: 'Under $100', min: 0, max: 100 },
  { label: '$100 - $500', min: 100, max: 500 },
  { label: '$500 - $1000', min: 500, max: 1000 },
  { label: 'Over $1000', min: 1000, max: Infinity },
];
