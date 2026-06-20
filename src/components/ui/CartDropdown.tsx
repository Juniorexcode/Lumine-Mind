import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { X, Trash2, ShoppingBag } from 'lucide-react';

interface CartDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLButtonElement | null>;
}

export const CartDropdown = ({ isOpen, onClose, anchorRef }: CartDropdownProps) => {
  const { items, cartTotal, removeFromCart } = useCart();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Position the dropdown below the cart button
  useEffect(() => {
    if (!isOpen || !anchorRef.current || !dropdownRef.current) return;

    const updatePosition = () => {
      const rect = anchorRef.current!.getBoundingClientRect();
      const dropdown = dropdownRef.current!;
      dropdown.style.top = `${rect.bottom + 12}px`;
      dropdown.style.right = `${window.innerWidth - rect.right}px`;
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [isOpen, anchorRef]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay to close dropdown when clicking outside */}
          <div 
            className="fixed inset-0 z-[80]" 
            onClick={onClose} 
          />

          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed w-[320px] max-w-[calc(100vw-2rem)] rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.8)] border border-white/20 p-4 z-[90] flex flex-col"
            style={{
              backgroundColor: 'rgba(11, 12, 16, 0.5)',
              backdropFilter: 'blur(40px)',
              WebkitBackdropFilter: 'blur(40px)',
            }}
          >
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
              <h4 className="font-serif text-lg text-white flex items-center gap-2">
                <ShoppingBag size={18} />
                Tu Carrito
              </h4>
              <button 
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="py-8 flex flex-col items-center justify-center text-center">
                <ShoppingBag size={32} className="text-white/20 mb-3" />
                <p className="text-white/50 text-sm">El carrito está vacío</p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto max-h-[300px] custom-scrollbar pr-2 mb-4 flex flex-col gap-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 bg-black/20 p-2 rounded-xl">
                      <img 
                        src={item.book.coverImage} 
                        alt={item.book.title} 
                        className="w-12 h-16 object-cover rounded-md"
                      />
                      <div className="flex-1 flex flex-col justify-center">
                        <span className="text-sm font-bold text-white line-clamp-1">{item.book.title}</span>
                        <span className="text-xs text-white/50 uppercase">{item.format} x{item.quantity}</span>
                        <span className="text-sm text-dreamy-accent font-medium mt-1">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-white/40 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer flex-shrink-0 self-center"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/10">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-white/70">Total</span>
                    <span className="text-xl font-bold text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button className="w-full py-3 bg-gradient-to-r from-dreamy-accent to-dreamy-secondary text-black font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer">
                    Proceder al Pago
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};
