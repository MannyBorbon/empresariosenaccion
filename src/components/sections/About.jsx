import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Eye, Heart, Zap, Users, Lightbulb, Shield, Rocket } from 'lucide-react';

const values = [
  {
    icon: Users,
    title: 'Conexiones Reales',
    description: 'No coleccionamos tarjetas. Creamos relaciones de negocios que generan resultados.',
  },
  {
    icon: Lightbulb,
    title: 'Referidos Activos',
    description: 'Cada miembro se compromete a dar y recibir referidos. Es nuestra cultura.',
  },
  {
    icon: Shield,
    title: 'Miembros Verificados',
    description: 'Solo aceptamos empresarios serios y comprometidos. Calidad sobre cantidad.',
  },
  {
    icon: Rocket,
    title: 'Resultados Medibles',
    description: 'Tracking de referidos, ROI comprobado. Sabemos que el networking funciona.',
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="nosotros" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800/50">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-primary-400/5 rounded-full blur-[80px]" />
      </div>

      <div className="relative container-custom" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-sm font-medium mb-6">
            Sobre Nosotros
          </span>
          <h2 className="heading-lg text-white mb-6">
            Donde los <span className="gradient-text">Negocios Suceden</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Desde 2014, hemos conectado a más de 500 empresarios hispanos en Arizona. 
            Nuestra misión es simple: <strong className="text-white">que cada miembro multiplique su negocio a través de conexiones estratégicas.</strong>
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border-2 border-gold-500/20 rounded-3xl" />
              <div className="absolute -inset-8 border border-gold-500/10 rounded-3xl" />
              
              {/* Main Image Container */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary-900 to-dark-900">
                {/* Placeholder for image - using gradient design */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center shadow-gold">
                      <span className="font-display font-bold text-5xl text-dark-950">EA</span>
                    </div>
                    <p className="font-heading font-bold text-2xl text-white">Empresarios en Acción</p>
                    <p className="text-gold-500">Desde 2014</p>
                  </div>
                </div>
                
                {/* Overlay Pattern */}
                <div 
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                    backgroundSize: '24px 24px'
                  }}
                />
              </div>

              {/* Floating Stats */}
              <motion.div
                className="absolute -right-6 top-1/4 glass-card p-4"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
                    <Target size={24} className="text-dark-950" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-2xl text-white">10+</p>
                    <p className="text-sm text-gray-400">Años de Experiencia</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -left-6 bottom-1/4 glass-card p-4"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                    <Heart size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-2xl text-white">500+</p>
                    <p className="text-sm text-gray-400">Miembros Activos</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Mission */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center">
                  <Target size={20} className="text-gold-500" />
                </div>
                <h3 className="font-heading font-bold text-xl text-white">Nuestra Misión</h3>
              </div>
              <p className="text-gray-400 leading-relaxed pl-13">
                Empoderar a empresarios hispanos en Arizona proporcionando una plataforma 
                de networking, educación y recursos que impulsen el crecimiento sostenible 
                de sus negocios y comunidades.
              </p>
            </div>

            {/* Vision */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center">
                  <Eye size={20} className="text-primary-400" />
                </div>
                <h3 className="font-heading font-bold text-xl text-white">Nuestra Visión</h3>
              </div>
              <p className="text-gray-400 leading-relaxed pl-13">
                Ser la comunidad empresarial hispana más influyente y exitosa del suroeste 
                de Estados Unidos, reconocida por transformar vidas y crear oportunidades 
                de prosperidad para todos nuestros miembros.
              </p>
            </div>

            {/* CTA */}
            <motion.a
              href="#contacto"
              className="btn-primary inline-flex"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <Zap size={18} />
                Conoce Más
              </span>
            </motion.a>
          </motion.div>
        </div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              variants={itemVariants}
              className="group glass-card p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-600/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <value.icon size={28} className="text-gold-500" />
              </div>
              <h4 className="font-heading font-bold text-lg text-white mb-2">{value.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
