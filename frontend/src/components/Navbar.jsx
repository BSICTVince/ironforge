import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: isHomePage ? '#home' : '/' },
    { name: 'About Us', href: isHomePage ? '#about' : '/#about' },
    { name: 'Amenities', href: '/amenities' },
    { name: 'Gallery', href: isHomePage ? '#gallery' : '/#gallery' },
    { name: 'Things To Do', href: '/things-to-do' },
    { name: 'Contact', href: isHomePage ? '#contact' : '/#contact' },
  ];

  const handleNavClick = (href) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('#') && isHomePage) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'glass' : 'bg-transparent'
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-3"
          data-testid="navbar-logo"
        >
          <div className="w-10 h-10 bg-[#E62429] flex items-center justify-center transform -skew-x-6">
            <span className="font-heading font-black text-white text-xl transform skew-x-6">E</span>
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-white">
            EDEN<span className="text-[#E62429]">RESORT</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            link.href.startsWith('/') && !link.href.includes('#') ? (
              <Link
                key={link.name}
                to={link.href}
                className="nav-link text-sm font-medium tracking-widest uppercase text-[#A1A1AA] hover:text-white transition-colors"
                data-testid={`nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith('#')) {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }
                }}
                className="nav-link text-sm font-medium tracking-widest uppercase text-[#A1A1AA] hover:text-white transition-colors"
                data-testid={`nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.name}
              </a>
            )
          ))}
        </div>

        {/* Book Now Button */}
        <div className="hidden lg:block">
          <a
            href={isHomePage ? '#contact' : '/#contact'}
            className="btn-skewed bg-[#E62429] hover:bg-[#C41E23] text-white px-6 py-3 font-semibold tracking-widest uppercase text-sm transition-all duration-300 glow-red-hover inline-block"
            data-testid="book-now-btn"
            onClick={(e) => {
              if (isHomePage) {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <span>Book Now</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="mobile-menu-toggle"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-white/5"
            data-testid="mobile-menu"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                link.href.startsWith('/') && !link.href.includes('#') ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-medium tracking-widest uppercase text-[#A1A1AA] hover:text-white transition-colors"
                    data-testid={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault();
                        handleNavClick(link.href);
                      } else {
                        setIsMobileMenuOpen(false);
                      }
                    }}
                    className="text-lg font-medium tracking-widest uppercase text-[#A1A1AA] hover:text-white transition-colors"
                    data-testid={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </a>
                )
              ))}
              <a
                href={isHomePage ? '#contact' : '/#contact'}
                className="btn-skewed bg-[#E62429] text-white px-6 py-3 font-semibold tracking-widest uppercase text-sm text-center mt-4"
                onClick={(e) => {
                  if (isHomePage) {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                data-testid="mobile-book-now-btn"
              >
                <span>Book Now</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
