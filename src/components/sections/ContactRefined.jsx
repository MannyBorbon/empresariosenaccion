import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Clock, CheckCircle, Shield, Users } from 'lucide-react';

const benefits = [
  'Visita de cortesía sin compromiso',
  'Acceso a una reunión real',
  'Conoce a empresarios como tú',
  'Sin presión de inscripción',
];

export default function ContactRefined() {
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
    <section id="contacto" ref={ref} className="py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#1e3a5f]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#d4af37]/10 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
              <span className="text-sm font-semibold text-[#d4af37] uppercase tracking-wider">Contacto</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#1e3a5f] leading-[1.15] mb-6">
              Comienza tu camino hacia el 
              <span className="text-[#d4af37]"> éxito</span>
            </h2>
            <p className="text-lg text-[#1e3a5f]/60 leading-relaxed mb-8">
              Completa el formulario y un miembro de nuestro equipo te contactará 
              en las próximas 24 horas para agendar una visita de cortesía.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-[#d4af37] flex-shrink-0" />
                  <span className="text-sm text-[#1e3a5f]/70">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="space-y-4 p-6 bg-white rounded-2xl border border-[#1e3a5f]/5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-xs text-[#1e3a5f]/50 uppercase tracking-wider mb-0.5">Email</p>
                  <p className="text-[#1e3a5f] font-medium">info@empresariosenaccion.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-xs text-[#1e3a5f]/50 uppercase tracking-wider mb-0.5">Teléfono</p>
                  <p className="text-[#1e3a5f] font-medium">+1 (602) 555-0123</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-xs text-[#1e3a5f]/50 uppercase tracking-wider mb-0.5">Ubicación</p>
                  <p className="text-[#1e3a5f] font-medium">Phoenix, Arizona</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#c9a432] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-[#1e3a5f]" />
                </div>
                <div>
                  <p className="text-xs text-[#1e3a5f]/50 uppercase tracking-wider mb-0.5">Reuniones</p>
                  <p className="text-[#1e3a5f] font-medium">Todos los miércoles, 7:00 AM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl shadow-[#1e3a5f]/5 border border-[#1e3a5f]/5">
              {/* Form Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-serif font-bold text-[#1e3a5f] mb-2">Solicita tu visita</h3>
                <p className="text-[#1e3a5f]/50 text-sm">Completa el formulario y te contactaremos</p>
              </div>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-200">
                    <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#1e3a5f] mb-3">
                    ¡Solicitud recibida!
                  </h3>
                  <p className="text-[#1e3a5f]/60 mb-6">
                    Te contactaremos en las próximas 24 horas para agendar tu visita.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-[#d4af37] font-medium hover:underline"
                  >
                    Enviar otra solicitud
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Nombre completo *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-[#1e3a5f] focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 transition-all bg-gray-50/50"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Teléfono</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-[#1e3a5f] focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 transition-all bg-gray-50/50"
                        placeholder="(602) 555-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-[#1e3a5f] focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 transition-all bg-gray-50/50"
                      placeholder="tu@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Empresa *</label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-[#1e3a5f] focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 transition-all bg-gray-50/50"
                      placeholder="Nombre de tu empresa"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Mensaje (opcional)</label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-[#1e3a5f] focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 transition-all resize-none bg-gray-50/50"
                      placeholder="Cuéntanos sobre tu negocio..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f] hover:from-[#152a45] hover:to-[#1e3a5f] text-white font-semibold flex items-center justify-center gap-2 transition-all rounded-xl shadow-lg shadow-[#1e3a5f]/20 hover:shadow-xl group"
                  >
                    Enviar solicitud
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <div className="flex items-center justify-center gap-2 text-xs text-[#1e3a5f]/40">
                    <Shield size={14} />
                    <span>Tu información está segura con nosotros</span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
