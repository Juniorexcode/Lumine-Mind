import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { BookModal } from '@/components/ui/BookModal';
import type { Book } from '@/interfaces/book.interface';

/** Extended book data required by the modal (includes pricing). */
export interface BookModalData extends Book {
  pricePhysical: number;
  priceDigital: number;
}

interface BookModalContextType {
  openBookModal: (book: BookModalData) => void;
  closeBookModal: () => void;
}

const BookModalContext = createContext<BookModalContextType | undefined>(undefined);

/**
 * Global provider that renders a single BookModal instance.
 * Any component in the tree can invoke `openBookModal(book)` to trigger it.
 */
export const BookModalProvider = ({ children }: { children: ReactNode }) => {
  const [selectedBook, setSelectedBook] = useState<BookModalData | null>(null);

  const openBookModal = useCallback((book: BookModalData) => {
    setSelectedBook(book);
  }, []);

  const closeBookModal = useCallback(() => {
    setSelectedBook(null);
  }, []);

  return (
    <BookModalContext.Provider value={{ openBookModal, closeBookModal }}>
      {children}
      <BookModal
        isOpen={!!selectedBook}
        onClose={closeBookModal}
        book={selectedBook}
      />
    </BookModalContext.Provider>
  );
};

export const useBookModal = () => {
  const context = useContext(BookModalContext);
  if (context === undefined) {
    throw new Error('useBookModal must be used within a BookModalProvider');
  }
  return context;
};
