
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
      isScrolled ? 'bg-white/80 backdrop-blur-lg py-4 shadow-sm' : 'bg-transparent py-10'
    }`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 items-center">
        {/* Left spacing */}
        <div className="hidden lg:flex space-x-8">
           <Link to="/contact" className="text-[10px] uppercase tracking-[0.3em] font-medium text-brand-dark/40 hover:text-brand-gold transition-colors">Inquire</Link>
        </div>

        {/* Centered Signature Logo */}
        <div className="col-start-2 flex justify-center">
          <Link to="/" className="flex flex-col items-center group">
            <span className="text-4xl md:text-5xl font-signature text-brand-dark group-hover:text-brand-gold transition-colors duration-500">
              Prateek Singh
            </span>
            <div className="w-12 h-[1px] bg-brand-gold/30 mt-1 transition-all group-hover:w-20" />
          </Link>
        </div>

        {/* Right Navigation */}
        <div className="flex justify-end items-center space-x-8">
          <Link to="/" className="text-[11px] uppercase tracking-[0.4em] font-semibold text-brand-dark/80 hover:text-brand-gold nav-link-hover">
            Home
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
