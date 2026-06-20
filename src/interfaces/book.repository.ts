import type { Book } from './book.interface';

export interface BookRepository {
  getBooks(query: string, maxResults?: number): Promise<Book[]>;
  getBookById(id: string): Promise<Book | null>;
}
