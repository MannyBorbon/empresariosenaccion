import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, Play, Users, TrendingUp, Award, Sparkles, Handshake, DollarSign, Calendar } from 'lucide-react';
import NetworkBackground from '../ui/NetworkBackground';

const stats = [
  { icon: Users, value: 500, suffix: '+', label: 'Empresarios Activos' },
  { icon: Handshake, value: 2500, suffix: '+', label: 'Conexiones Creadas' },
  { icon: DollarSign, value: 15, suffix: 'M+', label: 'En Negocios Generados' },
  { icon: Calendar, value: 120, suffix: '+', label: 'Eventos Anuales' },
];

// Animated counter component
function AnimatedCounter({ value, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplayValue(Math.floor(v)),
    });
    return () => controls.stop();
  }, [value]);
  
  return <>{displayValue.toLocaleString()}{suffix}</>;
}

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background - Light & Elegant */}
      <div className="absolute inset-0">
        {/* Gradient Base - Warm and inviting */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-blue-50" />
        
        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-gold-200/40 to-amber-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-primary-200/30 to-blue-100/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-gradient-to-r from-gold-100/20 to-primary-100/20 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2" />
        
        {/* Interactive Network Sphere */}
        <NetworkBackground className="opacity-60" />
        
        {/* Subtle pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative container-custom pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gold-500/10 to-primary-500/10 border border-gold-300/30 mb-6 shadow-sm"
            >
              <Sparkles size={16} className="text-gold-600" />
              <span className="text-sm font-medium text-gray-700">La Red de Networking #1 en Arizona</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="heading-xl mb-6"
            >
              <span className="text-gray-900">Tu Red es Tu </span>
              <span className="gradient-text">Patrimonio</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-2xl sm:text-3xl font-heading font-semibold text-gray-700 mb-6"
            >
              Conecta. Colabora. <span className="text-gold-600">Crece.</span>
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-600 leading-relaxed mb-8 max-w-xl"
            >
              Únete a la comunidad exclusiva donde empresarios hispanos forjan alianzas estratégicas, 
              comparten oportunidades y multiplican sus negocios. <strong className="text-gray-900">Cada conexión es una puerta a nuevas posibilidades.</strong>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.a
                href="#contacto"
                className="btn-primary group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Únete Ahora
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.a>
              <motion.button
                className="btn-secondary group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play size={18} className="group-hover:scale-110 transition-transform" />
                <span>Ver Video</span>
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.label} 
                  className="bg-white/70 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 text-center group hover:bg-white hover:shadow-lg hover:shadow-gold-200/30 transition-all cursor-default"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-2 shadow-md shadow-gold-300/30">
                    <stat.icon size={20} className="text-white" />
                  </div>
                  <p className="font-heading font-bold text-xl text-gray-900">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-gold-300/30 via-primary-300/20 to-gold-300/30 rounded-3xl blur-2xl" />
              
              {/* Card */}
              <div className="relative bg-white rounded-3xl p-8 lg:p-10 shadow-xl shadow-gray-200/50 border border-gray-100">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gold-100 to-transparent rounded-bl-3xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-primary-100 to-transparent rounded-tr-3xl" />

                {/* Content */}
                <div className="relative">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-300/50">
                      <span className="font-display font-bold text-2xl text-white">EA</span>
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-xl text-gray-900">Próximo Evento</h3>
                      <p className="text-gold-600 font-medium">Reunión Mensual</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100">
                      <span className="text-gray-500">Fecha</span>
                      <span className="font-heading font-semibold text-gray-900">3 de Diciembre</span>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100">
                      <span className="text-gray-500">Hora</span>
                      <span className="font-heading font-semibold text-gray-900">9:00 AM</span>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100">
                      <span className="text-gray-500">Lugar</span>
                      <span className="font-heading font-semibold text-gray-900">Phoenix, AZ</span>
                    </div>
                  </div>

                  {/* Attendees */}
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-3">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-md"
                        >
                          {String.fromCharCode(65 + i)}
                        </div>
                      ))}
                      <div className="w-10 h-10 rounded-full bg-gold-100 border-2 border-white flex items-center justify-center text-xs font-bold text-gold-600 shadow-md">
                        +42
                      </div>
                    </div>
                    <motion.a
                      href="#eventos"
                      className="text-gold-600 font-heading font-semibold text-sm hover:text-gold-700 transition-colors flex items-center gap-1"
                      whileHover={{ x: 5 }}
                    >
                      Ver más <ArrowRight size={16} />
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <motion.div
              className="absolute -top-8 -right-8 bg-white rounded-2xl p-4 shadow-xl shadow-gray-200/50 border border-gray-100 hidden lg:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-md">
                  <TrendingUp size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Nuevos miembros</p>
                  <p className="font-heading font-bold text-gray-900">+23 este mes</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-4 -left-8 bg-white rounded-2xl p-4 shadow-xl shadow-gray-200/50 border border-gray-100 hidden lg:block"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-md">
                  <Award size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Satisfacción</p>
                  <p className="font-heading font-bold text-gray-900">100% positivo</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-gold-500"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
