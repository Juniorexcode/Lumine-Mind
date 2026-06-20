import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-[#0b0c10]">
      {/* Video Background */}
      <motion.div style={{ y, opacity, willChange: "transform, opacity" }} className="absolute inset-0 w-full h-full">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/videoBoyReading.mp4" type="video/mp4" />
        </video>
        {/* Static bottom blend to avoid hard edge during initial load */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-transparent to-transparent z-0"></div>

        {/* Animated Overlays */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.4 }}
          style={{ willChange: "opacity" }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          {/* Solid dark overlay to prevent browser rendering glitches */}
          <div className="absolute inset-0 bg-[#0b0c10]/60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-[#0b0c10]/50 to-transparent"></div>
          <div className="absolute inset-0 dreamy-gradient opacity-30 mix-blend-overlay"></div>
        </motion.div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ willChange: "transform, opacity" }}
          className="mb-6"
        >
          <span className="inline-block py-1.5 px-4 rounded-full glass text-xs font-medium tracking-widest text-dreamy-accent mb-6 uppercase shadow-lg shadow-white/5 border border-white/20">
            Bienvenido a Lumine Mind
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight max-w-5xl"
          style={{ textShadow: '0 10px 30px rgba(0,0,0,0.5)', willChange: "transform, opacity" }}
        >
          Descubre historias que <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-dreamy-accent to-white">
            transforman tu mente
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{ willChange: "transform, opacity" }}
          className="text-lg md:text-xl text-white/80 font-light mb-12 max-w-2xl"
        >
          Libros digitales y físicos entregados donde estés. Un espacio de aprendizaje, tranquilidad y creatividad.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{ willChange: "transform, opacity" }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <button className="px-8 py-4 bg-white text-black rounded-full font-medium transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] relative overflow-hidden group">
            <span className="relative z-10">Explorar biblioteca</span>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
          
          <button className="px-8 py-4 glass text-white rounded-full font-medium transition-all hover:bg-white/20 hover:scale-105 border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            Descubrir Lumine
          </button>
        </motion.div>
      </div>
    </section>
  );
};
