import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle } from 'lucide-react';

const benefits = [
  'Acceso a una red de más de 500 empresarios verificados',
  'Reuniones semanales estructuradas de networking',
  'Sistema de referidos con seguimiento digital',
  'Eventos exclusivos y conferencias con speakers de alto nivel',
  'Directorio privado de miembros y sus servicios',
  'Herramientas de marketing y visibilidad para tu negocio',
];

export default function AboutProfessional() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="nosotros"
      ref={ref}
      className="py-24 md:py-32"
      style={{ background: '#0a0a0a' }}
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-amber-500 text-sm font-medium tracking-wide mb-4">
              Sobre Nosotros
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-white leading-tight mb-6">
              La red de networking empresarial más activa de Arizona
            </h2>
            <p className="text-lg text-white/50 font-light leading-relaxed mb-8">
              Desde 2014, hemos facilitado miles de conexiones entre empresarios 
              que buscan crecer sus negocios a través de relaciones genuinas y 
              oportunidades de colaboración.
            </p>
            <p className="text-white/40 font-light leading-relaxed">
              Nuestro enfoque se basa en la calidad sobre la cantidad. Cada miembro 
              es cuidadosamente evaluado para asegurar que comparte nuestros valores 
              de profesionalismo, integridad y compromiso con el éxito mutuo.
            </p>
          </motion.div>

          {/* Right column - Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/[0.02] border border-white/5 rounded-lg p-8 md:p-10"
          >
            <h3 className="text-xl font-medium text-white mb-8">
              Beneficios de la membresía
            </h3>
            <ul className="space-y-5">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <CheckCircle size={20} className="text-amber-500 mt-0.5 flex-shrink-0" />
                  <span className="text-white/70 font-light">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 pt-12 border-t border-white/5"
        >
          <p className="text-center text-white/30 text-sm mb-8">
            Empresas de nuestros miembros
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40">
            {['García Marketing', 'Rodríguez Construction', 'Tech Solutions AZ', 'Torres Legal', 'Phoenix Realty', 'Desert Finance'].map((company) => (
              <span key={company} className="text-white/60 text-sm font-light">
                {company}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
