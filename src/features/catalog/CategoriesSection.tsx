import { motion } from 'framer-motion';
import { BookOpen, Compass, Cpu, History, Brain, Heart, Swords, Ghost, Smile, Drama, Star } from 'lucide-react';
import { useDraggableScroll } from '@/hooks/useDraggableScroll';

const categories = [
  { name: 'Acción', icon: <Swords />, color: 'from-red-500 to-orange-500' },
  { name: 'Ficción', icon: <BookOpen />, color: 'from-blue-500 to-purple-500' },
  { name: 'Terror', icon: <Ghost />, color: 'from-gray-800 to-gray-600' },
  { name: 'Comedia', icon: <Smile />, color: 'from-yellow-400 to-amber-500' },
  { name: 'Drama', icon: <Drama />, color: 'from-fuchsia-600 to-purple-700' },
  { name: 'Romance', icon: <Heart />, color: 'from-rose-400 to-red-500' },
  { name: 'Ciencia', icon: <Compass />, color: 'from-teal-400 to-emerald-500' },
  { name: 'Tecnología', icon: <Cpu />, color: 'from-gray-700 to-gray-900' },
  { name: 'Historia', icon: <History />, color: 'from-amber-600 to-orange-700' },
  { name: 'Filosofía', icon: <Brain />, color: 'from-indigo-500 to-blue-600' },
  { name: 'Desarrollo Personal', icon: <Star />, color: 'from-pink-500 to-rose-500' },
];

export const CategoriesSection = () => {
  const scrollRef = useDraggableScroll<HTMLDivElement>();

  const scrollToCategory = (catName: string) => {
    const elId = `store-category-${catName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-')}`;
    const el = document.getElementById(elId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="categories" className="py-24 bg-[#0b0c10] relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-serif text-white mb-12 text-center select-none">Explorar Categorías</h2>
        
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto custom-scrollbar gap-6 pb-8 pt-6 px-4 -mx-4 cursor-grab select-none"
        >
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              onClick={() => scrollToCategory(cat.name)}
              style={{ willChange: "transform, opacity" }}
              className="shrink-0 w-36 sm:w-40 glass p-6 rounded-2xl flex flex-col items-center justify-center cursor-pointer group hover:border-white/30 transition-all duration-200 hover:-translate-y-2 hover:scale-105 gpu-accelerated"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 bg-gradient-to-tr ${cat.color} text-white shadow-lg group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-shadow`}>
                {cat.icon}
              </div>
              <h3 className="text-white/90 font-medium text-sm text-center">{cat.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
