import axios from 'axios';
import type { Book } from '@/interfaces/book.interface';
import type { BookRepository } from '@/interfaces/book.repository';

const GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';

interface GoogleBooksItem {
  id: string;
  volumeInfo?: {
    title?: string;
    authors?: string[];
    description?: string;
    categories?: string[];
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
  };
  saleInfo?: {
    listPrice?: {
      amount?: number;
    };
  };
}

const MOCK_GENRES = ['Ficción', 'Drama', 'Terror', 'Romance', 'Ciencia Ficción', 'Fantasía', 'Misterio', 'Suspense'];

const MOCK_BOOKS: Book[] = Array.from({ length: 24 }).map((_, i) => {
  const randomGenre = MOCK_GENRES[Math.floor(Math.random() * MOCK_GENRES.length)];
  const randomGenre2 = MOCK_GENRES[Math.floor(Math.random() * MOCK_GENRES.length)];
  const categories = randomGenre !== randomGenre2 ? [randomGenre, randomGenre2] : [randomGenre];
  
  return {
    id: `mock-${i}`,
    title: `Libro Destacado ${i + 1}`,
    author: 'Autor de Prueba',
    coverImage: `https://picsum.photos/seed/${i + 10}/300/450`,
    description: 'Esta es una descripción de prueba para visualizar el componente en caso de que la API de Google Books falle.',
    category: categories[0],
    categories: categories,
    price: Number((Math.random() * 15 + 9.99).toFixed(2))
  };
});

export class GoogleBookService implements BookRepository {
  async getBooks(query: string = 'subject:fiction', maxResults: number = 20): Promise<Book[]> {
    try {
      const response = await axios.get(GOOGLE_BOOKS_API, {
        params: {
          q: query,
          maxResults,
          orderBy: 'relevance'
        }
      });

      if (!response.data || !response.data.items) return MOCK_BOOKS;

      return response.data.items.map((item: GoogleBooksItem) => this.mapToBook(item));
    } catch (error) {
      console.error('Error fetching books:', error);
      return MOCK_BOOKS; // Return mocks instead of empty array so the UI doesn't break
    }
  }

  async getBookById(id: string): Promise<Book | null> {
    try {
      const response = await axios.get(`${GOOGLE_BOOKS_API}/${id}`);
      if (!response.data) return null;
      return this.mapToBook(response.data as GoogleBooksItem);
    } catch (error) {
      console.error('Error fetching book by id:', error);
      return null;
    }
  }

  private mapToBook(item: GoogleBooksItem): Book {
    const volumeInfo = item.volumeInfo || {};
    const saleInfo = item.saleInfo || {};

    // Get high-res image if available, else thumbnail
    const imageLinks = volumeInfo.imageLinks || {};
    const coverImage = (imageLinks.thumbnail || imageLinks.smallThumbnail || '')
      .replace('http:', 'https:')
      .replace('&zoom=1', '&zoom=2'); // try to get better resolution

    return {
      id: item.id,
      title: volumeInfo.title || 'Título Desconocido',
      author: volumeInfo.authors ? volumeInfo.authors.join(', ') : 'Autor Anónimo',
      coverImage: coverImage || 'https://via.placeholder.com/300x450?text=No+Cover',
      description: volumeInfo.description || 'Sin descripción disponible para esta obra.',
      category: volumeInfo.categories ? volumeInfo.categories[0] : 'General',
      categories: volumeInfo.categories || ['General'],
      price: saleInfo.listPrice?.amount || Number((Math.random() * 20 + 10).toFixed(2)), // random fallback price if unavailable
    };
  }
}

export const bookService = new GoogleBookService();
