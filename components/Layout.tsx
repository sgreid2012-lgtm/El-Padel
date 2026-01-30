
import React from 'react';
import { View } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  onNavigate: (view: View) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <header className="sticky top-0 z-50 w-full border-b border-solid border-[#f0f2f4] dark:border-gray-800 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 lg:px-10 py-4">
          <div className="flex items-center gap-12">
            <div 
              className="flex items-center gap-3 text-primary cursor-pointer"
              onClick={() => onNavigate(View.HOME)}
            >
              <span className="material-symbols-outlined text-3xl">sports_tennis</span>
              <h2 className="text-charcoal dark:text-white text-xl font-extrabold tracking-tighter uppercase">El Padel</h2>
            </div>
            <nav className="hidden lg:flex items-center gap-8">
              {['Tops', 'Shorts', 'Trousers', 'Jackets', 'The Life'].map((item) => (
                <button
                  key={item}
                  onClick={() => onNavigate(item === 'The Life' ? View.BRAND_STORY : View.COLLECTION)}
                  className={`text-sm font-semibold transition-colors uppercase tracking-wider ${
                    (currentView === View.COLLECTION && item !== 'The Life') || (currentView === View.BRAND_STORY && item === 'The Life')
                      ? 'text-primary'
                      : 'text-charcoal/70 dark:text-white/70 hover:text-primary'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
              <input 
                className="w-64 pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-none rounded-full text-sm focus:ring-1 focus:ring-primary" 
                placeholder="Search collection..." 
                type="text"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative">
                <span className="material-symbols-outlined">shopping_bag</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <span className="material-symbols-outlined">person</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 pt-20 pb-10">
        <div className="max-w-[1440px] mx-auto px-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-3 text-primary mb-6">
                <span className="material-symbols-outlined text-3xl">sports_tennis</span>
                <h2 className="text-charcoal dark:text-white text-xl font-extrabold tracking-tighter uppercase">El Padel</h2>
              </div>
              <p className="text-gray-500 dark:text-gray-400 max-w-xs leading-relaxed">
                Premium athletic wear for the modern gentleman. Designed in Spain, engineered for performance, made for you.
              </p>
            </div>
            {['Shop', 'Brand', 'Help'].map((cat) => (
              <div key={cat}>
                <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">{cat}</h4>
                <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm">
                  <li><a className="hover:text-primary transition-colors" href="#">{cat === 'Shop' ? 'Tops' : cat === 'Brand' ? 'Our Story' : 'Shipping'}</a></li>
                  <li><a className="hover:text-primary transition-colors" href="#">{cat === 'Shop' ? 'Bottoms' : cat === 'Brand' ? 'Technology' : 'Returns'}</a></li>
                  <li><a className="hover:text-primary transition-colors" href="#">{cat === 'Shop' ? 'Jackets' : cat === 'Brand' ? 'Sustainability' : 'Contact'}</a></li>
                  <li><a className="hover:text-primary transition-colors" href="#">{cat === 'Shop' ? 'Accessories' : cat === 'Brand' ? 'Stores' : 'Size Guide'}</a></li>
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-gray-100 dark:border-gray-800">
            <p className="text-xs text-gray-400">© 2024 El Padel Sports SL. All Rights Reserved.</p>
            <div className="flex gap-6">
              <span className="material-symbols-outlined text-gray-400 cursor-pointer hover:text-primary">public</span>
              <span className="material-symbols-outlined text-gray-400 cursor-pointer hover:text-primary">camera</span>
              <span className="material-symbols-outlined text-gray-400 cursor-pointer hover:text-primary">video_library</span>
            </div>
            <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <a className="hover:underline" href="#">Privacy Policy</a>
              <a className="hover:underline" href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
