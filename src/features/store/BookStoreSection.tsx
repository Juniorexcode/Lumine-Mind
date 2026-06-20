import { useMemo } from 'react';
import { StoreBookCard } from './StoreBookCard';
import type { Book } from '@/interfaces/book.interface';
import { useDraggableScroll } from '@/hooks/useDraggableScroll';
import { useBookModal } from '@/context/BookModalContext';
import { useSearch } from '@/context/SearchContext';

const CATEGORIES = [
  'Acción', 'Ficción', 'Terror', 'Comedia', 'Drama', 'Romance', 
  'Ciencia', 'Tecnología', 'Historia', 'Filosofía', 'Desarrollo Personal'
];

const generateMockBooksForCategory = (category: string, count: number = 8): Book[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${category}-mock-${i}`,
    title: `Libro de ${category} ${i + 1}`,
    author: 'Autor de Prueba',
    coverImage: `https://picsum.photos/seed/${category.length * 10 + i}/300/450`,
    description: `Una increíble historia de ${category.toLowerCase()} que te cautivará de principio a fin.`,
    category: category,
    categories: [category],
    pricePhysical: Number((Math.random() * 15 + 15).toFixed(2)),
    priceDigital: Number((Math.random() * 10 + 5).toFixed(2)),
    price: Number((Math.random() * 10 + 5).toFixed(2))
  }));
};

const ALL_BOOKS = CATEGORIES.flatMap(cat => generateMockBooksForCategory(cat));

const CategoryRow = ({ cat, books, onSelectBook }: { cat: string, books: Book[], onSelectBook: (book: Book) => void }) => {
  const scrollRef = useDraggableScroll<HTMLDivElement>();
  const catId = `store-category-${cat.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-')}`;

  if (books.length === 0) return null;

  return (
    <div id={catId} className="w-full scroll-mt-24">
      <h3 className="text-2xl text-white font-bold mb-6 px-2 border-l-4 border-dreamy-accent/80 pl-4 select-none">{cat}</h3>
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto custom-scrollbar gap-6 pb-8 pt-6 px-4 -mx-4 cursor-grab select-none"
      >
        {books.map((book) => (
          <div key={book.id} className="shrink-0 w-[240px]">
            <StoreBookCard 
              book={{ ...book, pricePhysical: book.price + 5, priceDigital: book.price }} 
              onSelect={() => onSelectBook(book)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/** Normalizes a string by lowercasing and stripping diacritical marks (accents). */
const normalize = (str: string) =>
  str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const SearchResultsRow = ({ books, query, onSelectBook }: { books: Book[], query: string, onSelectBook: (book: Book) => void }) => {
  const scrollRef = useDraggableScroll<HTMLDivElement>();

  return (
    <div className="flex flex-col gap-8">
      <h3 className="text-xl text-white font-serif border-b border-white/10 pb-4">
        Resultados para: <span className="text-dreamy-accent">"{query}"</span> ({books.length})
      </h3>
      {books.length > 0 ? (
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto custom-scrollbar gap-6 pb-8 pt-6 px-4 -mx-4 cursor-grab select-none"
        >
          {books.map(book => (
            <div key={book.id} className="shrink-0 w-[240px]">
              <StoreBookCard 
                book={{ ...book, pricePhysical: book.price + 5, priceDigital: book.price }} 
                onSelect={() => onSelectBook(book)}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-white/50">
          No se encontraron libros que coincidan con tu búsqueda.
        </div>
      )}
    </div>
  );
};

export const BookStoreSection = () => {
  const { openBookModal } = useBookModal();
  const { searchQuery } = useSearch();

  const handleSelectBook = (book: Book) => {
    openBookModal({
      ...book,
      pricePhysical: book.price + 5,
      priceDigital: book.price,
    });
  };

  const filteredBooks = useMemo(() => {
    if (!searchQuery.trim()) return ALL_BOOKS;
    const words = normalize(searchQuery).split(/\s+/).filter(Boolean);
    return ALL_BOOKS.filter(b => {
      const haystack = normalize(`${b.title} ${b.author} ${b.category}`);
      return words.every(word => haystack.includes(word));
    });
  }, [searchQuery]);

  return (
    <section id="store" className="py-24 bg-[#0b0c10] relative z-10 border-t border-white/5 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full -z-20 overflow-hidden">
        <div className="sticky top-0 w-full h-screen">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260514_102933_4e8f73b5-775a-4179-b2fb-472f59063dcd.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-[#0b0c10]/85"></div>
      </div>

      {/* Background Glow */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-dreamy-accent/5 rounded-full blur-[120px] pointer-events-none -z-10 gpu-accelerated will-change-transform"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none -z-10 gpu-accelerated will-change-transform"></div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-dreamy-accent uppercase tracking-widest text-sm font-bold">Nuestra Colección</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white mt-4 mb-6 select-none">Adquiere tu Próxima Historia</h2>
          <p className="text-[#c5c6c7] max-w-2xl mx-auto select-none">
            Explora nuestro catálogo cuidadosamente seleccionado. Cada libro es una puerta a un nuevo universo. Adquiérelos en su elegante formato físico o llévalos siempre contigo en digital.
          </p>
        </div>

        {searchQuery.trim() ? (
          <SearchResultsRow 
            books={filteredBooks} 
            query={searchQuery} 
            onSelectBook={handleSelectBook} 
          />
        ) : (
          <div className="flex flex-col gap-16">
            {CATEGORIES.map((cat) => (
              <CategoryRow 
                key={cat} 
                cat={cat} 
                books={ALL_BOOKS.filter(b => b.category === cat)} 
                onSelectBook={handleSelectBook} 
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
