import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Linkedin,
  Facebook,
  Instagram,
  Calendar,
  Users,
  Award,
  Briefcase,
  Edit,
  Share2,
  MessageSquare,
  Star,
  TrendingUp,
  CheckCircle,
  Building,
  Clock,
  ExternalLink,
  Camera,
  Plus,
} from 'lucide-react';

// Mock data for services offered
const servicesOffered = [
  { id: 1, name: 'Consultoría de Marketing', description: 'Estrategias personalizadas para tu negocio' },
  { id: 2, name: 'Gestión de Redes Sociales', description: 'Manejo profesional de tus perfiles' },
  { id: 3, name: 'Campañas Publicitarias', description: 'Facebook Ads, Google Ads, Instagram' },
];

// Mock data for portfolio
const portfolio = [
  { id: 1, title: 'Campaña Navidad 2023', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400', category: 'Marketing' },
  { id: 2, title: 'Rebranding Empresa XYZ', image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400', category: 'Branding' },
  { id: 3, title: 'Sitio Web E-commerce', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400', category: 'Web' },
];

// Mock testimonials
const testimonials = [
  { id: 1, name: 'Roberto Méndez', company: 'Méndez Auto', text: 'Excelente trabajo, muy profesional y resultados increíbles.', rating: 5 },
  { id: 2, name: 'Carmen Silva', company: 'Silva Designs', text: 'Superó nuestras expectativas. Altamente recomendado.', rating: 5 },
];

// Mock activity
const recentActivity = [
  { id: 1, type: 'event', text: 'Asistió a Reunión Mensual', date: 'Hace 2 días' },
  { id: 2, type: 'connection', text: 'Se conectó con Carlos Rodríguez', date: 'Hace 5 días' },
  { id: 3, type: 'achievement', text: 'Obtuvo insignia "Networker Activo"', date: 'Hace 1 semana' },
];

export default function BusinessProfile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: 'Acerca de' },
    { id: 'services', label: 'Servicios' },
    { id: 'portfolio', label: 'Portafolio' },
    { id: 'testimonials', label: 'Testimonios' },
    { id: 'activity', label: 'Actividad' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cover Image */}
      <div className="relative h-48 md:h-64 lg:h-80 bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200')] bg-cover bg-center opacity-20" />
        <button className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors">
          <Camera size={18} />
          <span className="hidden sm:inline">Cambiar portada</span>
        </button>
      </div>

      <div className="container-custom -mt-20 relative z-10 pb-12">
        {/* Profile Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-6"
        >
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-[#1e3a5f] flex items-center justify-center border-4 border-white shadow-lg">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <span className="text-4xl md:text-5xl font-bold text-[#d4af37]">
                      {user?.initials || user?.name?.charAt(0)}
                    </span>
                  )}
                </div>
                <button className="absolute bottom-2 right-2 w-8 h-8 bg-[#d4af37] rounded-full flex items-center justify-center text-[#1e3a5f] shadow-lg hover:bg-[#c9a432] transition-colors">
                  <Camera size={16} />
                </button>
                {/* Verified Badge */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                  <CheckCircle size={16} className="text-white" />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h1 className="text-2xl md:text-3xl font-bold text-[#1e3a5f]">{user?.name}</h1>
                      <span className="px-2.5 py-1 bg-[#d4af37]/20 text-[#b8960c] text-xs font-semibold rounded-full">
                        Premium
                      </span>
                    </div>
                    <p className="text-lg text-gray-600 mb-1">{user?.title || 'CEO & Fundador'}</p>
                    <p className="text-[#1e3a5f] font-semibold flex items-center gap-2">
                      <Building size={18} />
                      {user?.company || 'Mi Empresa'}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] transition-colors">
                      <MessageSquare size={18} />
                      Mensaje
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 border-2 border-[#1e3a5f] text-[#1e3a5f] rounded-lg hover:bg-[#1e3a5f]/5 transition-colors">
                      <Share2 size={18} />
                      Compartir
                    </button>
                    <button className="p-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <Edit size={18} className="text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={16} className="text-[#d4af37]" />
                    {user?.location || 'Phoenix, AZ'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase size={16} className="text-[#d4af37]" />
                    {user?.industry || 'Marketing Digital'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={16} className="text-[#d4af37]" />
                    Miembro desde {user?.memberSince || '2020'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={16} className="text-[#d4af37]" />
                    {user?.connections || 127} conexiones
                  </span>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-3 mt-4">
                  {user?.website && (
                    <a href={user.website} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-lg hover:bg-[#1e3a5f] hover:text-white transition-colors">
                      <Globe size={18} />
                    </a>
                  )}
                  {user?.linkedin && (
                    <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-lg hover:bg-[#0077b5] hover:text-white transition-colors">
                      <Linkedin size={18} />
                    </a>
                  )}
                  <a href="#" className="p-2 bg-gray-100 rounded-lg hover:bg-[#1877f2] hover:text-white transition-colors">
                    <Facebook size={18} />
                  </a>
                  <a href="#" className="p-2 bg-gray-100 rounded-lg hover:bg-gradient-to-r hover:from-[#f09433] hover:to-[#dc2743] hover:text-white transition-colors">
                    <Instagram size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-100">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#1e3a5f]">127</p>
                <p className="text-sm text-gray-500">Conexiones</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#1e3a5f]">24</p>
                <p className="text-sm text-gray-500">Referidos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#1e3a5f]">48</p>
                <p className="text-sm text-gray-500">Eventos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#d4af37]">4.9</p>
                <p className="text-sm text-gray-500">Calificación</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-100">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[120px] px-6 py-4 text-sm font-medium transition-colors relative ${
                    activeTab === tab.id
                      ? 'text-[#1e3a5f]'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4af37]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tab Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'about' && (
              <>
                {/* Bio */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-[#1e3a5f]">Acerca de</h2>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Edit size={16} className="text-gray-400" />
                    </button>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {user?.bio || 'Especialista en marketing digital con más de 15 años de experiencia ayudando a empresas a crecer. Apasionado por las estrategias innovadoras y el desarrollo de negocios. Fundador de una agencia de marketing que ha trabajado con más de 200 empresas en Arizona.'}
                  </p>
                </motion.div>

                {/* Skills */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-[#1e3a5f]">Habilidades</h2>
                    <button className="flex items-center gap-1 text-sm text-[#d4af37] hover:underline">
                      <Plus size={16} />
                      Agregar
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(user?.skills || ['Marketing Digital', 'SEO', 'Redes Sociales', 'Branding', 'Estrategia', 'Google Ads', 'Facebook Ads']).map((skill, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-[#1e3a5f]/5 text-[#1e3a5f] rounded-full text-sm font-medium hover:bg-[#1e3a5f]/10 transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Achievements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                >
                  <h2 className="text-lg font-bold text-[#1e3a5f] mb-4">Logros y Reconocimientos</h2>
                  <div className="space-y-4">
                    {(user?.achievements || ['Top 10 Empresarios 2023', 'Premio Innovación 2022', 'Mejor Networker 2021']).map((achievement, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#d4af37]/10 to-transparent rounded-xl">
                        <div className="w-12 h-12 bg-[#d4af37] rounded-xl flex items-center justify-center flex-shrink-0">
                          <Award size={24} className="text-[#1e3a5f]" />
                        </div>
                        <div>
                          <p className="font-semibold text-[#1e3a5f]">{achievement}</p>
                          <p className="text-sm text-gray-500">Empresarios en Acción</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}

            {activeTab === 'services' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-[#1e3a5f]">Servicios que Ofrezco</h2>
                  <button className="flex items-center gap-1 text-sm text-[#d4af37] hover:underline">
                    <Plus size={16} />
                    Agregar servicio
                  </button>
                </div>
                <div className="space-y-4">
                  {servicesOffered.map((service) => (
                    <div key={service.id} className="p-4 border border-gray-200 rounded-xl hover:border-[#d4af37] transition-colors">
                      <h3 className="font-semibold text-[#1e3a5f] mb-1">{service.name}</h3>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'portfolio' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-[#1e3a5f]">Portafolio</h2>
                  <button className="flex items-center gap-1 text-sm text-[#d4af37] hover:underline">
                    <Plus size={16} />
                    Agregar proyecto
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {portfolio.map((item) => (
                    <div key={item.id} className="group relative rounded-xl overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <div>
                          <p className="text-white font-semibold">{item.title}</p>
                          <p className="text-white/70 text-sm">{item.category}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'testimonials' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <h2 className="text-lg font-bold text-[#1e3a5f] mb-6">Testimonios</h2>
                <div className="space-y-4">
                  {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} size={16} className="text-[#d4af37] fill-[#d4af37]" />
                        ))}
                      </div>
                      <p className="text-gray-600 italic mb-3">"{testimonial.text}"</p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#1e3a5f] rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-semibold">
                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-[#1e3a5f]">{testimonial.name}</p>
                          <p className="text-sm text-gray-500">{testimonial.company}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'activity' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <h2 className="text-lg font-bold text-[#1e3a5f] mb-6">Actividad Reciente</h2>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        activity.type === 'event' ? 'bg-blue-100 text-blue-600' :
                        activity.type === 'connection' ? 'bg-green-100 text-green-600' :
                        'bg-[#d4af37]/20 text-[#d4af37]'
                      }`}>
                        {activity.type === 'event' ? <Calendar size={18} /> :
                         activity.type === 'connection' ? <Users size={18} /> :
                         <Award size={18} />}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700">{activity.text}</p>
                        <p className="text-sm text-gray-400">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <h2 className="text-lg font-bold text-[#1e3a5f] mb-4">Información de Contacto</h2>
              <div className="space-y-4">
                <a href={`mailto:${user?.email}`} className="flex items-center gap-3 text-gray-600 hover:text-[#1e3a5f] transition-colors">
                  <Mail size={18} className="text-[#d4af37]" />
                  <span className="text-sm">{user?.email || 'email@example.com'}</span>
                </a>
                <a href={`tel:${user?.phone}`} className="flex items-center gap-3 text-gray-600 hover:text-[#1e3a5f] transition-colors">
                  <Phone size={18} className="text-[#d4af37]" />
                  <span className="text-sm">{user?.phone || '(602) 555-1234'}</span>
                </a>
                <a href={user?.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-[#1e3a5f] transition-colors">
                  <Globe size={18} className="text-[#d4af37]" />
                  <span className="text-sm truncate">{user?.website || 'www.miempresa.com'}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>

            {/* Similar Profiles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <h2 className="text-lg font-bold text-[#1e3a5f] mb-4">Perfiles Similares</h2>
              <div className="space-y-4">
                {[
                  { name: 'Carlos Rodríguez', company: 'Rodríguez Construction', initials: 'CR' },
                  { name: 'Ana López', company: 'López Consulting', initials: 'AL' },
                  { name: 'Roberto Méndez', company: 'Méndez Auto', initials: 'RM' },
                ].map((profile, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1e3a5f] rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-semibold">{profile.initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#1e3a5f] truncate">{profile.name}</p>
                      <p className="text-sm text-gray-500 truncate">{profile.company}</p>
                    </div>
                    <button className="text-sm text-[#d4af37] hover:underline">Conectar</button>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* QR Code Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] rounded-xl p-6 text-white"
            >
              <h2 className="font-bold mb-2">Comparte tu Perfil</h2>
              <p className="text-white/70 text-sm mb-4">Escanea el código QR para ver este perfil</p>
              <div className="bg-white p-4 rounded-xl inline-block">
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-400 text-xs">QR Code</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
