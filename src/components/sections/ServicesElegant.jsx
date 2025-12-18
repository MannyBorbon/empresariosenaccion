import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    number: '01',
    title: 'Reuniones Semanales',
    description: 'Encuentros estructurados donde cada miembro tiene la oportunidad de presentar su negocio y recibir referidos de calidad.',
  },
  {
    number: '02',
    title: 'Sistema de Referidos',
    description: 'Plataforma exclusiva para intercambiar oportunidades de negocio con seguimiento y métricas de resultados.',
  },
  {
    number: '03',
    title: 'Eventos Exclusivos',
    description: 'Conferencias, cenas y retiros reservados para miembros, con speakers de alto nivel y networking de élite.',
  },
  {
    number: '04',
    title: 'Directorio Privado',
    description: 'Acceso al directorio completo de miembros verificados, sus servicios y datos de contacto directo.',
  },
];

export default function ServicesElegant() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="servicios"
      ref={ref}
      className="py-28 md:py-36"
      style={{ background: '#faf9f7' }}
    >
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="w-12 h-px bg-amber-700/40" />
            <span className="text-xs tracking-[0.3em] text-stone-500 uppercase">
              La Experiencia
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 leading-[1.3]"
          >
            Una membresía diseñada para empresarios que valoran su tiempo
          </motion.h2>
        </div>

        {/* Services list */}
        <div className="max-w-4xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="grid md:grid-cols-12 gap-6 py-10 border-t border-stone-200 first:border-t-0"
            >
              <div className="md:col-span-1">
                <span className="text-sm text-amber-700/60 font-medium">
                  {service.number}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="text-xl font-serif text-stone-900">
                  {service.title}
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-stone-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
