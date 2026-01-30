
import React from 'react';
import { PRODUCTS } from '../constants';
import { View } from '../types';

interface HomeProps {
  onNavigate: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-6">
          <div 
            className="relative min-h-[600px] flex flex-col justify-center rounded-xl overflow-hidden bg-cover bg-center px-10 md:px-20"
            style={{ 
              backgroundImage: 'linear-gradient(to right, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.1) 60%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDILMYqNTK4pBJ4i0SzPT0gbMo4Q0FM8yNweOU26Fh5zZ7BmxSTjf58SNcpeYKU0VuOpW3esEBFRi40cl46XMJLE-bmWBtj1OLjyRquh2zczvJ4stq6BFlQAJQACRImxrAoclWCCVjQmNbKs1VNVxX3yhp6I46c9rCRFNk9bklhe9aARIdY3-zTMXRNRUtTFdagGOtZTbUU9LxVCSz7xqWIqR6W8IwlmVxQhcCOW1zBJxQ1WtJmvs64dt3QNMQ5cDGicEHmBggUc128")'
            }}
          >
            <div className="max-w-2xl text-left">
              <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-sm mb-6">Spanish Heritage Series</span>
              <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6">
                Refined Performance for the Modern Player
              </h1>
              <p className="text-white/90 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-lg">
                Experience the intersection of Mediterranean elegance and advanced textile technology, designed for the discerning athlete who demands excellence.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => onNavigate(View.COLLECTION)}
                  className="px-8 py-4 bg-primary hover:bg-blue-700 text-white font-bold rounded-lg transition-all transform hover:scale-[1.02] flex items-center gap-2"
                >
                  Shop the Collection
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
                <button 
                  onClick={() => onNavigate(View.BRAND_STORY)}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-bold rounded-lg transition-all"
                >
                  View Lookbook
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USP Bar */}
      <section className="bg-white dark:bg-background-dark py-12 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-[1440px] mx-auto px-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">high_quality</span>
            <h3 className="font-bold text-lg uppercase tracking-wide">Elite Fabrics</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Moisture-wicking technical blends from Barcelona.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">history_edu</span>
            <h3 className="font-bold text-lg uppercase tracking-wide">Timeless Design</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Classic silhouettes tailored for the modern athlete.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">local_shipping</span>
            <h3 className="font-bold text-lg uppercase tracking-wide">Global Shipping</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Premium door-to-door delivery worldwide.</p>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-[1440px] mx-auto px-10 py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-charcoal dark:text-white text-3xl font-extrabold tracking-tight mb-2">New Arrivals</h2>
            <p className="text-gray-500 dark:text-gray-400">The latest technical innovations for the summer season.</p>
          </div>
          <button 
            onClick={() => onNavigate(View.COLLECTION)}
            className="text-primary font-bold flex items-center gap-2 hover:underline"
          >
            View All <span className="material-symbols-outlined text-sm">east</span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="group cursor-pointer"
              onClick={() => onNavigate(View.PRODUCT_DETAIL)}
            >
              <div className="relative aspect-[3/4] bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden mb-4">
                <div 
                  className="w-full h-full bg-center bg-cover transition-transform duration-500 group-hover:scale-110" 
                  style={{ backgroundImage: `url('${product.image}')` }}
                />
                {product.isTechnical && (
                  <span className="absolute top-4 left-4 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">Technical</span>
                )}
                {product.isLimited && (
                  <span className="absolute top-4 left-4 bg-primary text-white px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">Limited</span>
                )}
                <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="material-symbols-outlined text-charcoal">add_shopping_cart</span>
                </button>
              </div>
              <div>
                <h3 className="text-charcoal dark:text-white font-bold text-lg">{product.name}</h3>
                <p className="text-gray-500 text-sm">{product.color}</p>
                <p className="text-primary font-bold mt-2">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-charcoal py-24 text-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="space-y-4">
                <h3 className="text-primary text-sm font-extrabold uppercase tracking-[0.3em]">Our Philosophy</h3>
                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Mastery in Every Movement</h2>
                <p className="text-white/70 text-lg font-light leading-relaxed">
                  Rooted in the sun-drenched courts of Marbella, El Padel was born from a simple observation: the modern player deserves better. We've combined the heritage of Spanish tailoring with cutting-edge textile innovation to create a collection that performs as beautifully as it looks.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                <div className="space-y-2">
                  <h4 className="text-lg font-bold">Innovation</h4>
                  <p className="text-sm text-white/50">Utilizing laser-cut seams and breathable micro-fibers for zero-distraction play.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold">Craftsmanship</h4>
                  <p className="text-sm text-white/50">Each piece is meticulously tested in extreme heat to ensure lasting durability.</p>
                </div>
              </div>
              <button 
                onClick={() => onNavigate(View.BRAND_STORY)}
                className="px-8 py-4 bg-primary hover:bg-blue-700 text-white font-bold rounded-lg transition-all flex items-center gap-2"
              >
                Discover Our Story
                <span className="material-symbols-outlined text-sm">menu_book</span>
              </button>
            </div>
            <div className="w-full lg:w-1/2 relative">
              <div className="grid grid-cols-2 gap-4">
                <div 
                  className="aspect-[4/5] rounded-lg overflow-hidden translate-y-12 bg-center bg-cover" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDYGpJeQP2uif-2pbEn9WwQygFkX8VXJ8RqmiR4d2jcvkAFHX1VE0Ymj2Zb3qI6tgtgIlpZqqhoZklCNctxhVTpmbyiDoqNVPvgqRWvtsHs-NsP08Es2y9WfLl0cfJ-zi9TlA5x0pI2tv6XahXFIvuHLoPlkHELgLDtVH_cVIIadlHDb9MpITZ_91FKPLIDa6NbiZqznwBqVZWBh72qDcj_nulxz2ITqDwXmXUXhQRu_9cOX3st8WVxMcLVLp1fdmCE7CSHFlRcFloa')" }}
                />
                <div 
                  className="aspect-[4/5] rounded-lg overflow-hidden bg-center bg-cover" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCVO71L4cwv2MYlXJkFT-lteo-ITed7zb5XS5toblb6eJqma546lDKT4qfJfPSjcSjSWtEMVbY3FWo6JoYg3HNVnb-4JmvCs1y7dkU6MAXMU4ohgkETFAkUjiVcIq998bqOINVXQc10n6o1G_RQSmZx7llKp6zhI0yMH4OjRIfSndE46I5U2V8G3ipS7l3oQDOH0p4ZN_GfYnDU1mqzOOvSmpc4eMTnboJii0Xs1G8nWX-_gy3d8YMJ7OVegaQQnUs3jP71fwe_uz9u')" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-[1440px] mx-auto px-10 py-24">
        <div className="bg-gray-100 dark:bg-gray-900 rounded-3xl p-12 md:p-20 flex flex-col items-center text-center">
          <span className="material-symbols-outlined text-primary text-5xl mb-6">mail</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Join the Club</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-10 max-w-lg">
            Subscribe to receive exclusive access to early drops, styling guides, and professional technique insights.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 w-full max-w-lg" onSubmit={(e) => e.preventDefault()}>
            <input 
              className="flex-1 px-6 py-4 rounded-xl border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:ring-gray-700" 
              placeholder="Enter your email" 
              type="email"
            />
            <button className="px-10 py-4 bg-charcoal text-white dark:bg-primary font-bold rounded-xl transition-all hover:opacity-90">
              Join Now
            </button>
          </form>
          <p className="text-xs text-gray-400 mt-6 uppercase tracking-tighter">Respecting your inbox since 2012</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
