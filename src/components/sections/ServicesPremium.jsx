import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Users, 
  Calendar, 
  Handshake, 
  GraduationCap, 
  Megaphone, 
  Briefcase,
  ArrowRight,
  Check
} from 'lucide-react';

const services = [
  {
    id: 1,
    icon: Users,
    title: 'Networking Estructurado',
    subtitle: 'Conexiones con propósito',
    description: 'Reuniones semanales diseñadas para maximizar cada interacción. Sistema de rotación que garantiza conocer a todos los miembros.',
    features: ['Reuniones semanales', 'Speed networking', 'Matching inteligente'],
  },
  {
    id: 2,
    icon: Handshake,
    title: 'Sistema de Referidos',
    subtitle: 'ROI comprobado',
    description: 'Plataforma exclusiva para intercambiar oportunidades de negocio. Cada referido es rastreado y reconocido.',
    features: ['Tracking digital', 'Reconocimientos', 'Métricas claras'],
  },
  {
    id: 3,
    icon: Calendar,
    title: 'Eventos Exclusivos',
    subtitle: 'Experiencias memorables',
    description: 'Desde conferencias con speakers internacionales hasta retiros de networking en destinos selectos.',
    features: ['Conferencias VIP', 'Retiros anuales', 'Galas de premiación'],
  },
  {
    id: 4,
    icon: GraduationCap,
    title: 'Educación Ejecutiva',
    subtitle: 'Crecimiento continuo',
    description: 'Talleres y masterclasses impartidos por expertos en negocios, finanzas, marketing y liderazgo.',
    features: ['Masterclasses', 'Certificaciones', 'Mentorías'],
  },
  {
    id: 5,
    icon: Megaphone,
    title: 'Visibilidad Premium',
    subtitle: 'Tu marca, amplificada',
    description: 'Promoción de tu negocio en nuestros canales, eventos y directorio exclusivo de miembros.',
    features: ['Spotlight mensual', 'Directorio VIP', 'Redes sociales'],
  },
  {
    id: 6,
    icon: Briefcase,
    title: 'Recursos Empresariales',
    subtitle: 'Herramientas de élite',
    description: 'Acceso a servicios de diseño, marketing y consultoría a tarifas preferenciales para miembros.',
    features: ['Descuentos exclusivos', 'Proveedores verificados', 'Soporte prioritario'],
  },
];

export default function ServicesPremium() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      id="servicios"
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ background: '#080c15' }}
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500/50" />
            <span className="text-amber-400/70 text-xs font-medium tracking-[0.3em] uppercase">
              Beneficios
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500/50" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extralight text-white leading-tight mb-6">
            Todo lo que Necesitas
            <br />
            <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
              para Crecer
            </span>
          </h2>

          <p className="text-lg text-white/40 font-light max-w-2xl mx-auto">
            Una membresía, infinitas posibilidades. Cada beneficio diseñado 
            para impulsar tu éxito empresarial.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative"
            >
              <div className={`
                relative h-full p-8 rounded-2xl border transition-all duration-500
                ${hoveredId === service.id 
                  ? 'bg-gradient-to-b from-amber-500/[0.08] to-transparent border-amber-500/20' 
                  : 'bg-white/[0.02] border-white/[0.04] hover:border-white/[0.08]'}
              `}>
                {/* Icon */}
                <div className={`
                  w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300
                  ${hoveredId === service.id 
                    ? 'bg-amber-500/20' 
                    : 'bg-white/[0.04]'}
                `}>
                  <service.icon 
                    size={26} 
                    className={`transition-colors duration-300 ${
                      hoveredId === service.id ? 'text-amber-400' : 'text-white/50'
                    }`}
                  />
                </div>

                {/* Content */}
                <div className="mb-6">
                  <p className="text-xs text-amber-400/60 tracking-wider uppercase mb-2">
                    {service.subtitle}
                  </p>
                  <h3 className="text-xl font-medium text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/40 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-white/30">
                      <Check size={14} className="text-amber-500/50" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover arrow */}
                <motion.div
                  className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={hoveredId === service.id ? { x: [0, 5, 0] } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <ArrowRight size={20} className="text-amber-400/50" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-white/30 font-light mb-6">
            ¿Listo para experimentar la diferencia?
          </p>
          <motion.a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 border border-amber-500/30 text-amber-400 rounded-full hover:bg-amber-500/10 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explorar Membresía
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
