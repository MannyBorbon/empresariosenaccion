import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, ArrowRight, Check } from 'lucide-react';

export default function ContactProfessional() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contacto"
      ref={ref}
      className="py-24 md:py-32"
      style={{ background: '#080808' }}
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-amber-500 text-sm font-medium tracking-wide mb-4">
              Contacto
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-white leading-tight mb-6">
              Comienza tu camino hacia mejores conexiones
            </h2>
            <p className="text-lg text-white/50 font-light mb-12">
              Completa el formulario y un miembro de nuestro equipo te contactará 
              en menos de 24 horas para agendar una visita de cortesía.
            </p>

            {/* Contact info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Ubicación</p>
                  <p className="text-white/50 font-light">Phoenix, Arizona</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Email</p>
                  <p className="text-white/50 font-light">info@empresariosenaccion.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Teléfono</p>
                  <p className="text-white/50 font-light">+1 (602) 555-0123</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Horario</p>
                  <p className="text-white/50 font-light">Lunes a Viernes, 9am - 6pm</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white/[0.02] border border-white/5 rounded-lg p-8 md:p-10">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                    <Check size={32} className="text-green-400" />
                  </div>
                  <h3 className="text-2xl font-display font-light text-white mb-4">
                    Solicitud enviada
                  </h3>
                  <p className="text-white/50 font-light">
                    Te contactaremos pronto para agendar tu visita.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/60 text-sm mb-2">Nombre completo *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-amber-500/50 transition-colors"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-sm mb-2">Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-amber-500/50 transition-colors"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/60 text-sm mb-2">Empresa *</label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-amber-500/50 transition-colors"
                        placeholder="Nombre de tu empresa"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-sm mb-2">Teléfono</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-amber-500/50 transition-colors"
                        placeholder="(602) 555-0123"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Mensaje</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"
                      placeholder="Cuéntanos sobre tu negocio y qué buscas en una comunidad de networking..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-black font-medium rounded flex items-center justify-center gap-3 transition-colors duration-200"
                  >
                    Enviar solicitud
                    <ArrowRight size={18} />
                  </button>
                  <p className="text-center text-white/30 text-xs">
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
