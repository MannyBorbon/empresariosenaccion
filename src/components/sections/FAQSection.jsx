import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: '¿Cuál es el proceso de admisión?',
    answer: 'El proceso incluye una solicitud inicial, una entrevista con nuestro equipo, y la aprobación del comité de membresía. Buscamos empresarios comprometidos con el networking de calidad y el crecimiento mutuo.',
  },
  {
    question: '¿Cuánto cuesta la membresía?',
    answer: 'Ofrecemos diferentes niveles de membresía adaptados a las necesidades de cada empresario. Contáctanos para recibir información detallada sobre precios y beneficios de cada nivel.',
  },
  {
    question: '¿Qué tipo de eventos organizan?',
    answer: 'Organizamos desayunos semanales de networking, conferencias mensuales con speakers de alto nivel, retiros ejecutivos anuales, y eventos sociales exclusivos para miembros y sus familias.',
  },
  {
    question: '¿Cómo funciona el sistema de referidos?',
    answer: 'Cada miembro puede dar y recibir referidos a través de nuestra plataforma. Rastreamos cada referido y reconocemos a los miembros más activos con premios y beneficios especiales.',
  },
  {
    question: '¿Puedo asistir a un evento antes de unirme?',
    answer: 'Sí, ofrecemos una visita de cortesía para que conozcas nuestra comunidad. Podrás asistir a un desayuno de networking y conocer a algunos de nuestros miembros.',
  },
  {
    question: '¿Qué industrias están representadas?',
    answer: 'Tenemos miembros de más de 50 industrias diferentes: construcción, tecnología, servicios financieros, salud, legal, marketing, bienes raíces, y muchas más.',
  },
];

function FAQItem({ faq, isOpen, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-white/[0.05] last:border-0"
    >
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className={`text-lg font-light transition-colors duration-300 ${
          isOpen ? 'text-amber-400' : 'text-white group-hover:text-white/80'
        }`}>
          {faq.question}
        </span>
        <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
          isOpen 
            ? 'border-amber-500/30 bg-amber-500/10' 
            : 'border-white/10 group-hover:border-white/20'
        }`}>
          {isOpen ? (
            <Minus size={18} className="text-amber-400" />
          ) : (
            <Plus size={18} className="text-white/40" />
          )}
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-white/40 font-light leading-relaxed max-w-3xl">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1020 0%, #080c15 100%)' }}
    >
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-amber-500/[0.02] blur-[100px] -translate-y-1/2" />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-gradient-to-r from-amber-500 to-transparent" />
              <span className="text-amber-400/70 text-xs font-medium tracking-[0.3em] uppercase">
                FAQ
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-display font-extralight text-white leading-tight mb-6">
              Preguntas
              <br />
              <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                Frecuentes
              </span>
            </h2>

            <p className="text-lg text-white/40 font-light leading-relaxed mb-8">
              Todo lo que necesitas saber sobre nuestra comunidad de networking empresarial.
            </p>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
              <p className="text-white/60 font-light mb-4">
                ¿No encuentras lo que buscas?
              </p>
              <a 
                href="#contacto" 
                className="text-amber-400 font-medium hover:text-amber-300 transition-colors"
              >
                Contáctanos directamente →
              </a>
            </div>
          </motion.div>

          {/* Right - FAQ Items */}
          <div>
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
