import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  UserPlus, 
  Users, 
  Handshake, 
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Sparkles
} from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Únete a la Comunidad',
    description: 'Completa tu perfil profesional y cuéntanos sobre tu negocio. Te conectamos con empresarios afines a tu industria.',
    features: ['Perfil verificado', 'Matching inteligente', 'Acceso inmediato'],
    color: 'from-blue-500 to-blue-600',
  },
  {
    number: '02',
    icon: Users,
    title: 'Asiste a Eventos',
    description: 'Participa en reuniones mensuales, talleres y conferencias diseñadas para crear conexiones genuinas.',
    features: ['Eventos semanales', 'Networking estructurado', 'Grupos mastermind'],
    color: 'from-purple-500 to-purple-600',
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Crea Alianzas',
    description: 'Forma partnerships estratégicos, intercambia referidos y colabora en proyectos con otros miembros.',
    features: ['Sistema de referidos', 'Colaboraciones', 'Proyectos conjuntos'],
    color: 'from-gold-500 to-gold-600',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Multiplica tu Negocio',
    description: 'Observa cómo tu red se convierte en tu mayor activo. Más conexiones = más oportunidades.',
    features: ['ROI comprobado', 'Crecimiento sostenido', 'Comunidad de por vida'],
    color: 'from-green-500 to-green-600',
  },
];

const benefits = [
  'Acceso a +500 empresarios verificados',
  'Eventos exclusivos cada semana',
  'Sistema de referidos que funciona',
  'Herramientas de marketing incluidas',
  'Mentoría de empresarios exitosos',
  'Comunidad de apoyo 24/7',
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[#0d1424]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/[0.02] rounded-full blur-[100px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      <div className="container-custom relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-gradient-to-r from-amber-500 to-transparent" />
            <span className="text-amber-400/80 text-sm font-medium tracking-[0.2em] uppercase">Proceso</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-light mb-6">
            <span className="text-white">Cómo </span>
            <span className="gradient-text">Funciona</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-light">
            Un sistema probado para convertir conexiones en oportunidades de negocio reales
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-px bg-gradient-to-r from-white/10 to-transparent z-0" />
              )}

              <div className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-6 h-full hover:bg-white/[0.04] hover:border-amber-500/20 transition-all duration-300 relative z-10">
                {/* Number */}
                <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-[#0a0f1c] border border-amber-500/30 flex items-center justify-center">
                  <span className="text-sm font-bold text-amber-400">{step.number}</span>
                </div>

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <step.icon size={24} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-lg text-white mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm mb-4 font-light">{step.description}</p>

                {/* Features */}
                <ul className="space-y-2">
                  {step.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-white/40">
                      <CheckCircle size={14} className="text-amber-500/70" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 via-primary-500/20 to-gold-500/20 rounded-3xl blur-xl" />
          <div className="relative glass-card p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-heading font-bold text-2xl md:text-3xl text-white mb-4">
                  Todo lo que necesitas para hacer crecer tu negocio
                </h3>
                <p className="text-gray-400 mb-6">
                  Más que un grupo de networking, somos una plataforma completa de crecimiento empresarial.
                </p>
                <motion.a
                  href="#contacto"
                  className="btn-primary inline-flex"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Comenzar Ahora
                  <ArrowRight size={18} />
                </motion.a>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle size={16} className="text-gold-500" />
                    </div>
                    <span className="text-sm text-white">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
