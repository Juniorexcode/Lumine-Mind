import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Menu, Brain, X } from 'lucide-react';
import clsx from 'clsx';
import { useCart } from '@/context/CartContext';
import { useSearch } from '@/context/SearchContext';
import { CartDropdown } from '@/components/ui/CartDropdown';

export const Navbar = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount } = useCart();
  const { searchQuery, setSearchQuery } = useSearch();
  const [animateCart, setAnimateCart] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (cartCount > 0) {
      setAnimateCart(true);
      const timer = setTimeout(() => setAnimateCart(false), 300);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
    if (isCartOpen) {
      setIsCartOpen(false);
    }
  });

  const handleScrollTo = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <motion.nav
      initial={{ top: -100 }}
      animate={{ top: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        'fixed left-0 right-0 z-50 transition-all duration-200',
        isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={(e) => handleScrollTo(e, 'top')}
          className="text-2xl font-serif text-white tracking-widest font-light flex items-center gap-3 select-none cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-black border border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.4)]">
            <Brain size={16} className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
          </div>
          <div className="flex items-center">
            LUMINE <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "1.8rem", textTransform: "none", letterSpacing: "normal" }} className="text-dreamy-accent font-normal mt-1 ml-2">Mind</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/80">
          <a href="#" onClick={(e) => handleScrollTo(e, 'top')} className="hover:text-white transition-colors cursor-pointer">Inicio</a>
          <a href="#store" onClick={(e) => handleScrollTo(e, 'store')} className="hover:text-white transition-colors cursor-pointer">Biblioteca</a>
          <a href="#categories" onClick={(e) => handleScrollTo(e, 'categories')} className="hover:text-white transition-colors cursor-pointer">Categorías</a>
          <a href="#authors" onClick={(e) => handleScrollTo(e, 'authors')} className="hover:text-white transition-colors cursor-pointer">Autores</a>
          <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="hover:text-white transition-colors cursor-pointer">Contacto</a>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-6 text-white">
          
          {/* Search Bar */}
          <div className="relative flex items-center">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden mr-2"
                >
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Buscar libros..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-full py-1.5 px-4 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-dreamy-accent/50"
                  />
                </motion.div>
              )}
            </AnimatePresence>
            <button 
              onClick={() => {
                if (isSearchOpen) setSearchQuery('');
                setIsSearchOpen(!isSearchOpen);
              }} 
              className="hover:text-dreamy-accent transition-colors cursor-pointer z-10" 
              title="Buscar en catálogo"
            >
              {isSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
          </div>

          {/* Cart Dropdown Container */}
          <div className="relative">
            <button 
              ref={cartButtonRef}
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="hover:text-dreamy-accent transition-colors relative cursor-pointer" 
              title="Ver carrito"
            >
              <ShoppingBag size={20} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: animateCart ? 1.3 : 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-white text-black text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <CartDropdown isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} anchorRef={cartButtonRef} />
          </div>

          <button className="md:hidden hover:text-dreamy-accent transition-colors cursor-pointer">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};
