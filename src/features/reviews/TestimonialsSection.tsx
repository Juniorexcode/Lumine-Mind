import { motion } from 'framer-motion';

const testimonials = [
  { name: 'Elena R.', role: 'Lectora ávida', text: 'Una experiencia increíble. Los libros llegaron en perfecto estado y la app es hermosa.', rating: 5 },
  { name: 'Carlos M.', role: 'Estudiante', text: 'La biblioteca digital tiene títulos que no encontraba en ningún otro lado.', rating: 5 },
  { name: 'Sofía T.', role: 'Profesora', text: 'El diseño de Lumine Mind me da muchísima paz. Entrar aquí ya es un momento de relax.', rating: 5 },
  { name: 'Daniel K.', role: 'Diseñador', text: 'Visualmente es una obra de arte. La mejor tienda de libros en la que he estado.', rating: 4 },
  { name: 'Ana L.', role: 'Escritora', text: 'Un espacio verdaderamente dreamy. Comprar libros aquí es una experiencia premium.', rating: 5 },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-[#0b0c10] overflow-hidden border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6 md:px-12 mb-16 text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Lo que dicen nuestros lectores</h2>
        <p className="text-white/60 font-light">Comunidad Lumine Mind</p>
      </div>

      <div className="relative w-full flex overflow-hidden py-4">
        {/* Gradient fades for edges */}
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-[#0b0c10] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-[#0b0c10] to-transparent z-10 pointer-events-none"></div>

        <motion.div 
          className="flex gap-6 whitespace-nowrap px-6"
          animate={{ x: [0, -1500] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        >
          {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="glass w-80 md:w-96 p-8 rounded-2xl flex-shrink-0 whitespace-normal hover:scale-[1.02] transition-transform">
              <div className="flex text-yellow-500 mb-4 text-sm">
                {[...Array(t.rating)].map((_, j) => <span key={j}>★</span>)}
              </div>
              <p className="text-white/80 font-light leading-relaxed mb-6 italic text-sm">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-dreamy-accent to-purple-500 flex items-center justify-center text-white font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">{t.name}</h4>
                  <p className="text-white/50 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
