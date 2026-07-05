import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { NAV_LINKS } from '../data';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detection based on section visibility
      const scrollPosition = window.scrollY + 120;
      const sections = ['home', 'about', 'how-it-works', 'features', 'pricing', 'faq', 'contact'];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveAnchor(`#${section}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    setActiveAnchor(href);
    
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-offwhite/95 border-b border-gray-200/80 shadow-md backdrop-blur-md py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#home');
              }}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center border border-white/10 group-hover:border-[#C6F135]/50 transition-colors shadow-md">
                <span className="text-[#C6F135] font-extrabold text-sm tracking-tighter">O</span>
              </div>
              <span className="text-forest font-display text-lg font-extrabold tracking-tight group-hover:text-forest/80 transition-colors">
                OriginSearch<span className="text-[#C6F135] font-semibold text-xs ml-0.5 font-mono">.one</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const isActive = activeAnchor === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className={`text-xs font-mono tracking-wide font-semibold transition-all duration-200 relative py-1.5 cursor-pointer ${
                      isActive 
                        ? 'text-forest' 
                        : 'text-gray-500 hover:text-forest'
                    }`}
                  >
                    {link.label}
                    {/* Active line transition */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C6F135]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-forest" /> SOC2 Compliant
              </span>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#contact');
                }}
                className="bg-lime hover:bg-forest text-forest hover:text-lime text-xs font-mono font-bold px-5 py-2.5 rounded-lg border border-transparent hover:border-lime transition-all duration-300 shadow-md hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1"
              >
                Get Started
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Hamburger Trigger */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-forest bg-forest/5 rounded-lg hover:bg-forest/10 border border-transparent hover:border-forest/10 transition-all focus:outline-none"
                aria-label="Toggle main menu navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-offwhite border-b border-gray-200 overflow-hidden shadow-inner mt-2.5"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {NAV_LINKS.map((link) => {
                  const isActive = activeAnchor === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.href);
                      }}
                      className={`block px-4 py-2.5 rounded-lg text-sm font-mono font-bold tracking-tight transition-all cursor-pointer ${
                        isActive
                          ? 'bg-forest text-lime'
                          : 'text-gray-600 hover:bg-forest/5 hover:text-forest'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <div className="pt-4 border-t border-gray-200/60 px-4">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('#contact');
                    }}
                    className="w-full bg-lime text-forest text-center font-mono font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-1.5 shadow-md"
                  >
                    Get Started Instantly
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};
