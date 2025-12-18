import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import {
  Users,
  TrendingUp,
  DollarSign,
  Award,
  ChevronDown,
  ChevronRight,
  User,
  Phone,
  Mail,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  Download,
  Eye,
  UserPlus,
  Share2,
  Copy,
  ExternalLink,
  Zap,
} from 'lucide-react';

// Mock data - Red del usuario
const networkData = {
  stats: {
    totalTeam: 47,
    directReferrals: 8,
    activeMembers: 42,
    inactiveMembers: 5,
    thisMonthNew: 6,
    totalEarnings: 4850,
    pendingCommissions: 320,
    currentRank: 'Plata',
    nextRank: 'Oro',
    progressToNext: 68,
  },
  levels: [
    {
      level: 1,
      name: 'Directos',
      count: 8,
      earnings: 1200,
      members: [
        { id: 1, name: 'María García', email: 'maria@email.com', phone: '+1 602-555-0101', joinDate: '2024-10-15', status: 'active', teamSize: 12, earnings: 450 },
        { id: 2, name: 'Carlos López', email: 'carlos@email.com', phone: '+1 602-555-0102', joinDate: '2024-09-20', status: 'active', teamSize: 8, earnings: 320 },
        { id: 3, name: 'Ana Martínez', email: 'ana@email.com', phone: '+1 602-555-0103', joinDate: '2024-11-01', status: 'active', teamSize: 5, earnings: 180 },
        { id: 4, name: 'Roberto Sánchez', email: 'roberto@email.com', phone: '+1 602-555-0104', joinDate: '2024-08-10', status: 'active', teamSize: 15, earnings: 520 },
        { id: 5, name: 'Laura Hernández', email: 'laura@email.com', phone: '+1 602-555-0105', joinDate: '2024-11-15', status: 'active', teamSize: 3, earnings: 90 },
        { id: 6, name: 'Miguel Torres', email: 'miguel@email.com', phone: '+1 602-555-0106', joinDate: '2024-07-22', status: 'inactive', teamSize: 0, earnings: 0 },
        { id: 7, name: 'Patricia Ruiz', email: 'patricia@email.com', phone: '+1 602-555-0107', joinDate: '2024-10-05', status: 'active', teamSize: 4, earnings: 140 },
        { id: 8, name: 'Fernando Díaz', email: 'fernando@email.com', phone: '+1 602-555-0108', joinDate: '2024-11-20', status: 'pending', teamSize: 0, earnings: 0 },
      ],
    },
    {
      level: 2,
      name: 'Nivel 2',
      count: 23,
      earnings: 920,
      members: [
        { id: 9, name: 'Sofia Morales', sponsor: 'María García', status: 'active', teamSize: 4 },
        { id: 10, name: 'Diego Vargas', sponsor: 'María García', status: 'active', teamSize: 2 },
        { id: 11, name: 'Carmen Flores', sponsor: 'Carlos López', status: 'active', teamSize: 3 },
        // ... más miembros
      ],
    },
    {
      level: 3,
      name: 'Nivel 3',
      count: 16,
      earnings: 480,
      members: [],
    },
  ],
};

// Componente de árbol de miembro
function MemberNode({ member, isExpanded, onToggle, depth = 0 }) {
  const statusColors = {
    active: 'bg-green-500',
    inactive: 'bg-red-500',
    pending: 'bg-yellow-500',
  };

  return (
    <div className={`${depth > 0 ? 'ml-8 border-l border-white/10 pl-4' : ''}`}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-card p-4 mb-2 hover:bg-white/10 transition-all cursor-pointer"
        onClick={() => onToggle(member.id)}
      >
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-dark-950 font-bold text-lg">
            {member.name.split(' ').map(n => n[0]).join('')}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-white truncate">{member.name}</h4>
              <span className={`w-2 h-2 rounded-full ${statusColors[member.status]}`} />
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <Users size={12} />
                {member.teamSize} en equipo
              </span>
              {member.earnings > 0 && (
                <span className="flex items-center gap-1 text-gold-400">
                  <DollarSign size={12} />
                  ${member.earnings}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {member.teamSize > 0 && (
              <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                {isExpanded ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronRight size={16} className="text-gray-400" />}
              </button>
            )}
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Eye size={16} className="text-gray-400" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function MyNetwork() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('tree');
  const [expandedMembers, setExpandedMembers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showReferralModal, setShowReferralModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const referralLink = `https://empresariosenaccion.com/ref/${user?.username || 'usuario'}`;

  const toggleMember = (id) => {
    setExpandedMembers(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const copyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-screen bg-dark-950">
      <Sidebar isAdmin={false} />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="Mi Red" 
          subtitle="Visualiza y gestiona tu equipo de referidos"
        />

        <main className="p-6">
          {/* Stats Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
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
                  <p className="text-3xl font-bold text-white">{networkData.stats.totalTeam}</p>
                  <p className="text-sm text-gray-400">Total en equipo</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm">
                <span className="text-green-400">+{networkData.stats.thisMonthNew}</span>
                <span className="text-gray-500">este mes</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
                  <DollarSign size={24} className="text-dark-950" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">${networkData.stats.totalEarnings}</p>
                  <p className="text-sm text-gray-400">Ganancias totales</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm">
                <span className="text-gold-400">${networkData.stats.pendingCommissions}</span>
                <span className="text-gray-500">pendiente</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                  <UserPlus size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{networkData.stats.directReferrals}</p>
                  <p className="text-sm text-gray-400">Referidos directos</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm">
                <span className="text-green-400">{networkData.stats.activeMembers}</span>
                <span className="text-gray-500">activos</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <Award size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{networkData.stats.currentRank}</p>
                  <p className="text-sm text-gray-400">Rango actual</p>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-500">Próximo: {networkData.stats.nextRank}</span>
                  <span className="text-purple-400">{networkData.stats.progressToNext}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                    style={{ width: `${networkData.stats.progressToNext}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Referral Link Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 mb-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-bold text-lg text-white mb-1 flex items-center gap-2">
                  <Share2 size={20} className="text-gold-500" />
                  Tu Link de Referido
                </h3>
                <p className="text-sm text-gray-400">Comparte este enlace para invitar nuevos miembros a tu red</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 md:flex-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3">
                  <code className="text-gold-400 text-sm truncate max-w-[300px]">{referralLink}</code>
                </div>
                <motion.button
                  onClick={copyReferralLink}
                  className={`px-4 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                    copiedLink 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gold-500 text-dark-950 hover:bg-gold-400'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {copiedLink ? <CheckCircle size={18} /> : <Copy size={18} />}
                  {copiedLink ? 'Copiado!' : 'Copiar'}
                </motion.button>
                <button
                  onClick={() => setShowReferralModal(true)}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <ExternalLink size={18} className="text-gray-400" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex items-center gap-2 mb-6">
            {[
              { id: 'tree', label: 'Árbol de Red', icon: Users },
              { id: 'list', label: 'Lista', icon: Filter },
              { id: 'earnings', label: 'Ganancias', icon: DollarSign },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gold-500 text-dark-950'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar miembro por nombre o email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
              />
            </div>
            <button className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:bg-white/10 transition-colors flex items-center gap-2">
              <Download size={18} />
              Exportar
            </button>
          </div>

          {/* Network Tree View */}
          {activeTab === 'tree' && (
            <div className="space-y-4">
              {networkData.levels.map((level) => (
                <motion.div
                  key={level.level}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card overflow-hidden"
                >
                  <div className="p-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center">
                        <span className="text-gold-500 font-bold text-sm">{level.level}</span>
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-white">{level.name}</h3>
                        <p className="text-sm text-gray-400">{level.count} miembros</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gold-400">${level.earnings}</p>
                      <p className="text-xs text-gray-500">comisiones</p>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    {level.members.length > 0 ? (
                      <div className="space-y-2">
                        {level.members.map((member) => (
                          <MemberNode
                            key={member.id}
                            member={member}
                            isExpanded={expandedMembers.includes(member.id)}
                            onToggle={toggleMember}
                          />
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-gray-500 py-8">
                        {level.count} miembros en este nivel
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* List View */}
          {activeTab === 'list' && (
            <div className="glass-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Miembro</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Nivel</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Estado</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Equipo</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Ganancias</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-400">Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {networkData.levels[0].members.map((member) => (
                    <tr key={member.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-dark-950 font-bold text-sm">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-medium text-white">{member.name}</p>
                            <p className="text-sm text-gray-500">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-1 rounded-lg bg-gold-500/20 text-gold-400 text-sm">
                          Nivel 1
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`flex items-center gap-2 text-sm ${
                          member.status === 'active' ? 'text-green-400' :
                          member.status === 'inactive' ? 'text-red-400' : 'text-yellow-400'
                        }`}>
                          {member.status === 'active' ? <CheckCircle size={14} /> :
                           member.status === 'inactive' ? <XCircle size={14} /> : <Clock size={14} />}
                          {member.status === 'active' ? 'Activo' :
                           member.status === 'inactive' ? 'Inactivo' : 'Pendiente'}
                        </span>
                      </td>
                      <td className="p-4 text-gray-300">{member.teamSize}</td>
                      <td className="p-4 text-gold-400 font-medium">${member.earnings}</td>
                      <td className="p-4 text-gray-500 text-sm">{member.joinDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Earnings View */}
          {activeTab === 'earnings' && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <h3 className="font-heading font-bold text-lg text-white mb-4">Resumen de Comisiones</h3>
                <div className="space-y-4">
                  {networkData.levels.map((level) => (
                    <div key={level.level} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gold-500/20 flex items-center justify-center">
                          <span className="text-gold-500 font-bold">{level.level}</span>
                        </div>
                        <div>
                          <p className="font-medium text-white">{level.name}</p>
                          <p className="text-sm text-gray-500">{level.count} miembros</p>
                        </div>
                      </div>
                      <p className="text-xl font-bold text-gold-400">${level.earnings}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-gray-400">Total</span>
                  <span className="text-2xl font-bold text-white">${networkData.stats.totalEarnings}</span>
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="font-heading font-bold text-lg text-white mb-4">Historial de Pagos</h3>
                <div className="space-y-3">
                  {[
                    { date: '1 Dic 2024', amount: 850, status: 'paid' },
                    { date: '1 Nov 2024', amount: 720, status: 'paid' },
                    { date: '1 Oct 2024', amount: 680, status: 'paid' },
                    { date: '1 Sep 2024', amount: 540, status: 'paid' },
                  ].map((payment, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                          <CheckCircle size={16} className="text-green-400" />
                        </div>
                        <span className="text-gray-400">{payment.date}</span>
                      </div>
                      <span className="font-bold text-green-400">+${payment.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Referral Links Modal */}
      <AnimatePresence>
        {showReferralModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowReferralModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/5">
                <h2 className="font-heading font-bold text-xl text-white">Tus Enlaces de Referido</h2>
                <p className="text-sm text-gray-400 mt-1">Usa estos enlaces para diferentes propósitos</p>
              </div>
              <div className="p-6 space-y-4">
                {[
                  { name: 'Enlace General', url: referralLink, desc: 'Para invitar nuevos miembros' },
                  { name: 'Landing de Registro', url: `${referralLink}/registro`, desc: 'Página de registro directo' },
                  { name: 'Webinar', url: `${referralLink}/webinar`, desc: 'Invitación a presentación' },
                  { name: 'Toolbox', url: `${referralLink}/servicios`, desc: 'Mostrar servicios disponibles' },
                ].map((link, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-white">{link.name}</h4>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(link.url);
                        }}
                        className="text-gold-500 hover:text-gold-400 text-sm flex items-center gap-1"
                      >
                        <Copy size={14} />
                        Copiar
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{link.desc}</p>
                    <code className="text-xs text-gold-400/70 break-all">{link.url}</code>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t border-white/5">
                <button
                  onClick={() => setShowReferralModal(false)}
                  className="w-full py-3 rounded-xl bg-white/5 text-gray-300 font-medium hover:bg-white/10 transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
