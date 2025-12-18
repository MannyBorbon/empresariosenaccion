import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Users, 
  Presentation, 
  TrendingUp, 
  Megaphone, 
  Globe, 
  Palette,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const services = [
  {
    icon: Users,
    title: 'Reuniones de Networking',
    description: 'Eventos estructurados donde cada minuto cuenta. Conoce a 10+ empresarios por evento con nuestro sistema de rotación.',
    features: ['Networking estructurado', 'Speed networking', 'Conexiones de calidad'],
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-500/10',
    highlight: 'Semanal',
  },
  {
    icon: Presentation,
    title: 'Grupos Mastermind',
    description: 'Grupos pequeños de 8-10 empresarios que se reúnen mensualmente para resolver retos y crecer juntos.',
    features: ['Grupos por industria', 'Accountability', 'Crecimiento conjunto'],
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-500/10',
    highlight: 'Exclusivo',
  },
  {
    icon: TrendingUp,
    title: 'Sistema de Referidos',
    description: 'Plataforma para dar y recibir referidos de negocios. Cada miembro se compromete a referir oportunidades.',
    features: ['Tracking de referidos', 'Recompensas', 'ROI medible'],
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-500/10',
    highlight: 'Alto ROI',
  },
  {
    icon: Megaphone,
    title: 'Promoción de Miembros',
    description: 'Destacamos tu negocio en nuestras redes, eventos y directorio. Visibilidad garantizada.',
    features: ['Spotlight mensual', 'Redes sociales', 'Newsletter'],
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-500/10',
    highlight: 'Incluido',
  },
  {
    icon: Globe,
    title: 'Toolbox Empresarial',
    description: 'Acceso a herramientas de diseño, marketing y web a precios exclusivos para miembros.',
    features: ['Diseño gráfico', 'Sitios web', 'Marketing digital'],
    color: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-cyan-500/10',
    highlight: '15% OFF',
  },
  {
    icon: Palette,
    title: 'Educación Continua',
    description: 'Talleres, conferencias y capacitaciones mensuales con expertos en diferentes áreas de negocio.',
    features: ['Speakers expertos', 'Talleres prácticos', 'Certificados'],
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-500/10',
    highlight: 'Mensual',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="servicios" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-primary-950/30 to-dark-950">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container-custom" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-sm font-medium mb-6">
            <Sparkles size={16} />
            Nuestros Servicios
          </span>
          <h2 className="heading-lg text-white mb-6">
            Soluciones <span className="gradient-text">Integrales</span> para tu Negocio
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ofrecemos un ecosistema completo de servicios diseñados para impulsar 
            el crecimiento y éxito de tu empresa.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full glass-card p-8 hover:bg-white/10 transition-all duration-500 overflow-hidden">
                {/* Highlight Badge */}
                {service.highlight && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-500/30">
                    <span className="text-xs font-bold text-gold-500">{service.highlight}</span>
                  </div>
                )}

                {/* Hover Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon size={28} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-xl text-white mb-3 group-hover:text-gold-500 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 size={16} className="text-gold-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.a
                  href="#contacto"
                  className="inline-flex items-center gap-2 text-gold-500 font-heading font-semibold text-sm group-hover:gap-3 transition-all duration-300"
                  whileHover={{ x: 5 }}
                >
                  Saber más
                  <ArrowRight size={16} />
                </motion.a>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass-card inline-flex flex-col sm:flex-row items-center gap-6 p-8">
            <div className="text-center sm:text-left">
              <h3 className="font-heading font-bold text-xl text-white mb-2">
                ¿Necesitas algo personalizado?
              </h3>
              <p className="text-gray-400">
                Contáctanos para discutir soluciones a la medida de tu negocio.
              </p>
            </div>
            <motion.a
              href="#contacto"
              className="btn-primary whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Contactar Ahora</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
