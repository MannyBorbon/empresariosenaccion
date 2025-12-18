import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ContactCorporate() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contacto"
      ref={ref}
      className="py-20 md:py-28 border-t border-neutral-200"
      style={{ background: '#ffffff' }}
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm text-neutral-500 font-medium mb-4">
              Contacto
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 leading-tight mb-6">
              Solicita información sobre la membresía
            </h2>
            <p className="text-neutral-600 leading-relaxed mb-10">
              Completa el formulario y un miembro de nuestro equipo te contactará 
              en las próximas 24 horas para agendar una visita de cortesía a una 
              de nuestras reuniones.
            </p>

            <div className="space-y-6 text-sm">
              <div>
                <p className="text-neutral-500 mb-1">Email</p>
                <p className="text-neutral-900">info@empresariosenaccion.com</p>
              </div>
              <div>
                <p className="text-neutral-500 mb-1">Teléfono</p>
                <p className="text-neutral-900">+1 (602) 555-0123</p>
              </div>
              <div>
                <p className="text-neutral-500 mb-1">Ubicación</p>
                <p className="text-neutral-900">Phoenix, Arizona</p>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {submitted ? (
              <div className="bg-neutral-50 border border-neutral-200 p-10 text-center">
                <h3 className="text-xl font-serif text-neutral-900 mb-3">
                  Solicitud recibida
                </h3>
                <p className="text-neutral-600">
                  Te contactaremos pronto para agendar tu visita.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm text-neutral-600 mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-600 mb-2">
                    Email corporativo *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-600 mb-2">
                    Empresa *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-600 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-neutral-900 hover:bg-neutral-800 text-white font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  Enviar solicitud
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
