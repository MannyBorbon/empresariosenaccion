import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Calendar, Handshake, GraduationCap, Megaphone, Briefcase, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Users,
    title: 'Networking Estructurado',
    description: 'Reuniones semanales con formato probado para maximizar conexiones de valor.',
  },
  {
    icon: Handshake,
    title: 'Sistema de Referidos',
    description: 'Plataforma digital para intercambiar y dar seguimiento a oportunidades de negocio.',
  },
  {
    icon: Calendar,
    title: 'Eventos Exclusivos',
    description: 'Conferencias, talleres y eventos sociales solo para miembros y sus invitados.',
  },
  {
    icon: GraduationCap,
    title: 'Desarrollo Profesional',
    description: 'Capacitaciones en ventas, marketing, liderazgo y habilidades empresariales.',
  },
  {
    icon: Megaphone,
    title: 'Visibilidad de Marca',
    description: 'Promoción de tu negocio en nuestros canales y directorio de miembros.',
  },
  {
    icon: Briefcase,
    title: 'Recursos Empresariales',
    description: 'Acceso a servicios profesionales con tarifas preferenciales para miembros.',
  },
];

export default function ServicesProfessional() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="servicios"
      ref={ref}
      className="py-24 md:py-32"
      style={{ background: '#080808' }}
    >
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-amber-500 text-sm font-medium tracking-wide mb-4">
            Servicios
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-white leading-tight mb-6">
            Todo lo que necesitas para hacer crecer tu red
          </h2>
          <p className="text-lg text-white/50 font-light">
            Una membresía integral diseñada para empresarios que buscan resultados tangibles.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 bg-white/[0.02] border border-white/5 rounded-lg hover:border-white/10 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded bg-amber-500/10 flex items-center justify-center mb-6">
                <service.icon size={24} className="text-amber-500" />
              </div>
              <h3 className="text-lg font-medium text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/50 font-light leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-medium rounded transition-colors duration-200"
          >
            Solicitar información de membresía
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
