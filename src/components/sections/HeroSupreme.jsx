import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { useRef, useEffect, useState, useMemo } from 'react';
import { ArrowRight, ArrowDown, Play, Pause, Volume2, VolumeX } from 'lucide-react';

// Ultra smooth easing
const luxuryEase = [0.16, 1, 0.3, 1];

// Morphing gradient background
function MorphingGradient() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute w-[200%] h-[200%] -left-1/2 -top-1/2"
        style={{
          background: `
            radial-gradient(ellipse 50% 80% at 20% 40%, rgba(251,191,36,0.08) 0%, transparent 50%),
            radial-gradient(ellipse 60% 50% at 80% 50%, rgba(59,130,246,0.04) 0%, transparent 50%),
            radial-gradient(ellipse 40% 60% at 40% 80%, rgba(251,191,36,0.05) 0%, transparent 50%),
            radial-gradient(ellipse 80% 40% at 70% 20%, rgba(139,92,246,0.03) 0%, transparent 50%)
          `,
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 120,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  );
}

// Luxury light rays
function LightRays() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-[200%] w-px origin-top"
          style={{
            left: `${15 + i * 18}%`,
            top: 0,
            background: `linear-gradient(to bottom, 
              transparent 0%, 
              rgba(251,191,36,${0.02 + i * 0.005}) 20%, 
              rgba(251,191,36,${0.04 + i * 0.01}) 50%, 
              rgba(251,191,36,${0.02 + i * 0.005}) 80%, 
              transparent 100%)`,
            transform: `rotate(${-15 + i * 8}deg)`,
          }}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 3, delay: 1 + i * 0.3, ease: luxuryEase }}
        />
      ))}
    </div>
  );
}

// Floating diamond particles
function DiamondParticles() {
  const particles = useMemo(() => 
    [...Array(40)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: 5 + Math.random() * 5,
      delay: Math.random() * 5,
      isGold: Math.random() > 0.7,
    })), []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.isGold 
              ? 'linear-gradient(135deg, #fbbf24, #f59e0b)' 
              : 'rgba(255,255,255,0.6)',
            borderRadius: '1px',
            transform: 'rotate(45deg)',
            boxShadow: p.isGold 
              ? '0 0 10px rgba(251,191,36,0.5)' 
              : '0 0 5px rgba(255,255,255,0.3)',
          }}
          animate={{
            y: [0, -60, 0],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// Cinematic letter-by-letter reveal
function LetterReveal({ text, delay = 0, className = '' }) {
  const letters = text.split('');
  
  return (
    <span className={className}>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          className="inline-block"
          style={{ 
            display: letter === ' ' ? 'inline' : 'inline-block',
            minWidth: letter === ' ' ? '0.3em' : 'auto',
          }}
          initial={{ opacity: 0, y: 50, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.8,
            delay: delay + i * 0.03,
            ease: luxuryEase,
          }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}

// Supreme magnetic button with liquid effect
function SupremeButton({ children, href, variant = 'primary' }) {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouse = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.15);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.15);
  };

  const springConfig = { damping: 15, stiffness: 200 };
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
        onMouseLeave={() => { reset(); setIsHovered(false); }}
        onMouseEnter={() => setIsHovered(true)}
        className="group relative inline-flex items-center justify-center"
        whileTap={{ scale: 0.97 }}
      >
        {/* Outer glow */}
        <motion.div
          className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background: 'linear-gradient(135deg, rgba(251,191,36,0.4), rgba(245,158,11,0.2))',
            filter: 'blur(20px)',
          }}
        />
        
        {/* Button body */}
        <div className="relative px-14 py-5 rounded-full overflow-hidden">
          {/* Gold gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400" />
          
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.4) 50%, transparent 80%)',
            }}
            animate={isHovered ? { x: ['0%', '200%'] } : {}}
            transition={{ duration: 1, ease: 'easeInOut' }}
          />
          
          {/* Inner highlight */}
          <div className="absolute inset-[1px] rounded-full bg-gradient-to-b from-white/20 to-transparent" />
          
          {/* Content */}
          <span className="relative flex items-center gap-4 text-[#030303] font-medium tracking-wide">
            {children}
            <motion.span
              animate={isHovered ? { x: 5 } : { x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ArrowRight size={18} />
            </motion.span>
          </span>
        </div>
      </motion.a>
    );
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouse}
      onMouseLeave={() => { reset(); setIsHovered(false); }}
      onMouseEnter={() => setIsHovered(true)}
      className="group relative inline-flex items-center gap-5 px-8 py-5"
      whileTap={{ scale: 0.97 }}
    >
      {/* Play button */}
      <div className="relative">
        <motion.div
          className="absolute -inset-2 rounded-full bg-amber-500/20 opacity-0 group-hover:opacity-100"
          animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <div className="relative w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-400/50 group-hover:bg-amber-400/5 transition-all duration-500">
          <Play size={18} className="text-white/60 group-hover:text-amber-400 ml-1 transition-colors duration-500" />
        </div>
      </div>
      <span className="text-white/40 group-hover:text-white/80 font-light tracking-widest text-sm uppercase transition-colors duration-500">
        {children}
      </span>
    </motion.a>
  );
}

// Animated counter with luxury styling
function LuxuryCounter({ value, suffix = '', label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useMotionValue(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isInView.set(true);
          const num = parseInt(value);
          const duration = 2500;
          const steps = 60;
          const increment = num / steps;
          let current = 0;
          
          const timer = setInterval(() => {
            current += increment;
            if (current >= num) {
              setCount(num);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center group">
      <motion.div 
        className="relative inline-block"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <span className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-white tracking-tight">
          {count.toLocaleString()}{suffix}
        </span>
        <motion.div
          className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </motion.div>
      <p className="mt-4 text-[10px] text-white/25 tracking-[0.3em] uppercase">{label}</p>
    </div>
  );
}

export default function HeroSupreme() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.4], [0, 100]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [1, 0.95]);
  const blur = useTransform(scrollYProgress, [0, 0.4], [0, 10]);

  return (
    <section
      ref={containerRef}
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: '#030303' }}
    >
      {/* Layered backgrounds */}
      <MorphingGradient />
      <LightRays />
      <DiamondParticles />

      {/* Vignette effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, #030303 100%)',
        }}
      />

      {/* Top accent */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(251,191,36,0.3) 50%, transparent 100%)',
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.5, ease: luxuryEase }}
      />

      {/* Main content */}
      <motion.div
        style={{ opacity, y, scale, filter: `blur(${blur}px)` }}
        className="relative container-custom py-32 z-10"
      >
        <div className="max-w-6xl mx-auto text-center">
          {/* Pre-title with animated lines */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="flex items-center justify-center gap-8 mb-20"
          >
            <motion.div
              className="h-px w-24 origin-right"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(251,191,36,0.5))' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.8, ease: luxuryEase }}
            />
            <motion.span
              className="text-amber-400/50 text-[10px] font-light tracking-[0.5em] uppercase"
              initial={{ opacity: 0, letterSpacing: '0.8em' }}
              animate={{ opacity: 1, letterSpacing: '0.5em' }}
              transition={{ duration: 1.5, delay: 1 }}
            >
              Networking de Élite
            </motion.span>
            <motion.div
              className="h-px w-24 origin-left"
              style={{ background: 'linear-gradient(90deg, rgba(251,191,36,0.5), transparent)' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.8, ease: luxuryEase }}
            />
          </motion.div>

          {/* Main headline with letter animation */}
          <h1 className="mb-12" style={{ perspective: '1000px' }}>
            <div className="overflow-hidden mb-4">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 0.8, ease: luxuryEase }}
              >
                <span className="block text-[clamp(2.5rem,7vw,6rem)] font-display font-extralight text-white leading-[1.1] tracking-tight">
                  Donde el Éxito
                </span>
              </motion.div>
            </div>
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 1, ease: luxuryEase }}
              >
                <span 
                  className="block text-[clamp(2.5rem,7vw,6rem)] font-display font-extralight leading-[1.1] tracking-tight"
                  style={{
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fcd34d 25%, #f59e0b 50%, #fcd34d 75%, #fef3c7 100%)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: 'shimmer 4s linear infinite',
                  }}
                >
                  se Conecta
                </span>
              </motion.div>
            </div>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.4, ease: luxuryEase }}
            className="text-base md:text-lg text-white/30 font-extralight max-w-xl mx-auto mb-20 leading-relaxed tracking-wide"
          >
            Una comunidad exclusiva de líderes empresariales.
            <br />
            <span className="text-white/50">Relaciones que transforman negocios.</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.6, ease: luxuryEase }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-32"
          >
            <SupremeButton href="#contacto" variant="primary">
              Solicitar Membresía
            </SupremeButton>
            <SupremeButton href="#nosotros" variant="secondary">
              Nuestra Historia
            </SupremeButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="relative"
          >
            {/* Stats border */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16">
              <LuxuryCounter value="500" suffix="+" label="Miembros Activos" />
              <LuxuryCounter value="15" suffix="M" label="En Negocios" />
              <LuxuryCounter value="10" suffix="+" label="Años de Excelencia" />
              <LuxuryCounter value="100" suffix="%" label="Satisfacción" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <motion.div
          className="w-px h-16 origin-top"
          style={{ background: 'linear-gradient(to bottom, rgba(251,191,36,0.5), transparent)' }}
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className="text-[8px] text-white/20 tracking-[0.5em] uppercase">Scroll</span>
      </motion.div>

      {/* CSS for shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      `}</style>
    </section>
  );
}
