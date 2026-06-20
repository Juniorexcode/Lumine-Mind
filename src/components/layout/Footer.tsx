

import { Brain } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#0b0c10] border-t border-white/5 pt-20 pb-10 text-white/70 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-2xl font-serif text-white tracking-widest font-light flex items-center gap-3 mb-6 select-none cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-black border border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                <Brain size={16} className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
              </div>
              <div className="flex items-center">
                LUMINE <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "1.8rem", textTransform: "none", letterSpacing: "normal" }} className="text-dreamy-accent font-normal mt-1 ml-2">Mind</span>
              </div>
            </div>
            <p className="text-sm font-light leading-relaxed">
              Un espacio creado para quienes buscan aprender, imaginar y crecer. Libros digitales y físicos entregados donde estés.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6">Navegación</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#library" className="hover:text-white transition-colors">Biblioteca</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">Categorías</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6">Soporte</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contacto</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6">Redes</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors">
                <span>IG</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors">
                <span>TW</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors">
                <span>FB</span>
              </a>
            </div>
          </div>
        </div>
        <div className="text-center text-xs font-light border-t border-white/5 pt-8">
          © {new Date().getFullYear()} Lumine Mind. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};
