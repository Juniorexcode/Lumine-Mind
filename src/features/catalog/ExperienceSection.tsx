import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const ExperienceSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

  return (
    <section ref={containerRef} className="relative h-[80vh] w-full overflow-hidden bg-black">
      <motion.div style={{ scale }} className="absolute inset-0 w-full h-full">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="/videos/videoGirlReading.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0c10] via-transparent to-[#0b0c10]"></div>
      </motion.div>

      <motion.div 
        style={{ y: textY, opacity }}
        className="absolute inset-0 flex items-center justify-center text-center px-6"
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white max-w-4xl leading-tight font-light drop-shadow-2xl">
          Un espacio creado para quienes buscan <br/>
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-dreamy-accent to-white">
            aprender, imaginar y crecer.
          </span>
        </h2>
      </motion.div>
    </section>
  );
};
