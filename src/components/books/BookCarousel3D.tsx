import { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { bookService } from '@/services/api/book.service';
import { BookCard } from './BookCard';
import { useBookModal } from '@/context/BookModalContext';

export const BookCarousel3D = () => {
  const { data: books, isLoading } = useQuery({
    queryKey: ['books', 'featured', 20],
    queryFn: () => bookService.getBooks('subject:fiction', 20), // Limit to 20 for top 20
  });

  const [activeBookId, setActiveBookId] = useState<string | null>(null);
  const { openBookModal } = useBookModal();

  const cylinderRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const dragDistance = useRef(0);
  const rotation = useRef(0);
  const isVisible = useRef(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      if (isVisible.current) {
        if (!isDragging.current && !activeBookId) {
          rotation.current -= 0.08;
        }

        if (cylinderRef.current) {
          cylinderRef.current.style.setProperty('--dynamic-rotateY', `${rotation.current}deg`);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [activeBookId]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return; // Only drag with left click/primary pointer
    
    isDragging.current = true;
    startX.current = e.clientX;
    dragDistance.current = 0;
    
    const container = e.currentTarget;
    container.style.cursor = 'grabbing';

    const handlePointerMoveWindow = (moveEvent: PointerEvent) => {
      if (!isDragging.current) return;
      const deltaX = moveEvent.clientX - startX.current;
      dragDistance.current += Math.abs(deltaX);
      rotation.current += deltaX * 0.15;
      startX.current = moveEvent.clientX;
    };

    const handlePointerUpWindow = () => {
      isDragging.current = false;
      container.style.cursor = 'grab';
      
      window.removeEventListener('pointermove', handlePointerMoveWindow);
      window.removeEventListener('pointerup', handlePointerUpWindow);
      window.removeEventListener('pointercancel', handlePointerUpWindow);
    };

    window.addEventListener('pointermove', handlePointerMoveWindow);
    window.addEventListener('pointerup', handlePointerUpWindow);
    window.addEventListener('pointercancel', handlePointerUpWindow);
  };

  if (isLoading) {
    return (
      <div className="py-32 flex items-center justify-center bg-[#0b0c10]">
        <div className="w-12 h-12 border-4 border-dreamy-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const displayBooks = books || [];

  return (
    <section ref={sectionRef} id="destacados" className="relative pt-10 pb-64 min-h-[850px] flex flex-col justify-start overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-80"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
      </video>

      {/* Dreamy Overlay */}
      <div className="absolute inset-0 bg-[#0b0c10]/70 z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0c10]/95 via-[#0b0c10]/60 to-[#0b0c10]/30 z-0"></div>

      <div className="container mx-auto px-6 md:px-12 mb-0 relative z-10 text-center mt-4">
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-2">Top 20 Libros Destacados del Mes</h2>
        <p className="text-white/60 text-lg max-w-2xl font-light mx-auto">Las obras más aclamadas y leídas por nuestra comunidad este mes.</p>
      </div>

      <div
        className="relative w-full h-[450px] flex items-center justify-center preserve-3d perspective-1000 mt-[-60px] cursor-grab active:cursor-grabbing select-none"
        onPointerDown={handlePointerDown}
      >
        <div className="cylinder-inner z-10" ref={cylinderRef}>
          {displayBooks.map((book, index) => {
            const angle = displayBooks.length > 0 ? (360 / displayBooks.length) * index : 0;
            const translateZ = 430; // Increased radius slightly to add a small gap between books

            return (
              <div
                key={book.id}
                className="absolute inset-0 preserve-3d"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${translateZ}px)`,
                  transition: 'transform 0.3s ease, filter 0.3s ease'
                }}
              >
              <BookCard
                  book={book}
                  isActive={activeBookId === book.id}
                  onHoverStart={() => setActiveBookId(book.id)}
                  onHoverEnd={() => setActiveBookId(null)}
                  onClick={() => {
                    if (dragDistance.current < 5) {
                      openBookModal({
                        ...book,
                        pricePhysical: book.price + 5,
                        priceDigital: book.price,
                      });
                    }
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
