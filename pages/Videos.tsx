
import React from 'react';
import FadeInView from '../components/FadeInView';
import { VIDEOS } from '../constants';

const Videos: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <FadeInView direction="up">
          <span className="text-brand-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Motion Gallery</span>
          <h1 className="text-5xl md:text-7xl font-serif text-brand-dark mb-6">Cinematic Stories in Motion</h1>
          <p className="text-brand-dark/60 max-w-2xl leading-relaxed text-lg">
            High-definition films that capture the essence of movement and sound. From grand event highlights to intimate product showcases.
          </p>
        </FadeInView>
      </section>

      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        {VIDEOS.map((video, idx) => (
          <FadeInView key={video.id} delay={idx * 150} direction="up" className="group">
            <div className="relative overflow-hidden rounded-2xl aspect-video shadow-2xl bg-brand-dark cursor-pointer border border-brand-grey/10">
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-brand-gold transition-all duration-500">
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-brand-dark/60 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] text-white/80 font-bold uppercase tracking-widest">
                {video.duration}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-brand-dark to-transparent">
                <h3 className="text-white text-2xl font-serif group-hover:text-brand-gold transition-colors">{video.title}</h3>
              </div>
            </div>
          </FadeInView>
        ))}
      </section>
    </div>
  );
};

export default Videos;
