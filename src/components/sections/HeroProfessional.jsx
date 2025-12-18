import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

// Professional easing - subtle and refined
const professionalEase = [0.25, 0.1, 0.25, 1];

export default function HeroProfessional() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  return (
    <section
      ref={containerRef}
      id="inicio"
      className="relative min-h-screen flex items-center"
      style={{ background: '#0a0a0a' }}
    >
      {/* Subtle gradient overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(120,119,198,0.08) 0%, transparent 50%)',
        }}
      />

      {/* Clean horizontal line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Content */}
      <motion.div 
        style={{ opacity, y }} 
        className="relative container-custom"
      >
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: professionalEase }}
            className="text-amber-500 text-sm font-medium tracking-wide mb-8"
          >
            Networking Empresarial en Arizona
          </motion.p>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: professionalEase }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-light text-white leading-[1.1] tracking-tight mb-8"
          >
            Conexiones que
            <br />
            <span className="text-white/90">impulsan resultados</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: professionalEase }}
            className="text-lg md:text-xl text-white/50 font-light max-w-2xl mb-12 leading-relaxed"
          >
            Una comunidad de más de 500 líderes empresariales generando 
            oportunidades de negocio reales. Más de $15 millones en 
            transacciones facilitadas.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: professionalEase }}
            className="flex flex-wrap items-center gap-6"
          >
            <a
              href="#contacto"
              className="inline-flex items-center gap-3 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-medium rounded transition-colors duration-200"
            >
              Solicitar información
              <ArrowRight size={18} />
            </a>
            <a
              href="#nosotros"
              className="inline-flex items-center gap-3 px-8 py-4 text-white/70 hover:text-white font-medium transition-colors duration-200"
            >
              Conocer más
            </a>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-24 pt-12 border-t border-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { value: '500+', label: 'Miembros activos' },
              { value: '$15M+', label: 'En negocios generados' },
              { value: '10+', label: 'Años de trayectoria' },
              { value: '98%', label: 'Tasa de renovación' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-display font-light text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={24} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
