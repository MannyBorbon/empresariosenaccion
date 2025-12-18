import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    title: 'Networking Estructurado',
    description: 'Reuniones semanales con metodología probada para maximizar el valor de cada interacción.',
  },
  {
    title: 'Sistema de Referidos',
    description: 'Plataforma digital para intercambiar oportunidades de negocio con seguimiento y métricas.',
  },
  {
    title: 'Eventos Exclusivos',
    description: 'Conferencias, talleres y encuentros sociales reservados para miembros y sus invitados.',
  },
  {
    title: 'Desarrollo Empresarial',
    description: 'Capacitaciones en ventas, marketing, liderazgo y gestión impartidas por expertos.',
  },
  {
    title: 'Directorio de Miembros',
    description: 'Acceso al directorio completo de empresarios verificados y sus servicios.',
  },
  {
    title: 'Recursos y Herramientas',
    description: 'Materiales de marketing, plantillas y recursos para potenciar tu negocio.',
  },
];

export default function ServicesCorporate() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="servicios"
      ref={ref}
      className="py-20 md:py-28 border-t border-neutral-200"
      style={{ background: '#ffffff' }}
    >
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-sm text-neutral-500 font-medium mb-4">
            Servicios
          </p>
          <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 leading-tight">
            Una membresía integral para empresarios serios
          </h2>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-200">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white p-8"
            >
              <h3 className="text-lg font-medium text-neutral-900 mb-3">
                {service.title}
              </h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
