import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Palette, 
  Globe, 
  Megaphone, 
  Camera, 
  FileText, 
  Printer,
  ArrowRight,
  Sparkles,
  Zap,
  Gift
} from 'lucide-react';

const toolboxServices = [
  {
    icon: Palette,
    name: 'Diseño Gráfico',
    description: 'Logos, tarjetas, flyers, posts para redes',
    price: '$300',
    months: 3,
  },
  {
    icon: Globe,
    name: 'Sitios Web',
    description: 'Diseño y desarrollo de tu sitio profesional',
    price: '$500',
    months: 5,
  },
  {
    icon: Megaphone,
    name: 'Marketing Digital',
    description: 'Redes sociales, ads, SEO, email marketing',
    price: '$400',
    months: 4,
  },
  {
    icon: Camera,
    name: 'Foto & Video',
    description: 'Sesiones fotográficas, videos promocionales',
    price: '$300',
    months: 3,
  },
  {
    icon: Printer,
    name: 'Impresión',
    description: 'Tarjetas, flyers, banners, merchandising',
    price: '$200',
    months: 2,
  },
  {
    icon: FileText,
    name: 'Documentos',
    description: 'Propuestas, facturas, presentaciones',
    price: '$100',
    months: 1,
  },
];

export default function ToolboxPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="toolbox" ref={ref} className="py-24 lg:py-32 bg-[#1e3a5f]">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-6"
          >
            <Sparkles size={16} className="text-[#d4af37]" />
            <span className="text-sm font-medium text-white/80">Exclusivo para Miembros</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white leading-[1.2] mb-6"
          >
            Toolbox: Todo lo que tu negocio necesita
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/60 max-w-2xl mx-auto mb-6"
          >
            Como miembro, tienes acceso a servicios profesionales con 
            <span className="text-[#d4af37] font-semibold"> 15% de descuento</span> y 
            atención prioritaria.
          </motion.p>
          
          {/* Payment plans badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 rounded-full border border-white/20"
          >
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-[#d4af37]">$100</span>
              <span className="text-white/60 text-sm">/mes</span>
            </div>
            <div className="w-px h-6 bg-white/20" />
            <span className="text-white/80 text-sm">Planes de pago disponibles en todos los servicios</span>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {toolboxServices.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              className="group bg-white/5 rounded-xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-[#d4af37] flex items-center justify-center mb-4">
                <service.icon size={22} className="text-[#1e3a5f]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{service.name}</h3>
              <p className="text-sm text-white/50 mb-4">{service.description}</p>
              
              {/* Pricing */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-[#d4af37] font-bold text-xl">{service.price}</span>
                  <span className="text-white/40 text-xs line-through">
                    ${Math.round(parseInt(service.price.replace('$', '')) * 1.15)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">
                    $100/mes × {service.months} {service.months === 1 ? 'mes' : 'meses'}
                  </span>
                  <ArrowRight size={16} className="text-white/30 group-hover:text-[#d4af37] group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/5 rounded-xl p-8 md:p-10"
        >
          <div className="grid md:grid-cols-4 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#d4af37] flex items-center justify-center flex-shrink-0">
                <Gift size={20} className="text-[#1e3a5f]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">15% de Descuento</h4>
                <p className="text-sm text-white/50">En todos los servicios</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#d4af37] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#1e3a5f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Pagos Mensuales</h4>
                <p className="text-sm text-white/50">$100/mes sin intereses</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#d4af37] flex items-center justify-center flex-shrink-0">
                <Zap size={20} className="text-[#1e3a5f]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Atención Prioritaria</h4>
                <p className="text-sm text-white/50">Respuesta en 24 horas</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#d4af37] flex items-center justify-center flex-shrink-0">
                <Sparkles size={20} className="text-[#1e3a5f]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Crédito Inicial</h4>
                <p className="text-sm text-white/50">$50 al unirte</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#d4af37] text-[#1e3a5f] font-semibold rounded-full hover:bg-[#c9a432] transition-colors"
          >
            Quiero acceso al Toolbox
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
