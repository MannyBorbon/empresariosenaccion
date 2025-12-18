import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  Gift,
  Users,
  Award,
  Copy,
  Check,
  Send,
  Mail,
  UserPlus,
  TrendingUp,
  ChevronRight,
  Loader2,
  Share2,
  Link,
  Clock,
  CheckCircle,
  XCircle,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function MemberReferrals() {
  const { user } = useAuth();
  const [referrals, setReferrals] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, pending: 0, total_points: 0 });
  const [achievements, setAchievements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteData, setInviteData] = useState({ email: '', name: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('referrals');

  useEffect(() => {
    loadReferrals();
    loadAchievements();
  }, []);

  const loadReferrals = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/referrals.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setReferrals(data.referrals || []);
        setStats(data.stats || { total: 0, active: 0, pending: 0, total_points: 0 });
      }
    } catch (error) {
      console.error('Error loading referrals:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadAchievements = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/referrals.php?action=network`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setAchievements(data.achievements || []);
      }
    } catch (error) {
      console.error('Error loading achievements:', error);
    }
  };

  const handleSendInvite = async () => {
    if (!inviteData.email) return;

    setIsSending(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/referrals.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(inviteData)
      });
      const data = await response.json();
      
      if (data.success) {
        setShowInviteModal(false);
        setInviteData({ email: '', name: '', message: '' });
        loadReferrals();
      } else {
        alert(data.message || 'Error al enviar invitación');
      }
    } catch (error) {
      console.error('Error sending invite:', error);
    } finally {
      setIsSending(false);
    }
  };

  const copyReferralLink = () => {
    const link = `https://albormockups.com/registro?ref=${user?.referral_code}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareReferralLink = async () => {
    const link = `https://albormockups.com/registro?ref=${user?.referral_code}`;
    const text = `¡Únete a Empresarios en Acción! Usa mi código de referido: ${user?.referral_code}`;
    
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Empresarios en Acción', text, url: link });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      copyReferralLink();
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      active: { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
      registered: { bg: 'bg-blue-100', text: 'text-blue-700', icon: CheckCircle },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: Clock },
      expired: { bg: 'bg-gray-100', text: 'text-gray-700', icon: XCircle },
    };
    const style = styles[status] || styles.pending;
    const Icon = style.icon;
    
    return (
      <span className={`flex items-center gap-1 px-2 py-1 ${style.bg} ${style.text} rounded-full text-xs font-medium`}>
        <Icon size={12} />
        {status === 'active' ? 'Activo' : status === 'registered' ? 'Registrado' : status === 'pending' ? 'Pendiente' : 'Expirado'}
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f] rounded-2xl p-6 text-white"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-2">Programa de Referidos</h1>
            <p className="text-white/80">Invita empresarios y gana puntos para canjear en la Caja de Herramientas</p>
          </div>
          <button
            onClick={() => setShowInviteModal(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#d4af37] text-[#1e3a5f] rounded-xl font-semibold hover:bg-[#c4a030] transition-colors"
          >
            <UserPlus size={20} />
            Invitar Empresario
          </button>
        </div>

        {/* Referral Code */}
        <div className="mt-6 p-4 bg-white/10 rounded-xl">
          <p className="text-sm text-white/70 mb-2">Tu código de referido</p>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold tracking-wider">{user?.referral_code || 'N/A'}</span>
            <button
              onClick={copyReferralLink}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
            </button>
            <button
              onClick={shareReferralLink}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <Share2 size={20} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Referidos', value: stats.total, icon: Users, color: 'bg-blue-500' },
          { label: 'Activos', value: stats.active, icon: CheckCircle, color: 'bg-green-500' },
          { label: 'Pendientes', value: stats.pending, icon: Clock, color: 'bg-yellow-500' },
          { label: 'Puntos Ganados', value: stats.total_points, icon: Award, color: 'bg-purple-500' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
          >
            <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
              <stat.icon size={20} className="text-white" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* How it works */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-gray-200 p-6"
      >
        <h2 className="text-lg font-bold text-gray-900 mb-4">¿Cómo funciona?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Send size={24} className="text-[#1e3a5f]" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">1. Invita</h3>
            <p className="text-sm text-gray-500">Comparte tu código o envía una invitación directa</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-[#1e3a5f]/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <UserPlus size={24} className="text-[#1e3a5f]" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">2. Se registran</h3>
            <p className="text-sm text-gray-500">Cuando se registren con tu código, quedan vinculados</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award size={24} className="text-[#d4af37]" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">3. Gana puntos</h3>
            <p className="text-sm text-gray-500">Recibe 100 puntos por cada referido activo</p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('referrals')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === 'referrals'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Mis Referidos
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === 'achievements'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Logros
          </button>
        </div>

        {activeTab === 'referrals' && (
          <div className="p-4">
            {referrals.length > 0 ? (
              <div className="space-y-3">
                {referrals.map((referral) => (
                  <div
                    key={referral.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      {referral.referred_user_avatar ? (
                        <img
                          src={referral.referred_user_avatar}
                          alt={referral.referred_name || referral.referred_email}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                          {(referral.referred_name || referral.referred_email)?.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-gray-900">
                          {referral.referred_user_name || referral.referred_name || referral.referred_email}
                        </p>
                        {referral.referred_user_company && (
                          <p className="text-sm text-gray-500">{referral.referred_user_company}</p>
                        )}
                        <p className="text-xs text-gray-400">
                          {referral.referral_type === 'internal' ? 'Referido interno' : 'Referido externo'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {referral.points_awarded > 0 && (
                        <span className="flex items-center gap-1 text-[#d4af37] font-semibold">
                          <Award size={16} />
                          +{referral.points_awarded} pts
                        </span>
                      )}
                      {getStatusBadge(referral.status)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Gift size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No tienes referidos aún</h3>
                <p className="text-gray-500 mb-4">¡Invita a otros empresarios y comienza a ganar puntos!</p>
                <button
                  onClick={() => setShowInviteModal(true)}
                  className="px-6 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] transition-colors"
                >
                  Enviar primera invitación
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Tus Logros por Referidos</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {achievements.map((achievement) => (
                <div 
                  key={achievement.id} 
                  className={`p-4 rounded-xl border-2 transition-all ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-r from-[#d4af37]/10 to-[#d4af37]/5 border-[#d4af37]' 
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      achievement.unlocked ? 'bg-[#d4af37]' : 'bg-gray-300'
                    }`}>
                      {achievement.icon === 'star' && <Award size={24} className="text-white" />}
                      {achievement.icon === 'users' && <Users size={24} className="text-white" />}
                      {achievement.icon === 'trophy' && <Award size={24} className="text-white" />}
                      {achievement.icon === 'award' && <Award size={24} className="text-white" />}
                      {achievement.icon === 'crown' && <Award size={24} className="text-white" />}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-bold ${
                        achievement.unlocked ? 'text-[#1e3a5f]' : 'text-gray-500'
                      }`}>
                        {achievement.title}
                      </h4>
                      <p className="text-sm text-gray-500">{achievement.description}</p>
                      {!achievement.unlocked && achievement.progress !== undefined && (
                        <div className="mt-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-[#d4af37] h-2 rounded-full transition-all" 
                              style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-400 mt-1">{achievement.progress} / {achievement.target}</p>
                        </div>
                      )}
                      {achievement.unlocked && (
                        <span className="inline-flex items-center gap-1 mt-2 text-xs text-[#d4af37] font-semibold">
                          <CheckCircle size={14} />
                          ¡Desbloqueado!
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {achievements.length === 0 && (
                <div className="col-span-2 text-center py-8">
                  <Award size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">Invita a tu primer referido para desbloquear logros</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl w-full max-w-md"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Invitar Empresario</h2>
              <p className="text-sm text-gray-500 mt-1">Envía una invitación personalizada</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={inviteData.email}
                  onChange={(e) => setInviteData({ ...inviteData, email: e.target.value })}
                  placeholder="correo@ejemplo.com"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre (opcional)</label>
                <input
                  type="text"
                  value={inviteData.name}
                  onChange={(e) => setInviteData({ ...inviteData, name: e.target.value })}
                  placeholder="Nombre del empresario"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje personalizado (opcional)</label>
                <textarea
                  value={inviteData.message}
                  onChange={(e) => setInviteData({ ...inviteData, message: e.target.value })}
                  placeholder="Escribe un mensaje personal..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowInviteModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSendInvite}
                disabled={!inviteData.email || isSending}
                className="flex items-center gap-2 px-6 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] disabled:opacity-50 transition-colors"
              >
                {isSending ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
                Enviar Invitación
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
