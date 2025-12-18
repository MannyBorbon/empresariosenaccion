import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, Share2, Calendar, BookOpen, Briefcase, Award } from 'lucide-react';

const services = [
  {
    icon: Users,
    title: 'Reuniones Semanales',
    description: 'Encuentros estructurados cada semana donde cada miembro presenta su negocio y recibe referidos de calidad.',
    features: ['Metodología probada', 'Networking efectivo', 'Seguimiento de resultados'],
  },
  {
    icon: Share2,
    title: 'Sistema de Referidos',
    description: 'Plataforma exclusiva para intercambiar oportunidades de negocio con seguimiento y métricas en tiempo real.',
    features: ['Tracking digital', 'Métricas de conversión', 'Historial completo'],
  },
  {
    icon: Calendar,
    title: 'Eventos Exclusivos',
    description: 'Conferencias, cenas y retiros reservados para miembros, con speakers de alto nivel y networking de élite.',
    features: ['Speakers invitados', 'Cenas de networking', 'Retiros anuales'],
  },
  {
    icon: BookOpen,
    title: 'Capacitación Continua',
    description: 'Talleres y seminarios en ventas, marketing, liderazgo y gestión impartidos por expertos en cada área.',
    features: ['Talleres mensuales', 'Recursos exclusivos', 'Mentorías grupales'],
  },
  {
    icon: Briefcase,
    title: 'Directorio de Miembros',
    description: 'Acceso al directorio completo de empresarios verificados con sus servicios y datos de contacto directo.',
    features: ['Perfiles verificados', 'Búsqueda avanzada', 'Contacto directo'],
  },
  {
    icon: Award,
    title: 'Reconocimientos',
    description: 'Sistema de reconocimiento para miembros destacados que generan más valor para la comunidad.',
    features: ['Premios mensuales', 'Rankings de referidos', 'Beneficios exclusivos'],
  },
];

export default function ServicesRefined() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="servicios" ref={ref} className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-[#d4af37]/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-[#1e3a5f]/5 to-transparent rounded-full blur-3xl" />
      
      <div className="container-custom relative">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#d4af37]/10 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
            <span className="text-sm font-semibold text-[#d4af37] uppercase tracking-wider">Servicios</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#1e3a5f] leading-[1.15] mb-6"
          >
            Todo lo que necesitas para 
            <span className="text-[#d4af37]"> hacer crecer</span> tu negocio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-[#1e3a5f]/60"
          >
            Una membresía integral diseñada para empresarios que valoran su tiempo 
            y buscan resultados concretos.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              className="relative bg-white rounded-2xl p-8 border border-[#1e3a5f]/5 hover:border-[#d4af37]/30 hover:shadow-xl transition-all duration-300 group overflow-hidden"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/0 to-[#d4af37]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all">
                  <service.icon size={24} className="text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-bold text-[#1e3a5f] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#1e3a5f]/50 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-[#1e3a5f]/70">
                      <span className="w-5 h-5 rounded-full bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                        <span className="w-1.5 h-1.5 bg-[#d4af37] rounded-full" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1e3a5f] text-white font-semibold rounded-full hover:bg-[#152a45] transition-all shadow-lg shadow-[#1e3a5f]/20 hover:shadow-xl"
          >
            Conoce todos los beneficios
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
