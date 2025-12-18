import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function AboutCorporate() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="nosotros"
      ref={ref}
      className="py-20 md:py-28 border-t border-neutral-200"
      style={{ background: '#fafafa' }}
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
              Nuestra propuesta
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 leading-tight mb-6">
              Una comunidad diseñada para generar oportunidades reales
            </h2>
            <p className="text-neutral-600 leading-relaxed mb-6">
              Desde 2014, Empresarios en Acción ha sido el punto de encuentro para 
              líderes empresariales en Arizona que buscan expandir sus redes de 
              contacto y generar nuevas oportunidades de negocio.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              Nuestro modelo se basa en reuniones estructuradas, un sistema de 
              referidos con seguimiento, y eventos exclusivos que facilitan 
              conexiones de alto valor entre empresarios comprometidos.
            </p>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-white border border-neutral-200 p-8 md:p-10">
              <h3 className="text-lg font-medium text-neutral-900 mb-6">
                Lo que ofrecemos
              </h3>
              <ul className="space-y-4">
                {[
                  'Reuniones semanales de networking estructurado',
                  'Sistema de referidos con seguimiento digital',
                  'Directorio exclusivo de miembros verificados',
                  'Eventos mensuales con speakers de alto nivel',
                  'Acceso a recursos y herramientas empresariales',
                  'Comunidad activa de más de 500 empresarios',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 flex-shrink-0" />
                    <span className="text-neutral-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
