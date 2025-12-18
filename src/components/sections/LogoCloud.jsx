import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// Simulated company logos with elegant styling
const companies = [
  { name: 'García Marketing', initials: 'GM' },
  { name: 'Rodríguez Construction', initials: 'RC' },
  { name: 'Bella Vida Spa', initials: 'BV' },
  { name: 'Sánchez Auto', initials: 'SA' },
  { name: 'Tech Solutions', initials: 'TS' },
  { name: 'Torres Legal', initials: 'TL' },
  { name: 'Phoenix Realty', initials: 'PR' },
  { name: 'Desert Finance', initials: 'DF' },
];

export default function LogoCloud() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="relative py-24 overflow-hidden" style={{ background: '#030303' }}>
      {/* Borders */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />
      
      <div className="container-custom">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center text-white/20 text-xs tracking-[0.3em] uppercase mb-12"
        >
          Empresas que confían en nuestra comunidad
        </motion.p>

        {/* Infinite scroll logos */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030303] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030303] to-transparent z-10" />

          {/* Scrolling container */}
          <motion.div
            className="flex gap-16"
            animate={{ x: [0, -1200] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
          >
            {/* Double the logos for seamless loop */}
            {[...companies, ...companies, ...companies].map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex items-center gap-4 flex-shrink-0"
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
                  <span className="text-white/30 font-display font-medium text-sm">
                    {company.initials}
                  </span>
                </div>
                <span className="text-white/20 font-light text-sm whitespace-nowrap">
                  {company.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
