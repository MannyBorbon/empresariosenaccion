import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import {
  Users,
  Plus,
  Search,
  Filter,
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreVertical,
  Edit,
  Trash2,
  Star,
  StarOff,
  ChevronDown,
  Send,
  Bell,
  Target,
  TrendingUp,
  UserPlus,
  PhoneCall,
  Video,
} from 'lucide-react';

// Mock data - Prospectos
const initialProspects = [
  {
    id: 1,
    name: 'Juan Pérez',
    email: 'juan@email.com',
    phone: '+1 602-555-0201',
    source: 'Referido',
    status: 'hot',
    stage: 'follow_up',
    lastContact: '2024-12-03',
    nextAction: '2024-12-05',
    notes: 'Muy interesado en el negocio. Tiene experiencia en ventas.',
    starred: true,
    interactions: 5,
  },
  {
    id: 2,
    name: 'María Rodríguez',
    email: 'maria.r@email.com',
    phone: '+1 602-555-0202',
    source: 'Facebook',
    status: 'warm',
    stage: 'presentation',
    lastContact: '2024-12-01',
    nextAction: '2024-12-04',
    notes: 'Agendada presentación para el jueves.',
    starred: false,
    interactions: 3,
  },
  {
    id: 3,
    name: 'Carlos Mendoza',
    email: 'carlos.m@email.com',
    phone: '+1 602-555-0203',
    source: 'Instagram',
    status: 'cold',
    stage: 'initial',
    lastContact: '2024-11-28',
    nextAction: null,
    notes: 'Primer contacto. Pidió más información.',
    starred: false,
    interactions: 1,
  },
  {
    id: 4,
    name: 'Ana López',
    email: 'ana.l@email.com',
    phone: '+1 602-555-0204',
    source: 'Evento',
    status: 'hot',
    stage: 'closing',
    lastContact: '2024-12-02',
    nextAction: '2024-12-03',
    notes: 'Lista para cerrar. Preparar documentos.',
    starred: true,
    interactions: 8,
  },
  {
    id: 5,
    name: 'Roberto Sánchez',
    email: 'roberto.s@email.com',
    phone: '+1 602-555-0205',
    source: 'LinkedIn',
    status: 'warm',
    stage: 'follow_up',
    lastContact: '2024-11-30',
    nextAction: '2024-12-06',
    notes: 'Interesado pero quiere pensarlo.',
    starred: false,
    interactions: 4,
  },
];

const stages = [
  { id: 'initial', name: 'Contacto Inicial', color: 'bg-gray-500' },
  { id: 'presentation', name: 'Presentación', color: 'bg-blue-500' },
  { id: 'follow_up', name: 'Seguimiento', color: 'bg-yellow-500' },
  { id: 'closing', name: 'Cierre', color: 'bg-green-500' },
  { id: 'converted', name: 'Convertido', color: 'bg-gold-500' },
  { id: 'lost', name: 'Perdido', color: 'bg-red-500' },
];

const statusColors = {
  hot: { bg: 'bg-red-500/20', text: 'text-red-400', label: 'Caliente' },
  warm: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', label: 'Tibio' },
  cold: { bg: 'bg-blue-500/20', text: 'text-blue-400', label: 'Frío' },
};

export default function CRM() {
  const { user } = useAuth();
  const [prospects, setProspects] = useState(initialProspects);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStage, setFilterStage] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProspect, setSelectedProspect] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [newProspect, setNewProspect] = useState({
    name: '',
    email: '',
    phone: '',
    source: '',
    notes: '',
  });

  const filteredProspects = prospects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStage = filterStage === 'all' || p.stage === filterStage;
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchesSearch && matchesStage && matchesStatus;
  });

  const stats = {
    total: prospects.length,
    hot: prospects.filter(p => p.status === 'hot').length,
    thisWeek: prospects.filter(p => p.nextAction).length,
    converted: prospects.filter(p => p.stage === 'converted').length,
  };

  const toggleStar = (id) => {
    setProspects(prev => prev.map(p => 
      p.id === id ? { ...p, starred: !p.starred } : p
    ));
  };

  const handleAddProspect = (e) => {
    e.preventDefault();
    const prospect = {
      id: Date.now(),
      ...newProspect,
      status: 'cold',
      stage: 'initial',
      lastContact: new Date().toISOString().split('T')[0],
      nextAction: null,
      starred: false,
      interactions: 0,
    };
    setProspects(prev => [prospect, ...prev]);
    setShowAddModal(false);
    setNewProspect({ name: '', email: '', phone: '', source: '', notes: '' });
  };

  const openDetail = (prospect) => {
    setSelectedProspect(prospect);
    setShowDetailModal(true);
  };

  return (
    <div className="min-h-screen bg-dark-950">
      <Sidebar isAdmin={false} />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="CRM Personal" 
          subtitle="Gestiona tus prospectos y seguimientos"
        />

        <main className="p-6">
          {/* Stats */}
          <div className="grid sm:grid-cols-4 gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Users size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{stats.total}</p>
                  <p className="text-sm text-gray-400">Total prospectos</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
                  <Target size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{stats.hot}</p>
                  <p className="text-sm text-gray-400">Prospectos calientes</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center">
                  <Bell size={24} className="text-dark-950" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{stats.thisWeek}</p>
                  <p className="text-sm text-gray-400">Seguimientos pendientes</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                  <TrendingUp size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{stats.converted}</p>
                  <p className="text-sm text-gray-400">Convertidos</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Actions Bar */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar prospecto..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
              />
            </div>

            <select
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
              className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-300 focus:outline-none focus:border-gold-500/50"
            >
              <option value="all">Todas las etapas</option>
              {stages.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-300 focus:outline-none focus:border-gold-500/50"
            >
              <option value="all">Todos los estados</option>
              <option value="hot">Caliente</option>
              <option value="warm">Tibio</option>
              <option value="cold">Frío</option>
            </select>

            <motion.button
              onClick={() => setShowAddModal(true)}
              className="btn-primary flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Plus size={18} />
              Nuevo Prospecto
            </motion.button>
          </div>

          {/* Prospects List */}
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 text-sm font-medium text-gray-400 w-8"></th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Prospecto</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Estado</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Etapa</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Último contacto</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Próxima acción</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProspects.map((prospect) => (
                    <motion.tr
                      key={prospect.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
                      onClick={() => openDetail(prospect)}
                    >
                      <td className="p-4" onClick={(e) => e.stopPropagation()}>
                        <button onClick={() => toggleStar(prospect.id)}>
                          {prospect.starred ? (
                            <Star size={18} className="text-gold-500 fill-gold-500" />
                          ) : (
                            <StarOff size={18} className="text-gray-500 hover:text-gold-500" />
                          )}
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-sm">
                            {prospect.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-medium text-white">{prospect.name}</p>
                            <p className="text-sm text-gray-500">{prospect.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${statusColors[prospect.status].bg} ${statusColors[prospect.status].text}`}>
                          {statusColors[prospect.status].label}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-lg text-xs font-medium bg-white/10 text-gray-300`}>
                          {stages.find(s => s.id === prospect.stage)?.name}
                        </span>
                      </td>
                      <td className="p-4 text-gray-400 text-sm">{prospect.lastContact}</td>
                      <td className="p-4">
                        {prospect.nextAction ? (
                          <span className="flex items-center gap-1 text-sm text-yellow-400">
                            <Clock size={14} />
                            {prospect.nextAction}
                          </span>
                        ) : (
                          <span className="text-gray-500 text-sm">-</span>
                        )}
                      </td>
                      <td className="p-4" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-2">
                          <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                            <Phone size={16} className="text-gray-400" />
                          </button>
                          <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                            <MessageSquare size={16} className="text-gray-400" />
                          </button>
                          <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                            <Mail size={16} className="text-gray-400" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Add Prospect Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/5">
                <h2 className="font-heading font-bold text-xl text-white">Nuevo Prospecto</h2>
              </div>
              <form onSubmit={handleAddProspect} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Nombre completo *</label>
                  <input
                    type="text"
                    required
                    value={newProspect.name}
                    onChange={(e) => setNewProspect({ ...newProspect, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
                    placeholder="Juan Pérez"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      value={newProspect.email}
                      onChange={(e) => setNewProspect({ ...newProspect, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
                      placeholder="email@ejemplo.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Teléfono</label>
                    <input
                      type="tel"
                      value={newProspect.phone}
                      onChange={(e) => setNewProspect({ ...newProspect, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
                      placeholder="+1 602-555-0000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Fuente</label>
                  <select
                    value={newProspect.source}
                    onChange={(e) => setNewProspect({ ...newProspect, source: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-300 focus:outline-none focus:border-gold-500/50"
                  >
                    <option value="">Seleccionar...</option>
                    <option value="Referido">Referido</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Instagram">Instagram</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Evento">Evento</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Notas</label>
                  <textarea
                    value={newProspect.notes}
                    onChange={(e) => setNewProspect({ ...newProspect, notes: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50 resize-none"
                    placeholder="Notas sobre el prospecto..."
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-6 py-3 rounded-xl bg-white/5 text-gray-300 font-medium hover:bg-white/10 transition-colors"
                  >
                    Cancelar
                  </button>
                  <motion.button
                    type="submit"
                    className="flex-1 btn-primary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <UserPlus size={18} />
                    Agregar
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prospect Detail Modal */}
      <AnimatePresence>
        {showDetailModal && selectedProspect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowDetailModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-xl">
                      {selectedProspect.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-2xl text-white">{selectedProspect.name}</h2>
                      <p className="text-gray-400">{selectedProspect.email}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium ${statusColors[selectedProspect.status].bg} ${statusColors[selectedProspect.status].text}`}>
                    {statusColors[selectedProspect.status].label}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Quick Actions */}
                <div className="flex gap-3">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors">
                    <PhoneCall size={18} />
                    Llamar
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors">
                    <MessageSquare size={18} />
                    WhatsApp
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors">
                    <Video size={18} />
                    Videollamada
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gold-500/20 text-gold-400 hover:bg-gold-500/30 transition-colors">
                    <Mail size={18} />
                    Email
                  </button>
                </div>

                {/* Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-500 mb-1">Teléfono</p>
                    <p className="text-white font-medium">{selectedProspect.phone}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-500 mb-1">Fuente</p>
                    <p className="text-white font-medium">{selectedProspect.source}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-500 mb-1">Etapa actual</p>
                    <p className="text-white font-medium">{stages.find(s => s.id === selectedProspect.stage)?.name}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-500 mb-1">Interacciones</p>
                    <p className="text-white font-medium">{selectedProspect.interactions}</p>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <h4 className="font-medium text-white mb-3">Notas</h4>
                  <div className="p-4 rounded-xl bg-white/5 text-gray-300">
                    {selectedProspect.notes}
                  </div>
                </div>

                {/* Stage Pipeline */}
                <div>
                  <h4 className="font-medium text-white mb-3">Mover a etapa</h4>
                  <div className="flex gap-2">
                    {stages.map((stage) => (
                      <button
                        key={stage.id}
                        className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          selectedProspect.stage === stage.id
                            ? `${stage.color} text-white`
                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                        }`}
                      >
                        {stage.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Schedule Follow-up */}
                <div className="p-4 rounded-xl bg-gold-500/10 border border-gold-500/20">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar size={20} className="text-gold-500" />
                    <h4 className="font-medium text-white">Programar seguimiento</h4>
                  </div>
                  <div className="flex gap-3">
                    <input
                      type="date"
                      className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold-500/50"
                    />
                    <input
                      type="time"
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold-500/50"
                    />
                    <button className="px-4 py-2 bg-gold-500 text-dark-950 rounded-lg font-medium hover:bg-gold-400 transition-colors">
                      Agendar
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-white/5 flex gap-3">
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="flex-1 px-6 py-3 rounded-xl bg-white/5 text-gray-300 font-medium hover:bg-white/10 transition-colors"
                >
                  Cerrar
                </button>
                <button className="px-6 py-3 rounded-xl bg-red-500/20 text-red-400 font-medium hover:bg-red-500/30 transition-colors flex items-center gap-2">
                  <Trash2 size={18} />
                  Eliminar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
