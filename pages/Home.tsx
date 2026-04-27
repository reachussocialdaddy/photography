import React from 'react';
import FadeInView from '../components/FadeInView.tsx';
import { CATEGORIES } from '../constants.tsx';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-background pt-40 pb-32">
      {/* Refined Minimalist Introduction */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <FadeInView direction="up" delay={200}>
          <span className="text-[10px] uppercase tracking-[0.6em] text-brand-gold font-bold mb-4 block">
            Luxury Fine Art Studio
          </span>
          <h1 className="text-3xl md:text-4xl font-serif text-brand-dark/90 tracking-tight leading-relaxed max-w-2xl mx-auto">
            Capturing the <span className="italic">extraordinary</span> in every shared moment.
          </h1>
        </FadeInView>
      </section>

      {/* Categories Grid - Based on User Image */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          {CATEGORIES.map((cat, idx) => (
            <FadeInView 
              key={cat.id} 
              delay={idx * 150} 
              direction="up" 
              className="group cursor-pointer"
            >
              <a href={`#/portfolio/${cat.id}`} className="block">
                {/* Image Frame - "Lavish Print" style */}
                <div className="gallery-frame overflow-hidden rounded-sm bg-white p-2 md:p-3 shadow-sm transition-all duration-700 group-hover:shadow-2xl">
                  <div className="relative overflow-hidden aspect-[4/5]">
                    {/* Special case for Videos category to match user image reference */}
                    {cat.id === 'videos' ? (
                      <div className="w-full h-full bg-[#EFEFEF] flex items-center justify-center p-12 transition-transform duration-1000 group-hover:scale-105">
                         <div className="border-[1px] border-black/80 p-8 w-full aspect-video flex items-center justify-center relative">
                            <span className="font-signature text-5xl text-black">Singh</span>
                         </div>
                      </div>
                    ) : (
                      <img 
                        src={cat.thumb} 
                        alt={cat.name} 
                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" 
                      />
                    )}
                    {/* Subtle Overlay */}
                    <div className="absolute inset-0 bg-brand-dark/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>
                </div>

                {/* Label - Simple Sober Typography */}
                <div className="mt-8 text-center">
                  <h3 className="text-sm md:text-base font-light tracking-[0.2em] text-brand-dark/70 group-hover:text-brand-gold transition-colors duration-500 uppercase">
                    {cat.name}
                  </h3>
                  <div className="w-4 h-[1px] bg-brand-gold/20 mx-auto mt-2 transition-all group-hover:w-12" />
                </div>
              </a>
            </FadeInView>
          ))}
        </div>
      </section>

      {/* Simplified "Lavish" Footer Note */}
      <section className="mt-40 border-t border-brand-grey/30 pt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-40">
           <p className="text-[9px] uppercase tracking-[0.4em]">International Commissions Welcome</p>
           <p className="text-[9px] uppercase tracking-[0.4em] mt-4 md:mt-0">EST. 2012</p>
        </div>
      </section>
    </div>
  );
};

export default Home;