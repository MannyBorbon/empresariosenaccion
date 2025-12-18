import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Users, Handshake, Calendar, Award, ChevronDown } from 'lucide-react';

// Elegant 3D Network Sphere Component
function NetworkSphere() {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);
    
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.35;
    
    // Create points on a sphere
    const points = [];
    const numPoints = 80;
    
    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;
      
      points.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      });
    }
    
    let rotation = 0;
    
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      rotation += 0.003;
      
      // Rotate and project points
      const projected = points.map(p => {
        // Rotate around Y axis
        const x = p.x * Math.cos(rotation) - p.z * Math.sin(rotation);
        const z = p.x * Math.sin(rotation) + p.z * Math.cos(rotation);
        const y = p.y;
        
        // Project to 2D
        const scale = 1 / (1 - z * 0.3);
        return {
          x: centerX + x * radius * scale,
          y: centerY + y * radius * scale,
          z: z,
          scale: scale,
        };
      });
      
      // Sort by z for proper layering
      projected.sort((a, b) => a.z - b.z);
      
      // Draw connections
      projected.forEach((p1, i) => {
        projected.forEach((p2, j) => {
          if (i >= j) return;
          
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 100) {
            const opacity = (1 - dist / 100) * 0.15 * ((p1.z + p2.z + 2) / 4);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(251, 191, 36, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      
      // Draw points
      projected.forEach(p => {
        const opacity = (p.z + 1) / 2;
        const size = 2 + p.scale;
        
        // Glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 3);
        gradient.addColorStop(0, `rgba(251, 191, 36, ${opacity * 0.8})`);
        gradient.addColorStop(1, 'rgba(251, 191, 36, 0)');
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Core
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
      });
      
      requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => window.removeEventListener('resize', resize);
  }, []);
  
  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.6 }}
    />
  );
}

const stats = [
  { value: '500+', label: 'Miembros Activos', icon: Users },
  { value: '$15M+', label: 'Negocios Generados', icon: Handshake },
  { value: '120+', label: 'Eventos al Año', icon: Calendar },
  { value: '100%', label: 'Satisfacción', icon: Award },
];

export default function HeroNew() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0f1c]">
      {/* Sophisticated Background */}
      <div className="absolute inset-0">
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1c] via-[#0d1424] to-[#0a0f1c]" />
        
        {/* Subtle radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-amber-500/[0.03] rounded-full blur-[100px]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/[0.02] rounded-full blur-[80px]" />
        
        {/* Network Sphere */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] hidden lg:block">
          <NetworkSphere />
        </div>
        
        {/* Elegant line accents */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container-custom pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Elegant badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 mb-8"
          >
            <div className="h-px w-12 bg-gradient-to-r from-amber-500 to-transparent" />
            <span className="text-amber-400/80 text-sm font-medium tracking-[0.2em] uppercase">
              Networking Empresarial de Élite
            </span>
          </motion.div>

          {/* Main heading - elegant typography */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-light leading-[1.1] mb-8"
          >
            <span className="text-white">Donde las </span>
            <span className="font-normal gradient-text">Conexiones</span>
            <br />
            <span className="text-white">se Convierten en </span>
            <span className="font-normal gradient-text">Oportunidades</span>
          </motion.h1>

          {/* Refined description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/60 leading-relaxed mb-12 max-w-2xl font-light"
          >
            Una comunidad exclusiva de empresarios visionarios en Arizona. 
            Construimos relaciones que transforman negocios y generan resultados extraordinarios.
          </motion.p>

          {/* CTA Buttons - refined */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-6 mb-20"
          >
            <motion.a
              href="#contacto"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-[#0a0f1c] font-heading font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(251,191,36,0.3)]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Solicitar Membresía</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
            
            <motion.button
              className="group inline-flex items-center gap-3 px-6 py-4 text-white/70 hover:text-white font-heading font-medium transition-colors"
              whileHover={{ x: 5 }}
            >
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-500/50 group-hover:bg-amber-500/10 transition-all">
                <Play size={16} className="ml-0.5" />
              </div>
              <span>Ver Nuestra Historia</span>
            </motion.button>
          </motion.div>

          {/* Stats - elegant minimal design */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-white/[0.08]"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <stat.icon size={18} className="text-amber-500/60" />
                  <span className="text-3xl font-display font-light text-white">{stat.value}</span>
                </div>
                <p className="text-sm text-white/40 font-light">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={24} className="text-white/30" />
      </motion.div>
    </section>
  );
}
