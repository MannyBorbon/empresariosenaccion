import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Send, MapPin, Phone, Mail, ArrowRight, Check } from 'lucide-react';

export default function ContactPremium() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contacto"
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ background: '#080c15' }}
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-amber-500/[0.02] blur-[100px]" />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-gradient-to-r from-amber-500 to-transparent" />
              <span className="text-amber-400/70 text-xs font-medium tracking-[0.3em] uppercase">
                Contacto
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extralight text-white leading-tight mb-8">
              Comienza tu
              <br />
              <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                Transformación
              </span>
            </h2>

            <p className="text-lg text-white/40 font-light leading-relaxed mb-12 max-w-md">
              Da el primer paso hacia una red de contactos que realmente 
              impulse tu negocio. Nuestro equipo te contactará en menos de 24 horas.
            </p>

            {/* Contact info */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
                  <MapPin size={20} className="text-amber-400/60" />
                </div>
                <div>
                  <p className="text-white/30 text-sm">Ubicación</p>
                  <p className="text-white font-light">Phoenix, Arizona</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
                  <Mail size={20} className="text-amber-400/60" />
                </div>
                <div>
                  <p className="text-white/30 text-sm">Email</p>
                  <p className="text-white font-light">info@empresariosenaccion.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
                  <Phone size={20} className="text-amber-400/60" />
                </div>
                <div>
                  <p className="text-white/30 text-sm">Teléfono</p>
                  <p className="text-white font-light">+1 (602) 555-0123</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.05]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                    <Check size={32} className="text-green-400" />
                  </div>
                  <h3 className="text-2xl font-display font-light text-white mb-4">
                    Solicitud Enviada
                  </h3>
                  <p className="text-white/40 font-light">
                    Nos pondremos en contacto contigo pronto.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-white/40 text-sm mb-2">Nombre completo</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-amber-500/30 transition-colors"
                      placeholder="Tu nombre"
                    />
                  </div>

                  <div>
                    <label className="block text-white/40 text-sm mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-amber-500/30 transition-colors"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-white/40 text-sm mb-2">Empresa</label>
                    <input
                      type="text"
                      required
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      className="w-full px-4 py-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-amber-500/30 transition-colors"
                      placeholder="Nombre de tu empresa"
                    />
                  </div>

                  <div>
                    <label className="block text-white/40 text-sm mb-2">Mensaje (opcional)</label>
                    <textarea
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-4 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-amber-500/30 transition-colors resize-none"
                      placeholder="Cuéntanos sobre tu negocio..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-[#0a0f1c] font-medium rounded-xl flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(251,191,36,0.2)] transition-shadow"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    Enviar Solicitud
                    <ArrowRight size={18} />
                  </motion.button>

                  <p className="text-center text-white/20 text-xs">
                    Al enviar, aceptas nuestra política de privacidad.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
