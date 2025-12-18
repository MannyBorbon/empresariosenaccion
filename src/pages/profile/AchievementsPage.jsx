import { useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import {
  Trophy,
  Star,
  Users,
  UserPlus,
  Calendar,
  Award,
  TrendingUp,
  Lock,
  CheckCircle,
  Gift,
  Zap,
} from 'lucide-react';
import { 
  achievements, 
  achievementCategories, 
  memberLevels, 
  getMemberLevel, 
  getNextLevel, 
  calculateProgress,
  referralRewards 
} from '../../data/achievements';

// Mock user achievements data
const userAchievements = {
  unlockedIds: ['first-connection', 'networker-10', 'first-event', 'regular-5', 'profile-complete', 'first-referral'],
  stats: {
    connections: 127,
    referrals: 12,
    events: 45,
    posts: 8,
    reactions: 34,
    streak: 4,
    membershipYears: 4,
  },
  totalPoints: 2450,
};

const iconMap = {
  Users,
  UserPlus,
  Calendar,
  Star,
  Trophy,
};

export default function AchievementsPage() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState('all');
  
  const currentLevel = getMemberLevel(userAchievements.totalPoints);
  const nextLevel = getNextLevel(userAchievements.totalPoints);
  const progress = calculateProgress(userAchievements.totalPoints);

  const filteredAchievements = activeCategory === 'all' 
    ? achievements 
    : achievements.filter(a => a.category === activeCategory);

  const unlockedCount = userAchievements.unlockedIds.length;
  const totalCount = achievements.length;

  return (
    <div className="min-h-screen bg-dark-950">
      <Sidebar isAdmin={false} />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="Logros y Recompensas" 
          subtitle="Gana puntos, sube de nivel y desbloquea recompensas"
        />

        <main className="p-6">
          {/* Level Progress Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 mb-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              {/* Current Level */}
              <div className="flex items-center gap-4">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${currentLevel.color} flex items-center justify-center shadow-lg`}>
                  <span className="text-4xl">{currentLevel.icon}</span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Tu nivel actual</p>
                  <h2 className="font-heading font-bold text-2xl text-white">{currentLevel.name}</h2>
                  <p className="text-gold-500 font-semibold">{userAchievements.totalPoints.toLocaleString()} puntos</p>
                </div>
              </div>

              {/* Progress Bar */}
              {nextLevel && (
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Progreso al siguiente nivel</span>
                    <span className="text-sm text-white font-medium">
                      {nextLevel.minPoints - userAchievements.totalPoints} pts restantes
                    </span>
                  </div>
                  <div className="h-4 bg-white/10 rounded-full overflow-hidden mb-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className={`h-full bg-gradient-to-r ${nextLevel.color} rounded-full`}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">{currentLevel.name}</span>
                    <span className="flex items-center gap-1 text-gray-400">
                      <span>{nextLevel.icon}</span>
                      {nextLevel.name}
                    </span>
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 lg:w-auto">
                <div className="text-center p-3 rounded-xl bg-white/5">
                  <p className="font-bold text-xl text-white">{unlockedCount}</p>
                  <p className="text-xs text-gray-400">Logros</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-white/5">
                  <p className="font-bold text-xl text-white">{userAchievements.stats.referrals}</p>
                  <p className="text-xs text-gray-400">Referidos</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-white/5">
                  <p className="font-bold text-xl text-white">{userAchievements.stats.streak}</p>
                  <p className="text-xs text-gray-400">Racha</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* All Levels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6 mb-6"
          >
            <h3 className="font-heading font-bold text-lg text-white mb-4">Niveles de Membresía</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {memberLevels.map((level, index) => {
                const isCurrentLevel = level.name === currentLevel.name;
                const isUnlocked = userAchievements.totalPoints >= level.minPoints;
                return (
                  <div
                    key={level.name}
                    className={`p-4 rounded-xl text-center transition-all ${
                      isCurrentLevel 
                        ? 'bg-gold-500/20 border-2 border-gold-500' 
                        : isUnlocked 
                        ? 'bg-white/5 border border-white/10' 
                        : 'bg-white/5 border border-white/5 opacity-50'
                    }`}
                  >
                    <span className="text-3xl mb-2 block">{level.icon}</span>
                    <p className={`font-heading font-bold text-sm ${isCurrentLevel ? 'text-gold-500' : 'text-white'}`}>
                      {level.name}
                    </p>
                    <p className="text-xs text-gray-400">{level.minPoints.toLocaleString()}+ pts</p>
                    {isCurrentLevel && (
                      <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-gold-500 text-dark-950 text-xs font-bold">
                        Actual
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Referral Rewards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 mb-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                <Gift size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-white">Recompensas por Referidos</h3>
                <p className="text-sm text-gray-400">Invita empresarios y gana recompensas exclusivas</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {referralRewards.map((reward, index) => {
                const isUnlocked = userAchievements.stats.referrals >= reward.referrals;
                return (
                  <div
                    key={index}
                    className={`p-4 rounded-xl text-center transition-all ${
                      isUnlocked 
                        ? 'bg-green-500/20 border border-green-500/30' 
                        : 'bg-white/5 border border-white/5'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                      isUnlocked ? 'bg-green-500' : 'bg-white/10'
                    }`}>
                      {isUnlocked ? (
                        <CheckCircle size={24} className="text-white" />
                      ) : (
                        <span className="font-bold text-white">{reward.referrals}</span>
                      )}
                    </div>
                    <p className="font-medium text-white text-sm mb-1">{reward.reward}</p>
                    <p className="text-xs text-gold-500">+{reward.points} pts</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 p-4 rounded-xl bg-gold-500/10 border border-gold-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Tu progreso de referidos</p>
                  <p className="text-sm text-gray-400">{userAchievements.stats.referrals} referidos hasta ahora</p>
                </div>
                <motion.button
                  className="btn-primary py-2 px-4"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <UserPlus size={16} />
                  Invitar
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === 'all' ? 'bg-gold-500 text-dark-950' : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              Todos ({achievements.length})
            </button>
            {Object.entries(achievementCategories).map(([key, cat]) => {
              const Icon = iconMap[cat.icon] || Award;
              const count = achievements.filter(a => a.category === key).length;
              return (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeCategory === key ? 'bg-gold-500 text-dark-950' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <Icon size={16} />
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Achievements Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredAchievements.map((achievement, index) => {
              const isUnlocked = userAchievements.unlockedIds.includes(achievement.id);
              const category = achievementCategories[achievement.category];
              
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`glass-card p-5 transition-all ${
                    isUnlocked 
                      ? 'bg-white/10 border-gold-500/30' 
                      : 'opacity-60 grayscale'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl ${
                      !isUnlocked && 'opacity-50'
                    }`}>
                      {isUnlocked ? achievement.icon : <Lock size={24} className="text-white" />}
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gold-500/20">
                      <Star size={12} className="text-gold-500" />
                      <span className="text-xs font-bold text-gold-500">{achievement.points}</span>
                    </div>
                  </div>
                  <h4 className="font-heading font-bold text-white mb-1">{achievement.name}</h4>
                  <p className="text-sm text-gray-400 mb-3">{achievement.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      isUnlocked 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-white/10 text-gray-500'
                    }`}>
                      {isUnlocked ? 'Desbloqueado' : 'Bloqueado'}
                    </span>
                    {isUnlocked && (
                      <CheckCircle size={16} className="text-green-400" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Progress Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 glass-card p-6"
          >
            <h3 className="font-heading font-bold text-lg text-white mb-4">Tu Progreso</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-3 mb-2">
                  <Users size={20} className="text-blue-400" />
                  <span className="text-gray-400">Conexiones</span>
                </div>
                <p className="font-bold text-2xl text-white">{userAchievements.stats.connections}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar size={20} className="text-purple-400" />
                  <span className="text-gray-400">Eventos</span>
                </div>
                <p className="font-bold text-2xl text-white">{userAchievements.stats.events}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-3 mb-2">
                  <UserPlus size={20} className="text-green-400" />
                  <span className="text-gray-400">Referidos</span>
                </div>
                <p className="font-bold text-2xl text-white">{userAchievements.stats.referrals}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-3 mb-2">
                  <Zap size={20} className="text-orange-400" />
                  <span className="text-gray-400">Racha actual</span>
                </div>
                <p className="font-bold text-2xl text-white">{userAchievements.stats.streak} eventos</p>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
