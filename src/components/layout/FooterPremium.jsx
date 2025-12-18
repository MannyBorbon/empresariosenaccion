import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Instagram, Linkedin, Facebook, Twitter, ArrowUp, Mail, MapPin, Phone, Heart } from 'lucide-react';

const footerLinks = {
  empresa: [
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Eventos', href: '#eventos' },
    { name: 'Testimonios', href: '#testimonios' },
  ],
  recursos: [
    { name: 'Blog', href: '#' },
    { name: 'Podcast', href: '#' },
    { name: 'Directorio', href: '#' },
    { name: 'FAQ', href: '#' },
  ],
  legal: [
    { name: 'Privacidad', href: '#' },
    { name: 'Términos', href: '#' },
    { name: 'Cookies', href: '#' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export default function FooterPremium() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={ref} className="relative pt-24 pb-12 overflow-hidden" style={{ background: '#060910' }}>
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      
      {/* Newsletter section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="container-custom mb-20"
      >
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent" />
          <div className="absolute inset-0 bg-[#0a0f1c]/80" />
          
          <div className="relative p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-extralight text-white mb-3">
                Mantente Conectado
              </h3>
              <p className="text-white/40 font-light">
                Recibe noticias exclusivas y oportunidades de networking.
              </p>
            </div>
            
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 md:w-64 px-6 py-4 bg-white/[0.03] border border-white/[0.08] rounded-l-full text-white placeholder-white/30 focus:outline-none focus:border-amber-500/30"
              />
              <button className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-[#0a0f1c] font-medium rounded-r-full hover:shadow-[0_0_30px_rgba(251,191,36,0.2)] transition-shadow">
                Suscribir
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="container-custom relative">
        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <span className="font-display font-bold text-[#0a0f1c]">EA</span>
              </div>
              <div>
                <p className="font-heading font-semibold text-white text-sm tracking-wide">EMPRESARIOS</p>
                <p className="font-heading text-[10px] text-amber-400/70 tracking-[0.15em]">EN ACCIÓN</p>
              </div>
            </div>
            <p className="text-white/30 font-light text-sm leading-relaxed max-w-xs mb-8">
              La comunidad de networking empresarial más exclusiva de Arizona. 
              Donde las conexiones se convierten en oportunidades.
            </p>
            
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/[0.05] flex items-center justify-center hover:bg-amber-500/10 hover:border-amber-500/20 transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} className="text-white/40" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white/50 text-xs font-medium tracking-[0.2em] uppercase mb-6">
              Empresa
            </h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/30 hover:text-white text-sm font-light transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/50 text-xs font-medium tracking-[0.2em] uppercase mb-6">
              Recursos
            </h4>
            <ul className="space-y-3">
              {footerLinks.recursos.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/30 hover:text-white text-sm font-light transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/50 text-xs font-medium tracking-[0.2em] uppercase mb-6">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/30 hover:text-white text-sm font-light transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs font-light">
            © {new Date().getFullYear()} Empresarios en Acción. Todos los derechos reservados.
          </p>

          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-white/30 hover:text-white text-xs transition-colors"
            whileHover={{ y: -2 }}
          >
            Volver arriba
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
