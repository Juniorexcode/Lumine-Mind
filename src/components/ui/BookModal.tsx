import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, CheckCircle, BookOpen } from 'lucide-react';
import clsx from 'clsx';
import { useCart } from '@/context/CartContext';
import type { Book } from '@/interfaces/book.interface';

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: (Book & { pricePhysical: number; priceDigital: number }) | null;
}

export const BookModal = ({ isOpen, onClose, book }: BookModalProps) => {
  const { addToCart } = useCart();
  const [format, setFormat] = useState<'physical' | 'digital'>('physical');
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Generate a random stable rating between 4.0 and 5.0 for demo purposes
  const rating = book ? (4 + (book.title.length % 10) / 10).toFixed(1) : "4.8";

  if (!book) return null;

  const currentPrice = format === 'physical' ? book.pricePhysical : book.priceDigital;

  const handleAddToCart = () => {
    setIsAdding(true);
    // Simulate network delay
    setTimeout(() => {
      setIsAdding(false);
      setAdded(true);
      addToCart(book, format, currentPrice);
      setTimeout(() => {
        setAdded(false);
        onClose();
      }, 1000);
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md"
          />

          {/* Modal Content */}
          <div className="fixed inset-0 z-[70] pointer-events-none flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="pointer-events-auto w-full max-w-4xl overflow-visible glass rounded-[2rem] p-2 relative shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/20"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="flex flex-col md:flex-row gap-6 p-4">
                {/* Image Section — 3D Book Flip */}
                <div className="w-full md:w-2/5 shrink-0 overflow-visible">
                  <div className="book-3d">
                    {/* Back of the book (revealed on hover) */}
                    <div className="book-3d-inner">
                      <BookOpen size={32} className="text-dreamy-accent opacity-60" />
                      <h3 className="text-white font-serif text-lg leading-snug">{book.title}</h3>
                      <p className="text-dreamy-accent/80 text-sm">{book.author}</p>
                      <div className="flex items-center gap-1.5 text-dreamy-accent/60 text-xs mt-1">
                        <Star size={12} fill="currentColor" />
                        <span>{rating}</span>
                      </div>
                      <span className="text-[10px] text-white/30 mt-2 tracking-widest uppercase">Lumine Mind</span>
                    </div>

                    {/* Front cover (flips on hover) */}
                    <div className="book-3d-cover">
                      <img
                        src={book.coverImage}
                        alt={book.title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <div className="absolute bottom-4 left-4 flex gap-2">
                        {book.categories?.slice(0, 2).map((cat, idx) => (
                          <span key={idx} className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white border border-white/10">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className="w-full md:w-3/5 flex flex-col justify-between py-2 pr-4">
                  <div>
                    <div className="flex items-center gap-2 text-dreamy-accent mb-2">
                      <Star size={16} fill="currentColor" />
                      <span className="font-bold">{rating}</span>
                      <span className="text-white/50 text-sm font-light">(+120 reviews)</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-serif text-white mb-2 leading-tight">
                      {book.title}
                    </h2>
                    <p className="text-lg text-dreamy-accent font-medium mb-4">
                      Por {book.author}
                    </p>

                    <div className="max-h-[160px] overflow-y-auto custom-scrollbar pr-2 mb-6">
                      <p className="text-[#a0a0a0] leading-relaxed">
                        {book.description}
                        <br /><br />
                        Esta es una edición especial cuidada hasta el más mínimo detalle para asegurar que tu experiencia de lectura sea inmersiva, única y estéticamente perfecta.
                      </p>
                    </div>
                  </div>

                  {/* Actions & Format */}
                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-6">
                      <div className="flex-1">
                        <span className="block text-xs uppercase tracking-wider text-white/50 mb-3">Selecciona el formato</span>
                        <div className="flex bg-black/40 rounded-xl p-1">
                          <button
                            onClick={() => setFormat('physical')}
                            className={clsx(
                              "flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer",
                              format === 'physical' ? "bg-dreamy-accent text-black shadow-lg" : "text-white/70 hover:text-white"
                            )}
                          >
                            Físico
                          </button>
                          <button
                            onClick={() => setFormat('digital')}
                            className={clsx(
                              "flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer",
                              format === 'digital' ? "bg-dreamy-accent text-black shadow-lg" : "text-white/70 hover:text-white"
                            )}
                          >
                            Digital
                          </button>
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="block text-xs uppercase tracking-wider text-white/50 mb-1">Precio</span>
                        <div className="text-4xl font-bold text-white tracking-tight">
                          ${currentPrice.toFixed(2)}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleAddToCart}
                      disabled={isAdding || added}
                      className={clsx(
                        "w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer",
                        added 
                          ? "bg-green-500 text-white" 
                          : "bg-gradient-to-r from-dreamy-accent to-dreamy-secondary text-black hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(201,214,255,0.4)]"
                      )}
                    >
                      <AnimatePresence mode="wait">
                        {isAdding ? (
                          <motion.div key="adding" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                            Procesando...
                          </motion.div>
                        ) : added ? (
                          <motion.div key="added" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                            <CheckCircle size={20} /> ¡Añadido!
                          </motion.div>
                        ) : (
                          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                            <ShoppingBag size={20} /> Añadir al carrito
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
