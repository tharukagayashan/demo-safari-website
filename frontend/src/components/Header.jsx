import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../components/ui/button';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { title: 'About', link: 'about' },
    { title: 'Attractions', link: 'attractions' },
    { title: 'Tickets', link: 'tickets' },
    { title: 'Reviews', link: 'reviews' },
    { title: 'Facilities', link: 'facilities' },
    { title: 'Plan Visit', link: 'plan' }
  ];

  const handleNavClick = (link) => {
    document.getElementById(link)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="text-2xl md:text-3xl font-bold text-white">
              Night<span className="text-emerald-400">Safari</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.link}
                onClick={() => handleNavClick(item.link)}
                className="text-slate-300 hover:text-emerald-400 transition-colors font-medium"
              >
                {item.title}
              </button>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <Button 
            onClick={() => handleNavClick('tickets')}
            className="hidden md:flex bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6"
          >
            Book Now
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700">
          <nav className="container mx-auto px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.link}
                onClick={() => handleNavClick(item.link)}
                className="block w-full text-left px-4 py-3 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 rounded-lg transition-all"
              >
                {item.title}
              </button>
            ))}
            <Button 
              onClick={() => handleNavClick('tickets')}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-6"
            >
              Book Now
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
