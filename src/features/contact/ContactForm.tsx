import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

export const ContactForm = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const isFormValid = name.trim() !== '' && email.trim() !== '' && message.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setName('');
        setEmail('');
        setMessage('');
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0b0c10] relative z-10 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full -z-20 overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260514_102933_4e8f73b5-775a-4179-b2fb-472f59063dcd.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1128]/90 via-[#050B14]/90 to-[#0b0c10]/95 backdrop-blur-sm"></div>
        
        {/* Shooting Stars */}
        <div className="shooting-star" style={{ top: '10%', left: '80%', animationDelay: '0s' }}></div>
        <div className="shooting-star" style={{ top: '30%', left: '60%', animationDelay: '2.5s' }}></div>
        <div className="shooting-star" style={{ top: '20%', left: '30%', animationDelay: '4.2s' }}></div>
        <div className="shooting-star" style={{ top: '60%', left: '90%', animationDelay: '1.8s' }}></div>
        <div className="shooting-star" style={{ top: '5%', left: '40%', animationDelay: '5.5s' }}></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {/* Decorative blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-dreamy-accent/10 blur-[100px] rounded-full"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Hablemos</h2>
              <p className="text-white/70 font-light mb-8">
                ¿Tienes alguna sugerencia, problema con un pedido o simplemente quieres charlar sobre literatura? Estamos aquí.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">📍</div>
                  <span className="font-light text-sm">Entrega global a tu puerta</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">✉️</div>
                  <span className="font-light text-sm">contacto@luminemind.com</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Nombre</label>
                <input 
                  required
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dreamy-accent transition-colors"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Correo</label>
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dreamy-accent transition-colors"
                  placeholder="tu@correo.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Mensaje</label>
                <textarea 
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-dreamy-accent transition-colors resize-none custom-scrollbar"
                  placeholder="¿En qué podemos ayudarte?"
                ></textarea>
              </div>

              <button 
                disabled={status !== 'idle' || !isFormValid}
                type="submit" 
                className="w-full py-4 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <AnimatePresence mode="wait">
                  {status === 'idle' && (
                    <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      Enviar sugerencia <Send size={18} />
                    </motion.div>
                  )}
                  {status === 'submitting' && (
                    <motion.div key="submitting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      Enviando...
                    </motion.div>
                  )}
                  {status === 'success' && (
                    <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-green-600">
                      <CheckCircle size={18} /> Enviado con éxito
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
