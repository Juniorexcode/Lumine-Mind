import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CartProvider } from '@/context/CartContext';
import { SearchProvider } from '@/context/SearchContext';
import { BookModalProvider } from '@/context/BookModalContext';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/layout/HeroSection';
import { BookCarousel3D } from '@/components/books/BookCarousel3D';
import { CategoriesSection } from '@/features/catalog/CategoriesSection';
import { ExperienceSection } from '@/features/catalog/ExperienceSection';
import { TestimonialsSection } from '@/features/reviews/TestimonialsSection';
import { ContactForm } from '@/features/contact/ContactForm';
import { Footer } from '@/components/layout/Footer';
import { BookStoreSection } from './features/store/BookStoreSection';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <SearchProvider>
          <BookModalProvider>
            <div className="min-h-screen bg-[#0b0c10] text-[#c5c6c7] font-sans overflow-x-hidden selection:bg-dreamy-accent selection:text-black">
              <Navbar />
              <main>
                <HeroSection />
                <CategoriesSection />
                <BookCarousel3D />
                <BookStoreSection />
                <ExperienceSection />
                <TestimonialsSection />
                <ContactForm />
              </main>
              <Footer />
            </div>
          </BookModalProvider>
        </SearchProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
