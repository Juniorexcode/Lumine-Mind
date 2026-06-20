import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import clsx from 'clsx';

interface StoreBookCardProps {
  book: {
    id: string;
    title: string;
    author: string;
    coverImage: string;
    description: string;
    pricePhysical: number;
    priceDigital: number;
    categories: string[];
    category: string;
  };
  onSelect?: () => void;
}

export const StoreBookCard = ({ book, onSelect }: StoreBookCardProps) => {
  const [format, setFormat] = useState<'physical' | 'digital'>('physical');

  const currentPrice = format === 'physical' ? book.pricePhysical : book.priceDigital;

  return (
    <div className="relative flex flex-col gap-4 p-5 w-full max-w-[260px] bg-white/5 backdrop-blur-xl rounded-[1.5rem] group hover:-translate-y-2 transition-transform duration-300 shadow-2xl border border-white/10 hover:bg-white/10">
      {/* Image Container */}
      <div className="relative z-10 w-full aspect-[2/3] bg-[#2e1065]/20 rounded-xl overflow-hidden cursor-pointer shrink-0 select-none">
        <img 
          src={book.coverImage} 
          alt={book.title}
          className="absolute top-0 left-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x450/2e1065/ffffff?text=Lumine+Mind';
          }}
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2 pointer-events-none">
          {book.categories?.slice(0, 2).map((cat, idx) => (
            <span key={idx} className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white border border-white/10 shadow-lg">
              {cat}
            </span>
          ))}
        </div>
      </div>

      {/* Title & Info */}
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-bold text-white leading-tight line-clamp-2" title={book.title}>
          {book.title}
        </h3>
        <p className="text-xs text-[#a0a0a0] line-clamp-2 leading-relaxed">
          {book.description}
        </p>
        <p className="text-xs font-semibold text-dreamy-accent mt-0.5">
          {book.author}
        </p>
      </div>

      {/* Format Options (Replaces Size) */}
      <div className="text-sm text-[#d9d9d9]">
        <span className="opacity-60 text-xs uppercase tracking-wider">Formato</span>
        <ul className="flex items-center gap-2 mt-2">
          <li className="flex-1">
            <button 
              onClick={() => setFormat('physical')}
              className={clsx(
                "cursor-pointer w-full px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300",
                format === 'physical' ? "bg-dreamy-accent text-black shadow-lg" : "bg-[#27272a] text-white/70 hover:text-white border border-white/5"
              )}
            >
              Físico
            </button>
          </li>
          <li className="flex-1">
            <button 
              onClick={() => setFormat('digital')}
              className={clsx(
                "cursor-pointer w-full px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300",
                format === 'digital' ? "bg-dreamy-accent text-black shadow-lg" : "bg-[#27272a] text-white/70 hover:text-white border border-white/5"
              )}
            >
              Digital
            </button>
          </li>
        </ul>
      </div>

      {/* Action */}
      <div className="flex flex-col gap-3 mt-2 pt-4 border-t border-white/5">
        <div className="text-2xl font-bold text-white">
          ${currentPrice.toFixed(2)}
        </div>
        <button 
          onClick={onSelect}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-dreamy-accent to-dreamy-secondary text-black font-semibold rounded-xl hover:scale-105 transition-transform active:scale-95 shadow-[0_0_15px_rgba(201,214,255,0.3)] cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="text-sm">Añadir al carrito</span>
        </button>
      </div>
    </div>
  );
};
