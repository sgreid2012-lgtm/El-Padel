
import React from 'react';
import { View } from '../types';

interface BrandStoryProps {
  onNavigate: (view: View) => void;
}

const BrandStory: React.FC<BrandStoryProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.5)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBAbbTZplttQojzcL27ODANAjL-xT69ES0kiqlBpx38OCelf7_Oz5zTRvFvNoDTahXBQKcsEDVYKdlaH4PpQxNch524SfhqKuP5x3G6j8yCOd3RsGHAgv3746oZSULknficT67ABTHP79NjudM9ujcH2o-wsqujGBRsYAP3aJJxEv06wIcdEME9ezPymV0kxiSJV0NYZtqNhPxNpWzaIu9-3tOTdC8doftquo5dREa5cpYHE2MR4IppgnmyMY9XweCPLS7IhNVoe5KN")' 
          }}
        />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <span className="text-white/80 uppercase tracking-[0.4em] mb-6 text-sm font-light">Elegance in Motion</span>
          <h1 className="text-white text-6xl md:text-8xl font-serif mb-8 leading-tight">The Life of Padel</h1>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl font-light leading-relaxed mb-10">
            Experience the intersection of Mediterranean luxury and athletic excellence. Designed for the discerning player.
          </p>
          <button 
            onClick={() => onNavigate(View.COLLECTION)}
            className="group flex items-center gap-3 bg-white text-charcoal px-8 py-4 rounded-full font-bold hover:bg-primary hover:text-white transition-all duration-300"
          >
            Explore the Vision
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Editorial Introduction */}
      <section className="py-24 px-6 lg:px-40 bg-background-light dark:bg-background-dark">
        <div className="max-w-[960px] mx-auto text-center">
          <h2 className="text-accent-gold text-sm font-bold tracking-[0.3em] uppercase mb-6">Our Heritage</h2>
          <h3 className="font-serif text-4xl md:text-5xl leading-snug mb-10 text-charcoal dark:text-white">
            Born from the golden sands of the <span className="serif-italic">Costa del Sol</span>.
          </h3>
          <div className="space-y-8">
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed font-light">
              El Padel is more than a brand—it is a tribute to the rhythmic grace of the sport and the timeless pursuit of quality. 
              We cater to the discerning player who values both the performance on the court and the elegance of the lifestyle that surrounds it.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-light">
              Founded by players who spent their decades on the court, we realized that the equipment should match the sophistication of the club house. We combine high-performance materials with tailored Mediterranean aesthetics.
            </p>
          </div>
        </div>
      </section>

      {/* Asymmetrical Image Grid */}
      <section className="pb-24 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          <div className="md:col-span-7 group relative overflow-hidden rounded-xl h-[600px]">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCkQkwS_Rx1RWTcZSspOcYVxh7XAcglpiRokUeuFHwxEz4zQURwiuebbqbvYWcEHoFEKmSEVGDd3i_X2Les0iw7sgHyleW2usJCht_YOuKp7ps1FpxwdJ8KOIKBxAEAGwFJKCIBavbk4daFvuMmehBx7LeaUkNFC-1LlCRbnduqtvOQ_zkclbqpMse1WRwRgehinzILiC6CpiTdsunkh5BuNaJFCTWeOo9_OrZjsg9yS0LCsHBx5OYOqP6NqkQB-cn87CrfcHrFJufb")' }}
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute bottom-8 left-8">
              <p className="text-white text-2xl font-serif">The Competitive Edge</p>
              <p className="text-white/80 text-sm tracking-widest uppercase mt-2">Precision Engineering</p>
            </div>
          </div>
          <div className="md:col-span-5 flex flex-col gap-8">
            <div className="flex-1 group relative overflow-hidden rounded-xl min-h-[280px]">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAHt322SQcdhqzD_wg3SX6HyqnZxXueF4EOdm6sy7FM6pKfUZ14zWvkdF9J6OFCNG_fG6MHQoBU_fSQdRs0DYdqNSBsCNHkwcR6xIanfuxec1OIITzXBkkffT6vAyeWjWSxZXEtvLAIG4yavr7xwy-IRQvayr4SoWB3czWyhruGw_7_ICSQRLgnAyh2bj9EFrRYrxcDcamD5cWpAY0ddk7bupcFBZOrtpD4Y0BaQkPumux7ScDhBY6fVjKbFJRko4wxdhTg1g5jOTrC")' }}
              />
              <div className="absolute bottom-6 left-6 text-white text-xl font-serif">The Craft</div>
            </div>
            <div className="flex-1 group relative overflow-hidden rounded-xl min-h-[280px]">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC8Ds3Xd2mnBseH4OGBBGMDz7wJA5ITGrkVjToJvYVtDYNeGkVY1IA4YEqNeDeK6lTVlY8-4ihyA4P7WHFEywAgxA6fPbmr_K55rC2toBuyLI-29s7rbtAUr10CaSw5NnOntz-LbwDVEtmKxIg4-_xuMQ6SaKaVAqfgGpwGiVO2R2dvEsSfTbf9G6G52_ygRB7VXU4_dWY0P4vyQoV7EuNeq07Sx3rySEaB2qIXnRAtrGhv8kWuApXjUQ8O8odJvZKzS8EE6hqruisJ")' }}
              />
              <div className="absolute bottom-6 left-6 text-white text-xl font-serif">The Social</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 flex flex-col items-center justify-center text-center px-6">
        <span className="material-symbols-outlined text-primary text-5xl mb-8">format_quote</span>
        <blockquote className="max-w-4xl">
          <p className="font-serif text-3xl md:text-5xl leading-relaxed dark:text-white">
            "Padel is a game of patience, strategy, and <span className="serif-italic">conversations</span>. We built a brand that honors all three."
          </p>
          <footer className="mt-8">
            <div className="w-12 h-[1px] bg-accent-gold mx-auto mb-4"></div>
            <cite className="not-italic uppercase tracking-[0.2em] font-bold text-sm text-charcoal dark:text-gray-400">Alejandro Vazquez, Founder</cite>
          </footer>
        </blockquote>
      </section>

      {/* Final CTA */}
      <section className="mb-24 px-6">
        <div className="max-w-[1280px] mx-auto relative h-[400px] rounded-3xl overflow-hidden group">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" 
            style={{ 
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA-hv6WqfVtcnL5_rWnj898Vt8qUrUCbnuFjmD5M_VkcAY9oK2g5epnw2C1v5lc2LHWy8WcSolcAgQtoJjYsDd-CI4jb8xk9NbfiwjrlnCTbY0wVxfPG_i6F8G9GCaoZjEh1uH-sA5QywdK5RIkgSuUP1UQ7e-bnKDXOgwFl8EKi7sniH_TSetB9s65jZqSobTBe-p8sdMSmr8jpfknDg3Hv-q_ecOw3T3aGq82vwAczWrUtV5h-lBrXMGmyK-2qTuryI-C5riLwOJz")' 
            }}
          />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-white text-4xl font-serif mb-8">Join the Club</h2>
            <p className="text-white/80 max-w-xl mb-10 font-light">Become part of the global community of Padel enthusiasts. Early access to new collections and private clinic invites.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => onNavigate(View.COLLECTION)} className="bg-primary text-white px-10 py-4 rounded-lg font-bold hover:bg-blue-700 transition-all">Shop the Collection</button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-lg font-bold hover:bg-white hover:text-charcoal transition-all">Join the Community</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrandStory;
