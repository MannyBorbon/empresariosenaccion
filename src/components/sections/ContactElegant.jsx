import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ContactElegant() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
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
      className="py-28 md:py-36"
      style={{ background: '#faf9f7' }}
    >
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="w-12 h-px bg-amber-700/40" />
            <span className="text-xs tracking-[0.3em] text-stone-500 uppercase">
              Contacto
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 leading-[1.3] mb-8"
          >
            Comienza tu camino
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-stone-600 leading-relaxed mb-16 max-w-2xl"
          >
            Completa el formulario y un miembro de nuestro equipo te contactará 
            para agendar una visita de cortesía a una de nuestras reuniones.
          </motion.p>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {submitted ? (
              <div className="py-16 text-center border-t border-b border-stone-200">
                <h3 className="text-2xl font-serif text-stone-900 mb-4">
                  Gracias por tu interés
                </h3>
                <p className="text-stone-600">
                  Te contactaremos pronto para agendar tu visita.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm text-stone-600 mb-3">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-stone-300 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-400"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-stone-600 mb-3">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-stone-300 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-400"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-stone-600 mb-3">
                    Empresa
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-stone-300 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-400"
                    placeholder="Nombre de tu empresa"
                  />
                </div>
                <div>
                  <label className="block text-sm text-stone-600 mb-3">
                    Mensaje (opcional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-stone-300 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-400 resize-none"
                    placeholder="Cuéntanos sobre tu negocio..."
                  />
                </div>
                <div className="pt-4">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-stone-900 text-white text-sm tracking-wide hover:bg-stone-800 transition-colors duration-300"
                  >
                    Enviar solicitud
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 pt-12 border-t border-stone-200 grid md:grid-cols-3 gap-8 text-sm"
          >
            <div>
              <p className="text-stone-500 mb-2">Email</p>
              <p className="text-stone-900">info@empresariosenaccion.com</p>
            </div>
            <div>
              <p className="text-stone-500 mb-2">Teléfono</p>
              <p className="text-stone-900">+1 (602) 555-0123</p>
            </div>
            <div>
              <p className="text-stone-500 mb-2">Ubicación</p>
              <p className="text-stone-900">Phoenix, Arizona</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
