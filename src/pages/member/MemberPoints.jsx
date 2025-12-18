import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  Award,
  TrendingUp,
  TrendingDown,
  Gift,
  Users,
  Briefcase,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
  Info,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function MemberPoints() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/points.php?action=history`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setTransactions(data.transactions || []);
      }
    } catch (error) {
      console.error('Error loading transactions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSourceIcon = (source) => {
    switch (source) {
      case 'referral': return Users;
      case 'event': return Calendar;
      case 'toolbox': return Briefcase;
      case 'post': return TrendingUp;
      default: return Gift;
    }
  };

  const getSourceLabel = (source) => {
    switch (source) {
      case 'referral': return 'Referido';
      case 'event': return 'Evento';
      case 'toolbox': return 'Toolbox';
      case 'post': return 'Publicación';
      case 'bonus': return 'Bonus';
      case 'admin': return 'Ajuste Admin';
      default: return 'Otro';
    }
  };

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'earned') return t.type === 'earned' || t.type === 'bonus';
    if (filter === 'spent') return t.type === 'spent';
    return true;
  });

  const totalEarned = transactions
    .filter(t => t.type === 'earned' || t.type === 'bonus')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const totalSpent = transactions
    .filter(t => t.type === 'spent')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const pointsRules = [
    { action: 'Referido directo se registra', points: '+100', icon: Users },
    { action: 'Referido nivel 2 se registra', points: '+25', icon: Users },
    { action: 'Crear una publicación', points: '+5', icon: TrendingUp },
    { action: 'Comentar en publicación', points: '+2', icon: TrendingUp },
    { action: 'Asistir a evento', points: '+20', icon: Calendar },
    { action: 'Completar perfil', points: '+50', icon: Award },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#d4af37] to-[#c4a030] rounded-2xl p-6 text-white"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-white/80 mb-1">Tu balance actual</p>
            <h1 className="text-4xl font-bold flex items-center gap-3">
              <Award size={40} />
              {user?.points || 0} puntos
            </h1>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/20 rounded-xl px-4 py-3 text-center">
              <p className="text-sm text-white/80">Total ganado</p>
              <p className="text-xl font-bold flex items-center justify-center gap-1">
                <ArrowUpRight size={18} />
                {user?.total_points_earned || totalEarned}
              </p>
            </div>
            <div className="bg-white/20 rounded-xl px-4 py-3 text-center">
              <p className="text-sm text-white/80">Total usado</p>
              <p className="text-xl font-bold flex items-center justify-center gap-1">
                <ArrowDownRight size={18} />
                {totalSpent}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-gray-200 p-4"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Users size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Por referidos</p>
              <p className="text-xl font-bold text-gray-900">
                {transactions.filter(t => t.source === 'referral' && t.type === 'earned').reduce((sum, t) => sum + t.amount, 0)}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border border-gray-200 p-4"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Por actividad</p>
              <p className="text-xl font-bold text-gray-900">
                {transactions.filter(t => t.source === 'post' && t.type === 'earned').reduce((sum, t) => sum + t.amount, 0)}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl border border-gray-200 p-4"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Briefcase size={20} className="text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Usado en Toolbox</p>
              <p className="text-xl font-bold text-gray-900">
                {Math.abs(transactions.filter(t => t.source === 'toolbox' && t.type === 'spent').reduce((sum, t) => sum + t.amount, 0))}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-2 bg-white rounded-2xl border border-gray-200"
        >
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Historial de Puntos</h2>
              <div className="flex gap-2">
                {['all', 'earned', 'spent'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      filter === f
                        ? 'bg-[#1e3a5f] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {f === 'all' ? 'Todos' : f === 'earned' ? 'Ganados' : 'Usados'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
              </div>
            ) : filteredTransactions.length > 0 ? (
              <div className="space-y-3">
                {filteredTransactions.map((transaction, index) => {
                  const Icon = getSourceIcon(transaction.source);
                  const isEarned = transaction.type === 'earned' || transaction.type === 'bonus';
                  
                  return (
                    <motion.div
                      key={transaction.id || index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isEarned ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          <Icon size={20} className={isEarned ? 'text-green-600' : 'text-red-600'} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{transaction.description}</p>
                          <p className="text-sm text-gray-500">
                            {getSourceLabel(transaction.source)} • {new Date(transaction.created_at).toLocaleDateString('es-ES')}
                          </p>
                        </div>
                      </div>
                      <span className={`font-bold ${isEarned ? 'text-green-600' : 'text-red-600'}`}>
                        {isEarned ? '+' : ''}{transaction.amount}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Award size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sin transacciones</h3>
                <p className="text-gray-500">Comienza a ganar puntos refiriendo empresarios</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* How to earn */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl border border-gray-200 p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Info size={20} className="text-[#1e3a5f]" />
            <h2 className="text-lg font-bold text-gray-900">Cómo ganar puntos</h2>
          </div>
          
          <div className="space-y-4">
            {pointsRules.map((rule, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                    <rule.icon size={16} className="text-[#1e3a5f]" />
                  </div>
                  <span className="text-sm text-gray-600">{rule.action}</span>
                </div>
                <span className="font-bold text-[#d4af37]">{rule.points}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-[#d4af37]/10 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-2">¿Qué puedo hacer con mis puntos?</h3>
            <p className="text-sm text-gray-600">
              Usa tus puntos para obtener descuentos en servicios de la Caja de Herramientas. 
              Cada punto equivale a $1 MXN de descuento.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
