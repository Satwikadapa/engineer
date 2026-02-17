import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showHeader, setShowHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Show header after Hero animation completes (around 3.5 seconds)
    const timer = setTimeout(() => {
      setShowHeader(true);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Contact Bar - Appears after animation, fixed at top, hidden when scrolled */}
      <div className={`bg-slate-800 text-white py-2 px-4 text-sm fixed top-0 left-0 right-0 z-40 transition-all duration-1000 ease-out ${
        showHeader ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
      } ${isScrolled ? 'opacity-0 -translate-y-4' : ''}`}>
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 hover:text-orange-500 transition-colors duration-300">
              <Phone className="w-4 h-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-2 hover:text-orange-500 transition-colors duration-300">
              <Mail className="w-4 h-4" />
              <span>info@sreeinfra.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-2 hover:text-orange-500 transition-colors duration-300">
            <MapPin className="w-4 h-4" />
            <span>Industrial Area, Hyderabad</span>
          </div>
        </div>
      </div>

      {/* Main Header - Appears after animation, fixed below contact bar, shrinks on scroll, always visible when scrolled */}
      <header className={`fixed w-full z-50 transition-all duration-500 left-0 right-0 ${
        showHeader ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
      } ${
        isScrolled ? 'bg-white shadow-lg py-2 top-0' : 'bg-white/95 backdrop-blur-sm py-4 top-8'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src="/logo.1.jpg.png"
                alt="Logo"
                className="w-12 h-12 object-contain"
                style={{background: 'none', border: 'none', boxShadow: 'none'}}
              />
              <span className="ml-3 text-2xl font-bold uppercase text-blue-900 tracking-wider select-none">SREE INFRA</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-blue-900 font-medium transition-all duration-300 hover:scale-105">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-900 font-medium transition-all duration-300 hover:scale-105">
                About
              </button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-900 font-medium transition-all duration-300 hover:scale-105">
                Services
              </button>
              <button onClick={() => scrollToSection('projects')} className="text-gray-700 hover:text-blue-900 font-medium transition-all duration-300 hover:scale-105">
                Projects
              </button>
              <button onClick={() => scrollToSection('quality')} className="text-gray-700 hover:text-blue-900 font-medium transition-all duration-300 hover:scale-105">
                Quality
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-900 font-medium transition-all duration-300 hover:scale-105">
                Contact
              </button>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Get Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-blue-900 transition-colors duration-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
              <nav className="flex flex-col space-y-4 pt-4">
                <button onClick={() => scrollToSection('hero')} className="text-left text-gray-700 hover:text-blue-900 font-medium transition-colors duration-300">
                  Home
                </button>
                <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-blue-900 font-medium transition-colors duration-300">
                  About
                </button>
                <button onClick={() => scrollToSection('services')} className="text-left text-gray-700 hover:text-blue-900 font-medium transition-colors duration-300">
                  Services
                </button>
                <button onClick={() => scrollToSection('projects')} className="text-left text-gray-700 hover:text-blue-900 font-medium transition-colors duration-300">
                  Projects
                </button>
                <button onClick={() => scrollToSection('quality')} className="text-left text-gray-700 hover:text-blue-900 font-medium transition-colors duration-300">
                  Quality
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-left text-gray-700 hover:text-blue-900 font-medium transition-colors duration-300">
                  Contact
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold w-fit transition-colors duration-300"
                >
                  Get Quote
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;