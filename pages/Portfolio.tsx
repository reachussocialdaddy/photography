import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import FadeInView from '../components/FadeInView.tsx';
import { PHOTOS } from '../constants.tsx';
import { Category, Photo } from '../types.ts';
import Lightbox from '../components/Lightbox.tsx';

const Portfolio: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [filter, setFilter] = useState<'All' | 'Indoor' | 'Outdoor' | 'Candid'>('All');

  const activeCategoryName = useMemo(() => {
    switch (categoryId) {
      case 'portraits': return Category.PORTRAITS;
      case 'weddings': return Category.WEDDINGS;
      case 'products': return Category.PRODUCTS;
      case 'landscapes': return Category.LANDSCAPES;
      case 'architecture': return Category.ARCHITECTURE;
      default: return 'Portfolio';
    }
  }, [categoryId]);

  const filteredPhotos = useMemo(() => {
    return PHOTOS.filter(p => p.category === activeCategoryName);
  }, [activeCategoryName]);

  return (
    <div className="pt-32 pb-24">
      {/* Category Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <FadeInView direction="up">
          <span className="text-brand-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Portfolio</span>
          <h1 className="text-5xl md:text-7xl font-serif text-brand-dark mb-6 capitalize">{activeCategoryName}</h1>
          <div className="h-px w-24 bg-brand-gold mb-8" />
          
          {/* Optional Filter Bar */}
          <div className="flex flex-wrap gap-4 mt-12 border-b border-brand-grey/20 pb-6">
            {['All', 'Indoor', 'Outdoor', 'Candid'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`text-[10px] uppercase tracking-widest px-6 py-2 rounded-full border transition-all ${
                  filter === f 
                    ? 'bg-brand-dark text-white border-brand-dark' 
                    : 'bg-transparent text-brand-dark/50 border-brand-grey/30 hover:border-brand-gold'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </FadeInView>
      </section>

      {/* Grid Gallery */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredPhotos.map((photo, idx) => (
            <FadeInView 
              key={photo.id} 
              delay={idx * 80} 
              direction="up" 
              className="break-inside-avoid"
            >
              <div 
                className="relative group cursor-pointer rounded-xl overflow-hidden shadow-md bg-white border border-brand-grey/10"
                onClick={() => setSelectedPhoto(photo)}
              >
                <img 
                  src={photo.url} 
                  alt={photo.title} 
                  className="w-full h-auto block transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-dark/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 backdrop-blur-[2px]">
                  <h3 className="text-white font-serif text-xl">{photo.title}</h3>
                  <p className="text-white/60 text-[10px] uppercase tracking-widest mt-1">{photo.location}</p>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
        
        {filteredPhotos.length === 0 && (
          <div className="text-center py-20 opacity-40">
            <p className="text-xl italic font-serif">No images available in this collection yet.</p>
          </div>
        )}
      </section>

      <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
};

export default Portfolio;