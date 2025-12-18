import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const footerLinks = {
  empresa: [
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Testimonios', href: '#testimonios' },
    { name: 'Contacto', href: '#contacto' },
  ],
  recursos: [
    { name: 'Blog', href: '#' },
    { name: 'Eventos', href: '#' },
    { name: 'FAQ', href: '#' },
    { name: 'Directorio', href: '#' },
  ],
  legal: [
    { name: 'Privacidad', href: '#' },
    { name: 'Términos', href: '#' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export default function FooterRefined() {
  return (
    <footer className="py-16 border-t border-stone-200" style={{ background: '#ffffff' }}>
      <div className="container-custom">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/logo.png" 
                alt="Empresarios en Acción" 
                className="h-12 w-auto"
              />
              <span className="text-lg font-serif font-semibold text-[#1e3a5f]">
                Empresarios en Acción
              </span>
            </div>
            <p className="text-stone-500 leading-relaxed mb-6 max-w-sm">
              La comunidad de networking empresarial más importante de Arizona. 
              Conectando líderes desde 2014.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:text-gold-600 hover:border-gold-300 transition-colors"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-medium text-stone-900 mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-stone-500 hover:text-stone-900 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-stone-900 mb-4">Recursos</h4>
            <ul className="space-y-3">
              {footerLinks.recursos.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-stone-500 hover:text-stone-900 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-stone-900 mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-stone-500 hover:text-stone-900 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-stone-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-stone-500">
            © {new Date().getFullYear()} Empresarios en Acción. Todos los derechos reservados.
          </p>
          <p className="text-sm text-stone-400">
            Phoenix, Arizona
          </p>
        </div>
      </div>
    </footer>
  );
}
