
import React, { useState } from 'react';
import { View } from '../types';

interface ProductDetailProps {
  onNavigate: (view: View) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onNavigate }) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Midnight Navy');

  const galleryImages = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAiaCFi8b9Q2SpjiIAw5HYKtPn4OUgKLFwRBe60PCU_mLRd0uVwOFr5fbc2v4pXhl2DMmhKfnYJHw8O93zn_NaODpoB-rOZSVfzB83KAaOu9LWdT2pbRTxciMmtU1_hFiZLLjzz1kJm--calZcGefmn4pS9O9tPeq-AIxCnXuPLHDFTfQvJ-IkWLXker5D41Y-qG5vc1cU8kqz_IK0Q8FfaXwXFOt_JSogMOLRApWPHxKtlpVP5Sh5lCFGHKp5veY-rflyodVOj3n6B',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA1khlnHCD0yGPOytuuL4nXWqaF3BR-pGVeyMiz9OpfpZ5Kn5ho4cvij0GutDKNklZ2Z9Ie9LxPxCkxKToaez_2xaI8QqSLpPXEdMzB2hPRHsNfK_i8E1Fd-jvM9AOr_utGaPJUmLP4A5lzpeyYm7r2ybeX1jpynB2E_lL3usgBRUXqvFhfE-npZPJ71Bzp9zocRpRYT6V5qA2SD-9V7_mXo4mkZHIGyok8t6Wz1LKxWMQ2r4sYHolhZONJ_zkLy6xZvTs6rMYBq-lR',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB1YiK0P4VUrFAYkbbZwepq6VrEH6wVhSQzrEgt8DPzT9RCHGPCc1ptiHv8XM1NdfGb43xJpktZJRn4gti___iNNuoqxalGX_Av3kQpcpDMINbbTBHlNiZAUYdq1eFUD3WuCpAtmV_yHq2nTmHsXx-yUvN589sRecEi-2WZaM7rwToWC-QHwii4oJWOfJHPKA99BOT36Uz4mojxj52G2nyd7aMPrhRjDOFePB5BA11sHeBmyPu6rb5PtIY1YPqBu1sVH9z5kVVgzRnr'
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-8 text-sm text-[#636f88]">
        <button onClick={() => onNavigate(View.HOME)} className="hover:text-primary transition-colors">Home</button>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <button onClick={() => onNavigate(View.COLLECTION)} className="hover:text-primary transition-colors">Men's Apparel</button>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-charcoal dark:text-white font-medium">Signature Pro Polo</span>
      </nav>

      {/* Product Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        <div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
          <div className="flex md:flex-col gap-4 order-2 md:order-1">
            {galleryImages.map((img, idx) => (
              <div 
                key={idx}
                className={`w-20 aspect-[3/4] rounded-lg cursor-pointer bg-cover bg-center ${idx === 0 ? 'ring-2 ring-primary' : 'opacity-60 hover:opacity-100'}`}
                style={{ backgroundImage: `url('${img}')` }}
              />
            ))}
          </div>
          <div className="flex-1 order-1 md:order-2">
            <div 
              className="aspect-[3/4] bg-gray-100 rounded-xl bg-cover bg-center shadow-sm"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBqMFtYJ1sHWHy1YIO8AtlYWGzNQZUuLRddY8RNdmaCWhT91u-D6GelUpg4zGJIhAA69ZoA17x4tKpbLqduCj53oEJxpZm9fT2ousFVn51y3bsvRDvt_8LKJWXKTZKuoFD04qva0BbwIAHruYllNT7z59jGZ7e_k7O4kFWj5wH1QQbRBRLPM580kdSqpiCRPm21RwFY0ij4eVA8uvZKxt-C3hxF2r6sA4LdtpvSTY-OVYu8bW2kElGSM8Fg2vA_iuzEAsuTIWXDC9CV')" }}
            />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-28 self-start">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">New Arrival</span>
              <div className="flex items-center gap-1 ml-auto text-sm font-medium">
                <span className="material-symbols-outlined text-yellow-500 text-sm">star</span>
                <span className="underline">4.9 (124 reviews)</span>
              </div>
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tighter mb-2">The Signature Pro Polo</h1>
            <p className="text-2xl font-light text-[#636f88]">$125.00</p>
          </div>

          <p className="text-[#636f88] dark:text-gray-400 leading-relaxed">
            Designed for the competitive athlete who demands refinement. Our signature polo blends Italian craftsmanship with high-performance moisture-wicking technology.
          </p>

          <div>
            <p className="text-sm font-bold uppercase tracking-widest mb-4">Color: <span className="text-[#636f88] font-normal">{selectedColor}</span></p>
            <div className="flex gap-3">
              {[
                { name: 'Midnight Navy', hex: '#1e2a44' },
                { name: 'Cloud White', hex: '#fdfdfd' },
                { name: 'Obsidian Black', hex: '#2d3436' },
                { name: 'Olive Drab', hex: '#404b3f' }
              ].map((c) => (
                <button 
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`size-10 rounded-full border-2 p-0.5 transition-all ${selectedColor === c.name ? 'border-primary' : 'border-transparent hover:border-gray-200'}`}
                >
                  <div className="size-full rounded-full border border-gray-100" style={{ backgroundColor: c.hex }} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-bold uppercase tracking-widest">Select Size</p>
              <button className="text-sm font-semibold text-primary underline">Size Guide</button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                <button 
                  key={size}
                  onClick={() => size !== 'XXL' && setSelectedSize(size)}
                  className={`py-3 border rounded-lg font-bold transition-all ${
                    selectedSize === size 
                      ? 'border-primary bg-primary/5 text-primary' 
                      : size === 'XXL' 
                        ? 'opacity-50 cursor-not-allowed border-[#f0f2f4] dark:border-gray-700' 
                        : 'border-[#f0f2f4] dark:border-gray-700 hover:border-primary hover:text-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button className="flex-1 bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">shopping_bag</span>
              Add to Bag
            </button>
            <button className="px-4 border border-[#f0f2f4] dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined">favorite</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[#f0f2f4] dark:border-gray-800 pt-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">local_shipping</span>
              <span className="text-xs font-semibold">Free Express Shipping</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">history</span>
              <span className="text-xs font-semibold">30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fabric Details */}
      <div className="border-t border-[#f0f2f4] dark:border-gray-800 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-4xl font-black tracking-tight">The Fabric</h2>
            <p className="text-lg text-[#636f88] leading-relaxed">
              Sourced from the finest mills in Northern Italy, our bespoke piqué fabric is engineered for the high-intensity demands of padel while maintaining a luxurious hand-feel.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-3xl text-primary/60">air</span>
                <div>
                  <p className="font-bold">Breathable Mesh</p>
                  <p className="text-sm text-[#636f88]">Advanced airflow channels keep you cool under pressure.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-3xl text-primary/60">waves</span>
                <div>
                  <p className="font-bold">Moisture Wicking</p>
                  <p className="text-sm text-[#636f88]">Rapid-dry tech pulls sweat away from your skin.</p>
                </div>
              </div>
            </div>
          </div>
          <div 
            className="aspect-video bg-gray-200 rounded-2xl bg-cover bg-center overflow-hidden" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDKQ54mZK_16pzZ2KZLBWxfX6J_AtkaKbjbYqSYZpbaLkprHuyLHdF_6Lr6ZO3elknTGvbtk-gLctUqjWhPoUBrwCtXQ3PEPDYdxpepBZRh2YGUJ0jeDXYQR8x47z87kZqfmbzILTaX94DHqx28MDMkXzirTDZ_OTJK0sepr-khgAtWFhE4nKPKPrp3U1IrkEbB4ktsiXmrKCuIoFIBm3S6UTVs5kLcMiZ7PrgjaaYr5C_5NlMW3GxIqIfANlcLLT7A0DLMH2Up-6VD')" }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-24">
          <div 
            className="aspect-square bg-gray-200 rounded-2xl bg-cover bg-center order-2 md:order-1" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDt9tFCEaSGQ8cZBisHL-WFFhhZ6M4lrQ5s9CwqWyR2IoGsCn4UzlC17HjXCt_mH1Auh9i5uMu6CvXyLBWcbLHQOE7arNZCq1ctv8PXXp9DMlu_-GRae_Uphuj9BE4IRbSOj0lQS79IjweTd0I8FtVpNJ9i35wQdd9b3Mc5jW_2oumTtTUJq3UBGnXuL5wNrySFeEbGOFSnKh_gbc7hVHgPkOkW7eFUt5jPnLUEZp61g3GIwMKac9qBvhSBVnDmXurFnGCbFXZvV4a0')" }}
          />
          <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-4xl font-black tracking-tight">The Fit</h2>
            <p className="text-lg text-[#636f88] leading-relaxed">
              Tailored specifically for the mature male silhouette. We've optimized the armhole depth and waist taper to provide a clean, professional look that doesn't restrict your overhead smash.
            </p>
            <ul className="space-y-4">
              {['Refined Athletic Silhouette', 'Anti-Pill Finished Edges', 'Ribbed Collar That Holds Shape'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span className="font-medium text-charcoal dark:text-gray-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
