import { motion } from 'framer-motion';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUpRight,
  Heart
} from 'lucide-react';

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

const quickLinks = [
  { name: 'Inicio', href: '#inicio' },
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Servicios', href: '#servicios' },
  { name: 'Eventos', href: '#eventos' },
  { name: 'Miembros', href: '#miembros' },
  { name: 'Contacto', href: '#contacto' },
];

const services = [
  { name: 'Networking Empresarial', href: '#' },
  { name: 'Conferencias y Talleres', href: '#' },
  { name: 'Mentoría de Negocios', href: '#' },
  { name: 'Marketing Digital', href: '#' },
  { name: 'Diseño Web', href: '#' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-dark-950 border-t border-white/5">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container-custom">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <motion.a 
              href="#inicio"
              className="flex items-center gap-3 group mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center">
                  <span className="font-display font-bold text-xl text-dark-950">EA</span>
                </div>
              </div>
              <div>
                <p className="font-heading font-bold text-lg text-white leading-none">Empresarios</p>
                <p className="font-heading text-sm text-gold-500 leading-none">en Acción</p>
              </div>
            </motion.a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Juntos crecemos, juntos ganamos. Somos una comunidad de empresarios 
              comprometidos con el éxito y el crecimiento mutuo.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:border-gold-500 hover:text-dark-950 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="group flex items-center gap-2 text-gray-400 hover:text-gold-500 transition-colors duration-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500/50 group-hover:bg-gold-500 transition-colors duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a 
                    href={service.href}
                    className="group flex items-center gap-2 text-gray-400 hover:text-gold-500 transition-colors duration-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500/50 group-hover:bg-gold-500 transition-colors duration-300" />
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-white mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-gray-400 hover:text-gold-500 transition-colors duration-300"
                >
                  <MapPin size={20} className="flex-shrink-0 mt-0.5" />
                  <span>2340 Grand Ave. Suite 7<br />Phoenix, AZ 85009</span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:+16025551234"
                  className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors duration-300"
                >
                  <Phone size={20} className="flex-shrink-0" />
                  <span>(602) 555-1234</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@empresariosenaccion.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors duration-300"
                >
                  <Mail size={20} className="flex-shrink-0" />
                  <span>info@empresariosenaccion.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {currentYear} Empresarios en Acción. Todos los derechos reservados.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Hecho con <Heart size={14} className="text-gold-500 fill-gold-500" /> en Phoenix, AZ
          </p>
        </div>
      </div>
    </footer>
  );
}
