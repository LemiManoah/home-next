'use client';

import { useState } from 'react';
import { categories, subcategories, colors, materials, priceRanges } from '@/lib/products';

type FilterState = {
  category: string;
  subcategory: string;
  selectedColors: string[];
  selectedMaterials: string[];
  priceRange: string;
  inStockOnly: boolean;
};

export function FilterBar() {
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    subcategory: '',
    selectedColors: [],
    selectedMaterials: [],
    priceRange: '',
    inStockOnly: false,
  });

  const handleCategoryChange = (category: string) => {
    setFilters(prev => ({
      ...prev,
      category,
      subcategory: '',
    }));
  };

  const handleColorToggle = (color: string) => {
    setFilters(prev => ({
      ...prev,
      selectedColors: prev.selectedColors.includes(color)
        ? prev.selectedColors.filter(c => c !== color)
        : [...prev.selectedColors, color],
    }));
  };

  const handleMaterialToggle = (material: string) => {
    setFilters(prev => ({
      ...prev,
      selectedMaterials: prev.selectedMaterials.includes(material)
        ? prev.selectedMaterials.filter(m => m !== material)
        : [...prev.selectedMaterials, material],
    }));
  };

  const handlePriceRangeChange = (range: string) => {
    setFilters(prev => ({
      ...prev,
      priceRange: range,
    }));
  };

  const handleStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({
      ...prev,
      inStockOnly: e.target.checked,
    }));
  };

  const resetFilters = () => {
    setFilters({
      category: '',
      subcategory: '',
      selectedColors: [],
      selectedMaterials: [],
      priceRange: '',
      inStockOnly: false,
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium text-gray-900">Filters</h2>
        <button
          onClick={resetFilters}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          Reset all
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Category</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center">
              <input
                id={`category-${category}`}
                name="category"
                type="radio"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                checked={filters.category === category}
                onChange={() => handleCategoryChange(category)}
              />
              <label htmlFor={`category-${category}`} className="ml-3 text-sm text-gray-600">
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Subcategory Filter */}
      {filters.category && (
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">Subcategory</h3>
          <div className="space-y-2">
            {subcategories[filters.category as keyof typeof subcategories]?.map((sub) => (
              <div key={sub} className="flex items-center">
                <input
                  id={`subcategory-${sub}`}
                  name="subcategory"
                  type="radio"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                  checked={filters.subcategory === sub}
                  onChange={() => setFilters(prev => ({ ...prev, subcategory: sub }))}
                />
                <label htmlFor={`subcategory-${sub}`} className="ml-3 text-sm text-gray-600">
                  {sub}
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Price Range Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Price Range</h3>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <div key={range.label} className="flex items-center">
              <input
                id={`price-${range.label}`}
                name="price-range"
                type="radio"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                checked={filters.priceRange === range.label}
                onChange={() => handlePriceRangeChange(range.label)}
              />
              <label htmlFor={`price-${range.label}`} className="ml-3 text-sm text-gray-600">
                {range.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Colors Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Colors</h3>
        <div className="grid grid-cols-3 gap-2">
          {colors.map((color) => (
            <div key={color} className="flex items-center">
              <input
                type="checkbox"
                id={`color-${color}`}
                className="sr-only"
                checked={filters.selectedColors.includes(color)}
                onChange={() => handleColorToggle(color)}
              />
              <label
                htmlFor={`color-${color}`}
                className="w-6 h-6 rounded-full border border-gray-200 cursor-pointer flex items-center justify-center"
                style={{ backgroundColor: color }}
                title={color}
              >
                {filters.selectedColors.includes(color) && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Materials Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Materials</h3>
        <div className="space-y-2">
          {materials.map((material) => (
            <div key={material} className="flex items-center">
              <input
                id={`material-${material}`}
                type="checkbox"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                checked={filters.selectedMaterials.includes(material)}
                onChange={() => handleMaterialToggle(material)}
              />
              <label htmlFor={`material-${material}`} className="ml-3 text-sm text-gray-600 capitalize">
                {material}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* In Stock Only */}
      <div className="flex items-center">
        <input
          id="in-stock"
          type="checkbox"
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
          checked={filters.inStockOnly}
          onChange={handleStockChange}
        />
        <label htmlFor="in-stock" className="ml-3 text-sm text-gray-600">
          In stock only
        </label>
      </div>
    </div>
  );
}
