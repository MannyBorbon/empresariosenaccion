import { Linkedin } from 'lucide-react';

export default function FooterCorporate() {
  return (
    <footer className="py-12 border-t border-neutral-200" style={{ background: '#ffffff' }}>
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <span className="font-serif text-neutral-900">Empresarios en Acción</span>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#nosotros" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
                Nosotros
              </a>
              <a href="#servicios" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
                Servicios
              </a>
              <a href="#contacto" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
                Contacto
              </a>
            </nav>
          </div>
          
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-neutral-400 hover:text-neutral-600 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <span className="text-sm text-neutral-400">
              © {new Date().getFullYear()} Empresarios en Acción
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
