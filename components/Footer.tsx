
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-background pt-20 pb-12 border-t border-brand-grey/20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <div className="mb-12">
           <span className="text-3xl font-signature text-brand-dark/80">Prateek Singh</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 mb-12">
          <Link to="/portfolio/portraits" className="text-[10px] uppercase tracking-[0.3em] text-brand-dark/50 hover:text-brand-gold transition-colors">Portraits</Link>
          <Link to="/portfolio/weddings" className="text-[10px] uppercase tracking-[0.3em] text-brand-dark/50 hover:text-brand-gold transition-colors">Weddings</Link>
          <Link to="/portfolio/products" className="text-[10px] uppercase tracking-[0.3em] text-brand-dark/50 hover:text-brand-gold transition-colors">Products</Link>
          <Link to="/contact" className="text-[10px] uppercase tracking-[0.3em] text-brand-dark/50 hover:text-brand-gold transition-colors">Contact</Link>
        </div>

        <div className="flex space-x-8 mb-16">
          <a href="#" className="text-brand-dark/30 hover:text-brand-gold transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="#" className="text-brand-dark/30 hover:text-brand-gold transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.396 7.158c-.093 2.026-1.507 4.799-4.245 8.32-2.84 3.701-5.247 5.551-7.224 5.551-1.221 0-2.256-1.125-3.107-3.376l-1.69-6.163c-.628-2.353-1.302-3.528-2.022-3.528-.155 0-.698.324-1.629.973l-.974-1.25c1.023-.902 2.038-1.803 3.041-2.704 1.381-1.206 2.411-1.845 3.091-1.921 1.6-.166 2.585.932 2.956 3.284.417 2.651.706 4.29.866 4.915.356 1.428.742 2.143 1.159 2.143.324 0 .804-.516 1.441-1.551.636-1.033.982-1.815 1.037-2.349.124-1.173-.309-1.76-1.299-1.76-.464 0-.943.106-1.437.319 1.291-4.232 3.75-6.289 7.378-6.171 2.67.088 3.935 1.838 3.799 5.249z"/></svg>
          </a>
        </div>

        <div className="text-center opacity-30 text-[9px] uppercase tracking-[0.5em] space-y-2">
          <p>Powered by SmugMug</p>
          <div className="flex justify-center space-x-6">
             <a href="#" className="hover:text-brand-gold">Owner Log In</a>
             <a href="#" className="hover:text-brand-gold">Report Content</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
