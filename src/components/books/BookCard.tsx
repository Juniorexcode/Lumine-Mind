import type { Book } from '@/interfaces/book.interface';

interface BookCardProps {
  book: Book;
  isActive: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClick?: () => void;
}

export const BookCard = ({ book, isActive, onHoverStart, onHoverEnd, onClick }: BookCardProps) => {
  return (
    <div
      className={`relative w-full h-full rounded-none transition-all duration-300 transform-gpu cursor-pointer preserve-3d ${isActive ? 'scale-110 z-50' : ''}`}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={onClick}
    >
      {/* Front Cover */}
      <div className="absolute inset-0 rounded-none overflow-hidden translate-z-[5px] bg-white backface-hidden border border-white/10">
        <img
          src={book.coverImage}
          alt={book.title}
          className="absolute inset-0 w-full h-full object-cover z-0 select-none"
          draggable={false}
        />

        {/* Title / Author gradient overlay for readability */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent z-20">
          <h3 className="text-white font-serif font-medium text-sm leading-tight truncate drop-shadow-md">{book.title}</h3>
          <p className="text-white/80 text-xs drop-shadow-md truncate">{book.author}</p>
        </div>
      </div>

      {/* Left edge (Spine) */}
      <div className="absolute top-0 bottom-0 left-0 w-[10px] bg-gray-900 translate-x-[-50%] rotate-y-[-90deg] border-y border-white/10"></div>

      {/* Right edge (Pages) */}
      <div className="absolute top-0 bottom-0 right-0 w-[10px] bg-gradient-to-r from-gray-200 to-gray-300 translate-x-[50%] rotate-y-[90deg] flex flex-col justify-evenly px-[1px]">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="w-full h-[1px] bg-gray-400/40"></div>
        ))}
      </div>

      {/* Top edge (Pages) */}
      <div className="absolute top-0 left-[-0.4px] right-[-0.4px] h-[10px] bg-gradient-to-b from-gray-200 to-gray-300 translate-y-[-50%] rotate-x-[90deg]"></div>

      {/* Bottom edge (Pages) */}
      <div className="absolute bottom-0 left-[-0.4px] right-[-0.4px] h-[10px] bg-gradient-to-t from-gray-200 to-gray-300 translate-y-[50%] rotate-x-[-90deg]"></div>

      {/* Subtle depth: Back cover to seal the 3D shape, showing the cover reversed */}
      <div className="absolute inset-0 rounded-none overflow-hidden translate-z-[-5px] rotate-y-180 border border-white/10 backface-hidden">
        <img
          src={book.coverImage}
          alt={`${book.title} Back`}
          className="absolute inset-0 w-full h-full object-cover z-0 scale-x-[-1] opacity-80 select-none"
          draggable={false}
        />
        <div className="absolute inset-0 bg-black/40 z-10"></div>
      </div>
    </div>
  );
};
