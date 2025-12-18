import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import {
  Search,
  Filter,
  UserPlus,
  UserCheck,
  MessageSquare,
  Building2,
  MapPin,
  Star,
  Users,
  TrendingUp,
  Award,
  ChevronDown,
  X,
  Send,
  Linkedin,
  Globe,
  Mail,
  Phone,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { getMemberLevel } from '../../data/achievements';

// Mock data for network members
const networkMembers = [
  {
    id: 'user-2',
    name: 'Carlos Rodríguez',
    initials: 'CR',
    title: 'Director General',
    company: 'Rodríguez Construction',
    industry: 'Construcción',
    location: 'Phoenix, AZ',
    bio: 'Líder en la industria de la construcción con proyectos residenciales y comerciales.',
    points: 1820,
    connections: 89,
    referrals: 8,
    connectionStatus: 'connected',
    mutualConnections: 12,
    skills: ['Construcción', 'Gestión de Proyectos', 'Liderazgo'],
  },
  {
    id: 'user-3',
    name: 'Ana Martínez',
    initials: 'AM',
    title: 'Fundadora',
    company: 'Bella Vida Spa',
    industry: 'Salud y Belleza',
    location: 'Scottsdale, AZ',
    bio: 'Emprendedora apasionada por el bienestar y la belleza.',
    points: 980,
    connections: 45,
    referrals: 5,
    connectionStatus: 'connected',
    mutualConnections: 8,
    skills: ['Spa', 'Bienestar', 'Emprendimiento'],
  },
  {
    id: 'user-4',
    name: 'Roberto Sánchez',
    initials: 'RS',
    title: 'Presidente',
    company: 'Sánchez Auto Group',
    industry: 'Automotriz',
    location: 'Mesa, AZ',
    bio: 'Empresario automotriz con más de 20 años en la industria.',
    points: 2100,
    connections: 120,
    referrals: 15,
    connectionStatus: 'pending',
    mutualConnections: 5,
    skills: ['Automotriz', 'Ventas', 'Gestión'],
  },
  {
    id: 'user-5',
    name: 'Laura Hernández',
    initials: 'LH',
    title: 'CEO',
    company: 'Tech Solutions AZ',
    industry: 'Tecnología',
    location: 'Tempe, AZ',
    bio: 'Innovadora en tecnología, ayudando a empresas a digitalizarse.',
    points: 1450,
    connections: 67,
    referrals: 7,
    connectionStatus: 'none',
    mutualConnections: 15,
    skills: ['Tecnología', 'Innovación', 'Consultoría'],
  },
  {
    id: 'user-6',
    name: 'Miguel Torres',
    initials: 'MT',
    title: 'Director',
    company: 'Torres Real Estate',
    industry: 'Bienes Raíces',
    location: 'Phoenix, AZ',
    bio: 'Experto en bienes raíces comerciales y residenciales.',
    points: 890,
    connections: 34,
    referrals: 3,
    connectionStatus: 'none',
    mutualConnections: 9,
    skills: ['Bienes Raíces', 'Inversiones', 'Negociación'],
  },
  {
    id: 'user-7',
    name: 'Patricia Vega',
    initials: 'PV',
    title: 'Consultora',
    company: 'Vega Consulting',
    industry: 'Consultoría',
    location: 'Phoenix, AZ',
    bio: 'Consultora de negocios especializada en estrategia y crecimiento.',
    points: 1200,
    connections: 56,
    referrals: 4,
    connectionStatus: 'none',
    mutualConnections: 7,
    skills: ['Consultoría', 'Estrategia', 'Crecimiento'],
  },
];

const industries = ['Todas', 'Marketing Digital', 'Construcción', 'Salud y Belleza', 'Automotriz', 'Tecnología', 'Bienes Raíces', 'Consultoría'];

export default function NetworkPage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('Todas');
  const [activeTab, setActiveTab] = useState('discover');
  const [selectedMember, setSelectedMember] = useState(null);
  const [members, setMembers] = useState(networkMembers);

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = selectedIndustry === 'Todas' || member.industry === selectedIndustry;
    
    if (activeTab === 'connections') {
      return matchesSearch && matchesIndustry && member.connectionStatus === 'connected';
    } else if (activeTab === 'pending') {
      return matchesSearch && matchesIndustry && member.connectionStatus === 'pending';
    }
    return matchesSearch && matchesIndustry;
  });

  const handleConnect = (memberId) => {
    setMembers(members.map(m => 
      m.id === memberId ? { ...m, connectionStatus: 'pending' } : m
    ));
  };

  const handleAccept = (memberId) => {
    setMembers(members.map(m => 
      m.id === memberId ? { ...m, connectionStatus: 'connected' } : m
    ));
  };

  const myConnections = members.filter(m => m.connectionStatus === 'connected').length;
  const pendingRequests = members.filter(m => m.connectionStatus === 'pending').length;

  return (
    <div className="min-h-screen bg-dark-950">
      <Sidebar isAdmin={false} />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="Mi Red" 
          subtitle="Conecta con empresarios y expande tu red de contactos"
        />

        <main className="p-6">
          {/* Stats */}
          <div className="grid sm:grid-cols-4 gap-4 mb-6">
            <div className="glass-card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Users size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{myConnections}</p>
                  <p className="text-xs text-gray-400">Conexiones</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center">
                  <Clock size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{pendingRequests}</p>
                  <p className="text-xs text-gray-400">Pendientes</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                  <UserPlus size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{user?.referrals || 0}</p>
                  <p className="text-xs text-gray-400">Referidos</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <TrendingUp size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">+15%</p>
                  <p className="text-xs text-gray-400">Este mes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs and Filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('discover')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'discover' ? 'bg-gold-500 text-dark-950' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                Descubrir
              </button>
              <button
                onClick={() => setActiveTab('connections')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'connections' ? 'bg-gold-500 text-dark-950' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                Conexiones ({myConnections})
              </button>
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'pending' ? 'bg-gold-500 text-dark-950' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                Pendientes ({pendingRequests})
              </button>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex-1 sm:flex-initial">
                <Search size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none text-sm text-white placeholder-gray-500 w-full sm:w-48"
                />
              </div>
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none"
              >
                {industries.map((ind) => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Members Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMembers.map((member) => {
              const level = getMemberLevel(member.points);
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card p-5 group hover:bg-white/10 transition-all cursor-pointer"
                  onClick={() => setSelectedMember(member)}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${level.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="font-bold text-lg text-white">{member.initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-heading font-bold text-white truncate">{member.name}</h3>
                        <span className="text-sm">{level.icon}</span>
                      </div>
                      <p className="text-gold-500 text-sm">{member.title}</p>
                      <p className="text-gray-400 text-xs flex items-center gap-1">
                        <Building2 size={12} />
                        {member.company}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{member.bio}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {member.skills.slice(0, 3).map((skill) => (
                      <span key={skill} className="px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-300 text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                    <span>{member.connections} conexiones</span>
                    <span>{member.mutualConnections} en común</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {member.connectionStatus === 'connected' ? (
                      <>
                        <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-green-500/20 text-green-400 text-sm font-medium">
                          <UserCheck size={16} />
                          Conectado
                        </button>
                        <button className="p-2 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors">
                          <MessageSquare size={16} />
                        </button>
                      </>
                    ) : member.connectionStatus === 'pending' ? (
                      <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-yellow-500/20 text-yellow-400 text-sm font-medium">
                        <Clock size={16} />
                        Pendiente
                      </button>
                    ) : (
                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleConnect(member.id);
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-gold-500 text-dark-950 text-sm font-medium hover:bg-gold-400 transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <UserPlus size={16} />
                        Conectar
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-12">
              <Users size={48} className="mx-auto text-gray-600 mb-4" />
              <p className="text-gray-400">No se encontraron miembros</p>
            </div>
          )}
        </main>
      </div>

      {/* Member Detail Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>

                <div className="text-center mb-6">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${getMemberLevel(selectedMember.points).color} flex items-center justify-center mx-auto mb-4`}>
                    <span className="font-bold text-2xl text-white">{selectedMember.initials}</span>
                  </div>
                  <h2 className="font-heading font-bold text-2xl text-white mb-1">{selectedMember.name}</h2>
                  <p className="text-gold-500">{selectedMember.title}</p>
                  <p className="text-gray-400 text-sm flex items-center justify-center gap-1">
                    <Building2 size={14} />
                    {selectedMember.company}
                  </p>
                  <p className="text-gray-500 text-sm flex items-center justify-center gap-1 mt-1">
                    <MapPin size={14} />
                    {selectedMember.location}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-3 rounded-xl bg-white/5">
                    <p className="font-bold text-white">{selectedMember.connections}</p>
                    <p className="text-xs text-gray-400">Conexiones</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-white/5">
                    <p className="font-bold text-white">{selectedMember.referrals}</p>
                    <p className="text-xs text-gray-400">Referidos</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-white/5">
                    <p className="font-bold text-gold-500">{selectedMember.points}</p>
                    <p className="text-xs text-gray-400">Puntos</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-heading font-semibold text-white mb-2">Acerca de</h3>
                  <p className="text-gray-400 text-sm">{selectedMember.bio}</p>
                </div>

                <div className="mb-6">
                  <h3 className="font-heading font-semibold text-white mb-2">Habilidades</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {selectedMember.connectionStatus === 'connected' ? (
                    <>
                      <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-green-500/20 text-green-400 font-medium">
                        <UserCheck size={18} />
                        Conectado
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gold-500 text-dark-950 font-medium">
                        <MessageSquare size={18} />
                        Mensaje
                      </button>
                    </>
                  ) : selectedMember.connectionStatus === 'pending' ? (
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-yellow-500/20 text-yellow-400 font-medium">
                      <Clock size={18} />
                      Solicitud Pendiente
                    </button>
                  ) : (
                    <motion.button
                      onClick={() => {
                        handleConnect(selectedMember.id);
                        setSelectedMember(null);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gold-500 text-dark-950 font-medium"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <UserPlus size={18} />
                      Conectar
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
