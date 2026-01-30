
import React from 'react';
import { PRODUCTS } from '../constants';
import { View } from '../types';

interface CollectionProps {
  onNavigate: (view: View) => void;
}

const Collection: React.FC<CollectionProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1440px] mx-auto w-full px-6 lg:px-10 py-8">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 py-4">
        <button onClick={() => onNavigate(View.HOME)} className="text-[#636f88] text-sm font-medium leading-normal hover:text-primary">Home</button>
        <span className="text-[#636f88] text-sm font-medium leading-normal">/</span>
        <span className="text-[#636f88] text-sm font-medium leading-normal">Apparel</span>
        <span className="text-[#636f88] text-sm font-medium leading-normal">/</span>
        <span className="text-primary text-sm font-bold leading-normal">Men's Tops</span>
      </div>

      {/* Page Heading */}
      <div className="flex flex-wrap justify-between items-end gap-3 py-6 border-b border-[#f0f2f4] dark:border-gray-800 mb-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h1 className="text-charcoal dark:text-white text-5xl font-black leading-tight tracking-[-0.033em]">Men's Premium Tops</h1>
          <p className="text-[#636f88] dark:text-gray-400 text-lg font-normal leading-relaxed">
            Engineered for the court and the club. High-performance tech-tees, moisture-wicking polos, and Italian-milled Pima cotton essentials for the modern player.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-sm font-medium text-[#636f88]">12 Products</p>
          <select className="bg-white dark:bg-gray-800 border-none rounded-lg text-sm font-semibold focus:ring-1 focus:ring-primary py-2 px-4 cursor-pointer">
            <option>Sort by: Newest</option>
            <option>Price: High to Low</option>
            <option>Price: Low to High</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="flex flex-col gap-8 lg:sticky lg:top-24">
            <div>
              <h3 className="text-charcoal dark:text-white text-lg font-bold mb-4">Filters</h3>
              
              {/* Size Filter */}
              <div className="mb-6">
                <button className="flex w-full items-center justify-between py-2 text-charcoal dark:text-white font-semibold text-sm">
                  Size <span className="material-symbols-outlined">expand_more</span>
                </button>
                <div className="flex flex-wrap gap-2 mt-3">
                  {['S', 'M', 'L', 'XL'].map((size) => (
                    <label 
                      key={size}
                      className="text-xs font-bold leading-normal flex items-center justify-center rounded-lg border border-[#dcdfe5] dark:border-gray-700 w-11 h-11 text-charcoal dark:text-white has-[:checked]:border-[2px] has-[:checked]:border-primary has-[:checked]:bg-primary/5 cursor-pointer transition-all"
                    >
                      {size} <input className="hidden" name="size" type="radio" defaultChecked={size === 'M'} />
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="mb-6">
                <button className="flex w-full items-center justify-between py-2 text-charcoal dark:text-white font-semibold text-sm">
                  Color <span className="material-symbols-outlined">expand_more</span>
                </button>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  {['Charcoal', 'Olive', 'Navy', 'Black'].map((color) => (
                    <label key={color} className="flex items-center gap-2 cursor-pointer p-1">
                      <input className="rounded border-gray-300 text-primary focus:ring-primary" type="checkbox" defaultChecked={color === 'Olive'} />
                      <span className="text-sm font-medium text-charcoal dark:text-gray-300">{color}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <button className="flex w-full items-center justify-between py-2 text-charcoal dark:text-white font-semibold text-sm">
                  Price Range <span className="material-symbols-outlined">expand_more</span>
                </button>
                <div className="mt-4 px-2">
                  <input className="w-full accent-primary bg-gray-200 dark:bg-gray-700 h-1.5 rounded-lg appearance-none cursor-pointer" type="range" />
                  <div className="flex justify-between mt-2">
                    <span className="text-xs font-bold">$40</span>
                    <span className="text-xs font-bold">$250</span>
                  </div>
                </div>
              </div>

              <button className="w-full bg-charcoal dark:bg-primary text-white py-3 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity">
                Apply Filters
              </button>
              <button className="w-full mt-3 text-[#636f88] dark:text-gray-400 text-xs font-bold uppercase tracking-wider hover:text-primary transition-colors">
                Clear All
              </button>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {PRODUCTS.map((product) => (
              <div 
                key={product.id} 
                className="group cursor-pointer"
                onClick={() => onNavigate(View.PRODUCT_DETAIL)}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#f0f2f4] dark:bg-gray-800 mb-4">
                  <img 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    src={product.image} 
                    alt={product.name} 
                  />
                  <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="w-full bg-white text-black py-3 rounded-lg font-bold text-xs uppercase tracking-widest shadow-lg hover:bg-black hover:text-white transition-colors">
                      Quick Add
                    </button>
                  </div>
                  <div className="absolute top-4 right-4">
                    <button className="h-8 w-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-black hover:bg-primary hover:text-white transition-all">
                      <span className="material-symbols-outlined text-[18px]">favorite</span>
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-charcoal dark:text-white text-base font-bold tracking-tight">{product.name}</h3>
                    <span className="text-charcoal dark:text-white text-base font-medium">{product.price}</span>
                  </div>
                  <p className="text-[#636f88] dark:text-gray-400 text-xs uppercase font-bold tracking-widest">{product.color}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-20 flex flex-col items-center gap-4">
            <p className="text-[#636f88] dark:text-gray-400 text-sm font-medium">Showing 4 of 12 items</p>
            <div className="w-64 h-1 bg-[#f0f2f4] dark:bg-gray-800 rounded-full overflow-hidden">
              <div className="w-1/3 h-full bg-primary"></div>
            </div>
            <button className="mt-4 px-10 py-3 border-2 border-charcoal dark:border-white text-charcoal dark:text-white text-xs font-bold uppercase tracking-widest hover:bg-charcoal hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
              Load More Products
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Collection;
