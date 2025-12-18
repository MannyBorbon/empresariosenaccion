import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function StoryRefined() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="historia"
      ref={ref}
      className="py-32 md:py-40"
      style={{ background: '#ffffff' }}
    >
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          {/* Label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
            className="text-xs tracking-[0.3em] text-stone-400 uppercase mb-16 text-center"
          >
            Nuestra Historia
          </motion.p>

          {/* Main text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8 text-center"
          >
            <p className="text-2xl md:text-3xl font-serif font-light text-stone-700 leading-relaxed">
              En 2014, un pequeño grupo de empresarios en Phoenix 
              se reunió con una idea simple: crear un espacio donde 
              las relaciones genuinas pudieran florecer.
            </p>
            
            <p className="text-lg text-stone-500 font-light leading-relaxed">
              Diez años después, esa visión se ha convertido en una 
              comunidad de más de 500 líderes empresariales que comparten 
              valores, oportunidades y un compromiso inquebrantable 
              con la excelencia.
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="w-16 h-px bg-stone-200 mx-auto my-20"
          />

          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-center"
          >
            <p className="text-xl font-serif italic text-stone-600 mb-6">
              "Las mejores oportunidades nacen de las relaciones más auténticas."
            </p>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
