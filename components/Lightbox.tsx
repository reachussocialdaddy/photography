
import React from 'react';
import { Photo } from '../types';

interface LightboxProps {
  photo: Photo | null;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ photo, onClose }) => {
  if (!photo) return null;

  return (
    <div 
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-10 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-brand-dark/95 backdrop-blur-sm" />
      
      <div 
        className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        <button 
          className="absolute top-0 right-0 m-4 text-white/50 hover:text-white transition-colors"
          onClick={onClose}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="relative group overflow-hidden bg-brand-dark border border-white/10 shadow-2xl">
          <img 
            src={photo.url} 
            alt={photo.title}
            className="max-h-[80vh] w-auto object-contain"
          />
        </div>

        <div className="mt-8 text-center text-white space-y-2">
          <h2 className="font-serif text-3xl tracking-wide">{photo.title}</h2>
          <p className="text-brand-gold uppercase tracking-[0.3em] text-[10px]">{photo.location}</p>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;
