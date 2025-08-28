'use client';

import { useState } from 'react';
import { ProductCard } from '../catalogue/ProductCard';

const categories = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Office'];
const projects = [
  {
    id: '1',
    name: 'Modern Living Room',
    category: 'Living Room',
    subcategory: 'Living Room Set',
    description: 'A modern living room with a neutral color palette and sleek furniture.',
    price: 1000,
    rating: 4.5,
    image: '/banner.jpg',
    colors: ['#2d3748', '#4a5568', '#718096'],
    materials: ['leather', 'wood', 'metal'],
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Cozy Bedroom',
    category: 'Bedroom',
    subcategory: 'Bedroom Set',
    description: 'A cozy bedroom with soft textiles and warm lighting.',
    price: 2000,
    rating: 4.8,
    image: '/banner.jpg',
    colors: ['#f7fafc', '#e2e8f0', '#cbd5e0'],
    materials: ['fabric', 'wood'],
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Contemporary Kitchen',
    category: 'Kitchen',
    subcategory: 'Kitchen Set',
    description: 'A contemporary kitchen with modern appliances and a large island.',
    price: 3000,
    rating: 4.7,
    image: '/banner.jpg',
    colors: ['#ffffff', '#e2e8f0'],
    materials: ['wood', 'metal', 'glass'],
    inStock: true,
    featured: true
  },
  {
    id: '4',
    name: 'Luxury Bathroom',
    category: 'Bathroom',
    subcategory: 'Bathroom Set',
    description: 'A luxury bathroom with a spa-like feel and high-end fixtures.',
    price: 4000,
    rating: 4.9,
    image: '/banner.jpg',
    colors: ['#ffffff', '#e2e8f0', '#90cdf4'],
    materials: ['ceramic', 'glass', 'metal'],
    inStock: true,
    featured: true
  },
  {
    id: '5',
    name: 'Home Office',
    category: 'Office',
    subcategory: 'Office Set',
    description: 'A home office with a desk and comfortable seating.',
    price: 5000,
    rating: 4.6,
    image: '/banner.jpg',
    colors: ['#1a202c', '#2d3748', '#4a5568'],
    materials: ['wood', 'metal'],
    inStock: true,
    featured: true
  },
  {
    id: '6',
    name: 'Minimalist Living Space',
    category: 'Living Room',
    subcategory: 'Minimalist Set',
    description: 'A minimalist living space with simple furniture and a neutral color palette.',
    price: 6000,
    rating: 4.7,
    image: '/banner.jpg',
    colors: ['#f7fafc', '#e2e8f0', '#cbd5e0'],
    materials: ['wood', 'fabric'],
    inStock: true,
    featured: true
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 p-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What’s the best that could happen?</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Browse our recent projects for inspiration
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full ${
                activeCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProductCard key={project.id} product={project} 
              />
            ))}
          </div>
        </div>

        <div className="flex justify-center pt-2 mt-12">
            <button
              type="submit"
              className="py-2 px-6 hover:text-amber-700 hover:border-amber-700 border-2 hover:bg-gray-50 cursor-pointer bg-amber-700 text-white transition-colors disabled:opacity-50"
            >
              View All Projects
            </button>
          </div>
      </div>
    </section>
  );
}