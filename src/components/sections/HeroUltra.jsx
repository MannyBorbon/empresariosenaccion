import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight, ArrowDown, Play } from 'lucide-react';

// Cinematic text reveal
function CinematicText({ children, delay = 0 }) {
  return (
    <span className="inline-block overflow-hidden">
      <motion.span
        className="inline-block"
        initial={{ y: '120%', rotateX: -80 }}
        animate={{ y: 0, rotateX: 0 }}
        transition={{ 
          duration: 1.2, 
          delay, 
          ease: [0.16, 1, 0.3, 1] 
        }}
        style={{ transformOrigin: 'top' }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// Luxury magnetic button
function LuxuryButton({ children, href, variant = 'primary' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouse = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.1);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.1);
  };

  const springConfig = { damping: 20, stiffness: 300 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  if (variant === 'primary') {
    return (
      <motion.a
        ref={ref}
        href={href}
        style={{ x: springX, y: springY }}
        onMouseMove={handleMouse}
        onMouseLeave={reset}
        className="group relative inline-flex items-center gap-4 px-12 py-5"
        whileTap={{ scale: 0.98 }}
      >
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 rounded-full" />
        <div className="absolute inset-[2px] bg-gradient-to-r from-amber-400 to-amber-500 rounded-full" />
        
        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 rounded-full overflow-hidden"
          initial={false}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
            initial={{ x: '-200%' }}
            whileHover={{ x: '200%' }}
            transition={{ duration: 0.8 }}
          />
        </motion.div>

        {/* Content */}
        <span className="relative text-[#050508] font-medium tracking-wide">
          {children}
        </span>
        <ArrowRight size={18} className="relative text-[#050508] group-hover:translate-x-1 transition-transform" />
      </motion.a>
    );
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      className="group relative inline-flex items-center gap-4 px-8 py-5"
      whileTap={{ scale: 0.98 }}
    >
      <span className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-400/50 group-hover:bg-amber-400/5 transition-all duration-500">
        <Play size={18} className="text-white/60 group-hover:text-amber-400 ml-1 transition-colors" />
      </span>
      <span className="text-white/50 group-hover:text-white font-light tracking-wide transition-colors">
        {children}
      </span>
    </motion.a>
  );
}

// Floating 3D orbs
function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main golden orb */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(251,191,36,0.15) 0%, rgba(251,191,36,0.05) 30%, transparent 70%)',
          top: '-20%',
          right: '-15%',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      {/* Secondary blue orb */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
          bottom: '10%',
          left: '-10%',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Accent orb */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(251,191,36,0.1) 0%, transparent 70%)',
          top: '60%',
          right: '20%',
          filter: 'blur(30px)',
        }}
        animate={{
          y: [0, -50, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />
    </div>
  );
}

// Animated grid lines
function GridLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Vertical lines */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`v-${i}`}
          className="absolute top-0 bottom-0 w-px"
          style={{ 
            left: `${15 + i * 14}%`,
            background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.03) 20%, rgba(255,255,255,0.03) 80%, transparent)',
          }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
      
      {/* Horizontal accent lines */}
      <motion.div
        className="absolute left-0 right-0 h-px top-[30%]"
        style={{ background: 'linear-gradient(to right, transparent, rgba(251,191,36,0.1) 20%, rgba(251,191,36,0.1) 80%, transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, delay: 1 }}
      />
      <motion.div
        className="absolute left-0 right-0 h-px bottom-[25%]"
        style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.03) 30%, rgba(255,255,255,0.03) 70%, transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, delay: 1.2 }}
      />
    </div>
  );
}

// Floating particles
function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0 ? 'rgba(251,191,36,0.6)' : 'rgba(255,255,255,0.3)',
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export default function HeroUltra() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <section
      ref={containerRef}
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #080a10 50%, #0a0d15 100%)' }}
    >
      <FloatingOrbs />
      <GridLines />
      <Particles />

      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(251,191,36,0.3), transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
      />

      <motion.div 
        style={{ opacity, y, scale }} 
        className="relative container-custom py-32"
      >
        <div className="max-w-6xl mx-auto text-center">
          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex items-center justify-center gap-6 mb-16"
          >
            <motion.div 
              className="h-px w-20 bg-gradient-to-r from-transparent to-amber-500/50"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <span className="text-amber-400/60 text-[11px] font-medium tracking-[0.4em] uppercase">
              Networking Empresarial de Élite
            </span>
            <motion.div 
              className="h-px w-20 bg-gradient-to-l from-transparent to-amber-500/50"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </motion.div>

          {/* Main headline */}
          <h1 className="mb-10" style={{ perspective: '1000px' }}>
            <span className="block text-[clamp(3rem,8vw,7rem)] font-display font-light text-white leading-[1.05] tracking-tight">
              <CinematicText delay={0.4}>Donde el Éxito</CinematicText>
            </span>
            <span className="block text-[clamp(3rem,8vw,7rem)] font-display font-light leading-[1.05] tracking-tight mt-2">
              <CinematicText delay={0.6}>
                <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                  se Conecta
                </span>
              </CinematicText>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-lg md:text-xl text-white/35 font-light max-w-2xl mx-auto mb-16 leading-relaxed tracking-wide"
          >
            Una comunidad exclusiva de líderes empresariales en Arizona.
            <br className="hidden md:block" />
            Relaciones que transforman negocios.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-32"
          >
            <LuxuryButton href="#contacto" variant="primary">
              Solicitar Membresía
            </LuxuryButton>
            <LuxuryButton href="#nosotros" variant="secondary">
              Ver Nuestra Historia
            </LuxuryButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16 border-t border-white/[0.04]"
          >
            {[
              { value: '500+', label: 'Miembros Activos' },
              { value: '$15M+', label: 'Negocios Generados' },
              { value: '10+', label: 'Años de Excelencia' },
              { value: '100%', label: 'Satisfacción' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.7 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-display font-light text-white mb-2 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-[10px] text-white/25 tracking-[0.25em] uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[9px] text-white/20 tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} className="text-white/20" />
        </motion.div>
      </motion.div>
    </section>
  );
}
