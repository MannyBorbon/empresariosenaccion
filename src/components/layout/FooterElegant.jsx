export default function FooterElegant() {
  return (
    <footer className="py-16 border-t border-stone-200" style={{ background: '#ffffff' }}>
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo */}
            <div>
              <span className="text-lg font-serif text-stone-900">
                Empresarios <em className="font-normal">en Acción</em>
              </span>
            </div>

            {/* Links */}
            <nav className="flex items-center gap-8">
              <a href="#nosotros" className="text-sm text-stone-500 hover:text-stone-900 transition-colors">
                Nosotros
              </a>
              <a href="#servicios" className="text-sm text-stone-500 hover:text-stone-900 transition-colors">
                Servicios
              </a>
              <a href="#contacto" className="text-sm text-stone-500 hover:text-stone-900 transition-colors">
                Contacto
              </a>
            </nav>
          </div>

          <div className="mt-12 pt-8 border-t border-stone-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-stone-400">
            <p>© {new Date().getFullYear()} Empresarios en Acción</p>
            <p>Phoenix, Arizona</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
