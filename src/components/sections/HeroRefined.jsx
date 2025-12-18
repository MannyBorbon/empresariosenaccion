import { motion, animate, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';

// Import photos
import hero1 from '/fotos externas/hero 1.jpg';
import hero2 from '/fotos externas/hero 2.jpg';
import hero3 from '/fotos externas/hero 3.jpg';
import hero4 from '/fotos externas/hero 4.jpg';
import hero5 from '/fotos externas/hero 5.jpg';
import hero6 from '/fotos externas/hero 6.jpg';

const photos = [hero1, hero2, hero3, hero4, hero5, hero6];

// Animated counter
function Counter({ value, suffix = '' }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const ctrl = animate(0, value, {
      duration: 2,
      onUpdate: v => setCount(Math.floor(v)),
    });
    return () => ctrl.stop();
  }, [value]);
  return <>{count.toLocaleString()}{suffix}</>;
}

// Premium Network Sphere with Emerging Photos
function NetworkSphere() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const nodesRef = useRef([]);
  const photosStateRef = useRef([]);
  const [visiblePhotos, setVisiblePhotos] = useState([]);
  const timeRef = useRef(0);
  
  // Preload images
  const loadedImagesRef = useRef([]);
  useEffect(() => {
    photos.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      loadedImagesRef.current[i] = img;
    });
  }, []);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    
    const ctx = canvas.getContext('2d');
    let width, height, centerX, centerY, sphereRadius;
    
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.scale(dpr, dpr);
      
      // Responsive positioning
      const isMobile = width < 1024;
      centerX = isMobile ? width * 0.62 : width * 0.68;
      centerY = isMobile ? height * 0.78 : height * 0.5;
      sphereRadius = isMobile 
        ? Math.min(width * 0.30, height * 0.15) 
        : Math.min(width * 0.30, height * 0.36);
      
      // Create nodes with specific positions for photos
      const nodes = [];
      const rings = 4;
      
      // Photo nodes - specific positions on outer ring
      const photoPositions = [
        { angle: -0.4, ring: 3 },
        { angle: 0.8, ring: 3 },
        { angle: 2.2, ring: 3 },
        { angle: 3.5, ring: 2 },
        { angle: 4.8, ring: 3 },
        { angle: 5.8, ring: 2 },
      ];
      
      photoPositions.forEach((pos, i) => {
        const ringRadius = sphereRadius * (0.5 + (pos.ring / rings) * 0.5);
        nodes.push({
          id: `photo-${i}`,
          baseAngle: pos.angle,
          ringRadius: ringRadius,
          x: centerX + Math.cos(pos.angle) * ringRadius,
          y: centerY + Math.sin(pos.angle) * ringRadius,
          size: 8,
          rotationSpeed: 0.15 + (pos.ring * 0.05), // Velocidad de rotación
          phase: Math.random() * Math.PI * 2,
          ring: pos.ring,
          isPhotoNode: true,
          photoIndex: i,
        });
      });
      
      // Regular nodes
      for (let ring = 0; ring < rings; ring++) {
        const ringRadius = sphereRadius * (0.25 + (ring / rings) * 0.75);
        const count = 6 + ring * 3;
        
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + ring * 0.4;
          // Alternar dirección de rotación por anillo
          const direction = ring % 2 === 0 ? 1 : -1;
          nodes.push({
            id: `node-${ring}-${i}`,
            baseAngle: angle,
            ringRadius: ringRadius,
            x: centerX + Math.cos(angle) * ringRadius,
            y: centerY + Math.sin(angle) * ringRadius,
            size: 3 + Math.random() * 2,
            rotationSpeed: (0.08 + ring * 0.03) * direction, // Velocidad variable por anillo
            phase: Math.random() * Math.PI * 2,
            ring: ring,
          });
        }
      }
      
      // Center node
      nodes.push({
        id: 'center',
        baseX: centerX,
        baseY: centerY,
        x: centerX,
        y: centerY,
        size: 12,
        speed: 0.05,
        phase: 0,
        ring: -1,
        isCenter: true,
      });
      
      nodesRef.current = nodes;
      
      // Initialize photo states
      photosStateRef.current = photoPositions.map((_, i) => ({
        active: false,
        progress: 0,
        lastShown: -10000,
      }));
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    // Photo timing
    let lastPhotoTime = 0;
    let currentPhotoIndex = 0;
    const photoInterval = 3000;
    const photoDuration = 2500;
    
    const draw = (timestamp) => {
      if (!width) {
        animationRef.current = requestAnimationFrame(draw);
        return;
      }
      
      ctx.clearRect(0, 0, width, height);
      timeRef.current += 0.008;
      const time = timeRef.current;
      
      const nodes = nodesRef.current;
      
      // Update node positions with rotation
      nodes.forEach(n => {
        if (n.isCenter) {
          // Centro permanece fijo pero pulsa suavemente
          n.x = centerX;
          n.y = centerY;
        } else {
          // Calcular nueva posición rotada
          const currentAngle = n.baseAngle + time * n.rotationSpeed;
          const wobble = Math.sin(time * 2 + n.phase) * 3; // Pequeño movimiento ondulante
          const currentRadius = n.ringRadius + wobble;
          
          n.x = centerX + Math.cos(currentAngle) * currentRadius;
          n.y = centerY + Math.sin(currentAngle) * currentRadius;
        }
      });
      
      // Photo timing logic
      if (timestamp - lastPhotoTime > photoInterval) {
        lastPhotoTime = timestamp;
        photosStateRef.current[currentPhotoIndex] = {
          active: true,
          startTime: timestamp,
          progress: 0,
        };
        currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
      }
      
      // Update photo states and collect visible photos
      const newVisiblePhotos = [];
      photosStateRef.current.forEach((state, i) => {
        if (state.active) {
          const elapsed = timestamp - state.startTime;
          if (elapsed > photoDuration) {
            state.active = false;
            state.progress = 0;
          } else {
            state.progress = elapsed / photoDuration;
            const photoNode = nodes.find(n => n.isPhotoNode && n.photoIndex === i);
            if (photoNode) {
              newVisiblePhotos.push({
                index: i,
                x: photoNode.x,
                y: photoNode.y,
                progress: state.progress,
              });
            }
          }
        }
      });
      setVisiblePhotos(newVisiblePhotos);
      
      // Draw orbital rings (rotating effect)
      for (let ring = 0; ring < 4; ring++) {
        const ringRadius = sphereRadius * (0.25 + (ring / 4) * 0.75);
        const ringRotation = time * (0.1 + ring * 0.02) * (ring % 2 === 0 ? 1 : -1);
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(30, 58, 95, ${0.05 + ring * 0.02})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // Draw moving arc segment on each ring
        const arcLength = Math.PI * 0.4;
        ctx.beginPath();
        ctx.arc(centerX, centerY, ringRadius, ringRotation, ringRotation + arcLength);
        const gradient = ctx.createLinearGradient(
          centerX + Math.cos(ringRotation) * ringRadius,
          centerY + Math.sin(ringRotation) * ringRadius,
          centerX + Math.cos(ringRotation + arcLength) * ringRadius,
          centerY + Math.sin(ringRotation + arcLength) * ringRadius
        );
        gradient.addColorStop(0, 'rgba(212, 175, 55, 0)');
        gradient.addColorStop(0.5, `rgba(212, 175, 55, ${0.15 + ring * 0.05})`);
        gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      
      // Draw connections
      ctx.lineCap = 'round';
      nodes.forEach((n, i) => {
        nodes.forEach((m, j) => {
          if (i >= j) return;
          const d = Math.hypot(m.x - n.x, m.y - n.y);
          const maxDist = (n.isCenter || m.isCenter) ? sphereRadius * 0.8 : 60;
          
          if (d < maxDist) {
            const opacity = (1 - d / maxDist) * ((n.isCenter || m.isCenter) ? 0.35 : 0.12);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            
            if (n.isCenter || m.isCenter) {
              ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
              ctx.lineWidth = 2;
            } else {
              ctx.strokeStyle = `rgba(30, 58, 95, ${opacity})`;
              ctx.lineWidth = 1;
            }
            ctx.stroke();
          }
        });
      });
      
      // Draw nodes
      nodes.forEach(n => {
        // Skip photo nodes that have active photos
        const hasActivePhoto = n.isPhotoNode && photosStateRef.current[n.photoIndex]?.active;
        
        ctx.beginPath();
        ctx.arc(n.x, n.y, hasActivePhoto ? n.size * 1.5 : n.size, 0, Math.PI * 2);
        
        if (n.isCenter) {
          const gradient = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.size * 1.5);
          gradient.addColorStop(0, 'rgba(212, 175, 55, 1)');
          gradient.addColorStop(0.7, 'rgba(212, 175, 55, 0.8)');
          gradient.addColorStop(1, 'rgba(212, 175, 55, 0.4)');
          ctx.fillStyle = gradient;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.7)';
          ctx.shadowBlur = 25;
          ctx.fill();
          ctx.shadowBlur = 0;
        } else if (n.isPhotoNode) {
          if (hasActivePhoto) {
            // Glowing ring for active photo node
            ctx.strokeStyle = 'rgba(212, 175, 55, 0.8)';
            ctx.lineWidth = 3;
            ctx.shadowColor = 'rgba(212, 175, 55, 0.6)';
            ctx.shadowBlur = 15;
            ctx.stroke();
            ctx.shadowBlur = 0;
          } else {
            ctx.fillStyle = 'rgba(30, 58, 95, 0.7)';
            ctx.fill();
          }
        } else {
          ctx.fillStyle = `rgba(30, 58, 95, ${0.4 + n.ring * 0.1})`;
          ctx.fill();
        }
      });
      
      animationRef.current = requestAnimationFrame(draw);
    };
    
    animationRef.current = requestAnimationFrame(draw);
    
    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);
  
  // Easing function for smooth animation
  const easeOutBack = (x) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };
  
  const easeInBack = (x) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return c3 * x * x * x - c1 * x * x;
  };
  
  return (
    <div ref={containerRef} className="absolute inset-0">
      <canvas ref={canvasRef} className="absolute inset-0" />
      
      {/* Emerging Photos */}
      {visiblePhotos.map(({ index, x, y, progress }) => {
        // Animation phases: emerge (0-0.3), hold (0.3-0.7), retract (0.7-1)
        let scale, opacity, yOffset;
        
        if (progress < 0.25) {
          // Emerge phase
          const t = progress / 0.25;
          scale = easeOutBack(t) * 1;
          opacity = t;
          yOffset = (1 - easeOutBack(t)) * 30;
        } else if (progress < 0.75) {
          // Hold phase with subtle float
          scale = 1 + Math.sin((progress - 0.25) * Math.PI * 4) * 0.03;
          opacity = 1;
          yOffset = Math.sin((progress - 0.25) * Math.PI * 2) * 3;
        } else {
          // Retract phase
          const t = (progress - 0.75) / 0.25;
          scale = 1 - easeInBack(t);
          opacity = 1 - t;
          yOffset = easeInBack(t) * 30;
        }
        
        return (
          <div
            key={index}
            className="absolute pointer-events-none"
            style={{
              left: x,
              top: y,
              transform: `translate(-50%, -50%) translateY(${-yOffset}px) scale(${scale})`,
              opacity,
              zIndex: 10,
            }}
          >
            {/* Outer glow ring */}
            <div 
              className="absolute rounded-full"
              style={{
                inset: -8,
                background: 'radial-gradient(circle, rgba(212,175,55,0.4) 0%, rgba(212,175,55,0) 70%)',
                animation: 'pulse 1.5s ease-in-out infinite',
              }}
            />
            
            {/* Connection line to node */}
            <div
              className="absolute left-1/2 top-full w-0.5 bg-gradient-to-b from-[#d4af37] to-transparent"
              style={{
                height: yOffset + 10,
                transform: 'translateX(-50%)',
                opacity: opacity * 0.6,
              }}
            />
            
            {/* Photo container */}
            <div 
              className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden"
              style={{
                boxShadow: `
                  0 0 0 3px #d4af37,
                  0 0 20px rgba(212,175,55,0.5),
                  0 10px 40px rgba(30,58,95,0.3)
                `,
              }}
            >
              <img 
                src={photos[index]} 
                alt=""
                className="w-full h-full object-cover"
              />
              
              {/* Shine effect */}
              <div 
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent"
                style={{
                  transform: `translateX(${(progress * 200) - 100}%)`,
                }}
              />
            </div>
          </div>
        );
      })}
      
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default function HeroRefined() {
  return (
    <section id="inicio" className="relative min-h-[120vh] lg:min-h-screen bg-white overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/20" />
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231e3a5f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <NetworkSphere />
      </div>

      {/* Content */}
      <div className="relative">
        <div className="container-custom min-h-screen flex items-center">
          <div className="w-full max-w-2xl py-32 lg:py-40">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#1e3a5f]/5 to-[#d4af37]/5 border border-[#1e3a5f]/10 mb-8 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
              <span className="text-sm font-semibold text-[#1e3a5f] tracking-wide">La Red de Networking #1 en Arizona</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[#1e3a5f] leading-[1.05] mb-8"
            >
              Tu Red es Tu
              <br />
              <span className="relative">
                <span className="text-[#d4af37]">Patrimonio</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 10C50 4 150 2 298 6" stroke="#d4af37" strokeWidth="3" strokeLinecap="round" opacity="0.3"/>
                </svg>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-[#1e3a5f]/60 mb-12 max-w-xl leading-relaxed font-light"
            >
              Únete a la comunidad exclusiva donde empresarios hispanos forjan 
              <span className="text-[#1e3a5f] font-medium"> alianzas estratégicas</span> y 
              <span className="text-[#1e3a5f] font-medium"> multiplican sus negocios</span>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4 mb-16"
            >
              <a
                href="#contacto"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#1e3a5f] text-white font-semibold rounded-full hover:bg-[#152a45] transition-all shadow-lg shadow-[#1e3a5f]/20 hover:shadow-xl hover:shadow-[#1e3a5f]/30 hover:-translate-y-0.5"
              >
                Únete Ahora
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="group inline-flex items-center gap-3 px-8 py-4 bg-white border-2 border-[#1e3a5f]/10 text-[#1e3a5f] font-semibold rounded-full hover:border-[#d4af37] hover:bg-[#d4af37]/5 transition-all shadow-sm hover:shadow-md">
                <span className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center group-hover:bg-[#d4af37]/20 transition-colors">
                  <Play size={16} className="text-[#d4af37] ml-0.5" />
                </span>
                Ver Video
              </button>
            </motion.div>

            {/* Stats Row - More Premium */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-6 lg:gap-10 p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-[#1e3a5f]/5 shadow-sm"
            >
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-[#1e3a5f]"><Counter value={500} suffix="+" /></p>
                <p className="text-sm text-[#1e3a5f]/50 font-medium mt-1">Empresarios</p>
              </div>
              <div className="w-px bg-gradient-to-b from-transparent via-[#1e3a5f]/20 to-transparent" />
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-[#1e3a5f]"><Counter value={2500} suffix="+" /></p>
                <p className="text-sm text-[#1e3a5f]/50 font-medium mt-1">Conexiones</p>
              </div>
              <div className="w-px bg-gradient-to-b from-transparent via-[#1e3a5f]/20 to-transparent" />
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-[#d4af37]">$<Counter value={15} suffix="M" /></p>
                <p className="text-sm text-[#1e3a5f]/50 font-medium mt-1">En Negocios</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-[#1e3a5f]/20 flex justify-center pt-2">
          <motion.div
            className="w-1 h-2 rounded-full bg-[#d4af37]"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
