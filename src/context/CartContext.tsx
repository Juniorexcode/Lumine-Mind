import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Book } from '@/interfaces/book.interface';

export interface CartItem {
  id: string; // unique id per cart entry (e.g., book.id + format)
  book: Book;
  format: 'physical' | 'digital';
  quantity: number;
  price: number;
}

interface CartContextType {
  items: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (book: Book, format: 'physical' | 'digital', price: number) => void;
  removeFromCart: (id: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);

  const addToCart = (book: Book, format: 'physical' | 'digital', price: number) => {
    setItems((prev) => {
      const cartItemId = `${book.id}-${format}`;
      const existing = prev.find(item => item.id === cartItemId);
      if (existing) {
        return prev.map(item => item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: cartItemId, book, format, quantity: 1, price }];
    });
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ items, cartCount, cartTotal, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
