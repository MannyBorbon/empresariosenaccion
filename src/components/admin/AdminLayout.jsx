import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  Menu,
  X,
  BarChart3,
  Newspaper,
  DollarSign,
  Palette,
  MessageSquare,
  Shield,
  CreditCard,
  HelpCircle,
  Share2,
  Building,
  Megaphone,
  Briefcase,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

const getMenuItems = (counts = {}) => [
  { 
    section: 'Principal',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
      { icon: BarChart3, label: 'Analiticas', path: '/admin/analiticas' },
    ]
  },
  {
    section: 'Gestion',
    items: [
      { icon: Users, label: 'Miembros', path: '/admin/miembros', badge: counts.members || null },
      { icon: Building, label: 'Empresas', path: '/admin/empresas' },
      { icon: Share2, label: 'Red & Genealogia', path: '/admin/red' },
      { icon: Calendar, label: 'Eventos', path: '/admin/eventos' },
    ]
  },
  {
    section: 'Contenido',
    items: [
      { icon: Newspaper, label: 'Noticias', path: '/admin/noticias' },
      { icon: FileText, label: 'Recursos', path: '/admin/recursos' },
    ]
  },
  {
    section: 'Toolbox',
    items: [
      { icon: Briefcase, label: 'Caja de Herramientas', path: '/admin/toolbox' },
      { icon: Palette, label: 'Servicios', path: '/admin/toolbox/servicios' },
      { icon: CreditCard, label: 'Pagos', path: '/admin/toolbox/pagos' },
      { icon: DollarSign, label: 'Comisiones', path: '/admin/comisiones' },
    ]
  },
  {
    section: 'Sistema',
    items: [
      { icon: Shield, label: 'Roles & Permisos', path: '/admin/roles' },
      { icon: Settings, label: 'Configuracion', path: '/admin/configuracion' },
    ]
  },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [counts, setCounts] = useState({});
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    loadCounts();
    loadNotificationCounts();
  }, []);

  const loadNotificationCounts = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      
      // Load unread notifications
      const notifRes = await fetch(`${API_BASE}/notifications/unread.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const notifData = await notifRes.json();
      if (notifData.success) {
        setUnreadNotifications(notifData.count || 0);
      }

      // Load unread messages
      const msgRes = await fetch(`${API_BASE}/messages/unread.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const msgData = await msgRes.json();
      if (msgData.success) {
        setUnreadMessages(msgData.count || 0);
      }
    } catch (error) {
      console.error('Error loading notification counts:', error);
    }
  };

  const loadCounts = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin/stats.php?type=members`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setCounts({ members: data.total || 0 });
      }
    } catch (error) {
      console.error('Error loading counts:', error);
    }
  };

  const menuItems = getMenuItems(counts);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          width: sidebarOpen ? 280 : 80,
          x: mobileMenuOpen ? 0 : (typeof window !== 'undefined' && window.innerWidth < 1024 ? -280 : 0)
        }}
        className={`fixed left-0 top-0 h-screen bg-[#1e3a5f] z-50 flex flex-col shadow-xl
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-white/10">
          <Link to="/admin" className="flex items-center gap-3">
            <img src="/logo.png" alt="EA" className="h-10 w-auto" />
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="font-serif font-bold text-white text-sm">Empresarios</p>
                  <p className="text-[#d4af37] text-xs">Panel Admin</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((section) => (
            <div key={section.section} className="mb-6">
              {sidebarOpen && (
                <p className="px-4 mb-2 text-xs font-semibold text-white/40 uppercase tracking-wider">
                  {section.section}
                </p>
              )}
              <ul className="space-y-1 px-2">
                {section.items.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all relative ${
                          isActive
                            ? 'bg-[#d4af37] text-[#1e3a5f]'
                            : 'text-white/70 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <item.icon size={20} className="flex-shrink-0" />
                        {sidebarOpen && (
                          <span className="font-medium text-sm flex-1">{item.label}</span>
                        )}
                        {item.badge && sidebarOpen && (
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                            isActive ? 'bg-[#1e3a5f] text-white' : 'bg-[#d4af37] text-[#1e3a5f]'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                        {item.badge && !sidebarOpen && (
                          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#d4af37]" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-white/10 space-y-1">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/70 hover:bg-red-500/20 hover:text-red-300 transition-all w-full"
          >
            <LogOut size={20} />
            {sidebarOpen && <span className="font-medium text-sm">Cerrar Sesión</span>}
          </button>
          
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:flex items-center justify-center gap-3 px-3 py-2.5 rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-all w-full"
          >
            {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            {sidebarOpen && <span className="font-medium text-sm">Colapsar</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-[280px]' : 'lg:ml-[80px]'}`}>
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between px-4 lg:px-6 h-16">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Search */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
              <div className="relative w-full">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar miembros, eventos..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 border-0 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/admin/notificaciones')}
                className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title="Notificaciones"
              >
                <Bell size={20} className="text-gray-600" />
                {unreadNotifications > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                )}
              </button>
              <button 
                onClick={() => navigate('/admin/mensajes')}
                className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title="Mensajes"
              >
                <MessageSquare size={20} className="text-gray-600" />
                {unreadMessages > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#d4af37] rounded-full" />
                )}
              </button>
              <div className="w-px h-6 bg-gray-200 mx-2" />
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#1e3a5f] flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">{user?.initials || 'AD'}</span>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-gray-900">{user?.name || 'Admin'}</p>
                  <p className="text-xs text-gray-500">{user?.title || 'Administrador'}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
