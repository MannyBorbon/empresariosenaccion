// Sistema de Logros y Gamificación para Empresarios en Acción

export const achievementCategories = {
  networking: {
    name: 'Networking',
    icon: 'Users',
    color: 'from-blue-500 to-blue-600',
  },
  referrals: {
    name: 'Referidos',
    icon: 'UserPlus',
    color: 'from-green-500 to-green-600',
  },
  events: {
    name: 'Eventos',
    icon: 'Calendar',
    color: 'from-purple-500 to-purple-600',
  },
  engagement: {
    name: 'Participación',
    icon: 'Star',
    color: 'from-gold-500 to-gold-600',
  },
  milestones: {
    name: 'Hitos',
    icon: 'Trophy',
    color: 'from-orange-500 to-orange-600',
  },
};

export const achievements = [
  // Networking Achievements
  {
    id: 'first-connection',
    name: 'Primera Conexión',
    description: 'Conecta con tu primer empresario',
    category: 'networking',
    points: 10,
    icon: '🤝',
    requirement: { type: 'connections', count: 1 },
  },
  {
    id: 'networker-10',
    name: 'Networker Activo',
    description: 'Conecta con 10 empresarios',
    category: 'networking',
    points: 50,
    icon: '🌐',
    requirement: { type: 'connections', count: 10 },
  },
  {
    id: 'networker-50',
    name: 'Super Networker',
    description: 'Conecta con 50 empresarios',
    category: 'networking',
    points: 150,
    icon: '🌟',
    requirement: { type: 'connections', count: 50 },
  },
  {
    id: 'networker-100',
    name: 'Maestro del Networking',
    description: 'Conecta con 100 empresarios',
    category: 'networking',
    points: 300,
    icon: '👑',
    requirement: { type: 'connections', count: 100 },
  },
  {
    id: 'industry-connector',
    name: 'Conector de Industrias',
    description: 'Conecta con empresarios de 5 industrias diferentes',
    category: 'networking',
    points: 100,
    icon: '🔗',
    requirement: { type: 'industries', count: 5 },
  },

  // Referral Achievements
  {
    id: 'first-referral',
    name: 'Embajador Inicial',
    description: 'Refiere a tu primer empresario',
    category: 'referrals',
    points: 100,
    icon: '📣',
    requirement: { type: 'referrals', count: 1 },
  },
  {
    id: 'referrer-5',
    name: 'Embajador Bronce',
    description: 'Refiere a 5 empresarios',
    category: 'referrals',
    points: 250,
    icon: '🥉',
    requirement: { type: 'referrals', count: 5 },
  },
  {
    id: 'referrer-10',
    name: 'Embajador Plata',
    description: 'Refiere a 10 empresarios',
    category: 'referrals',
    points: 500,
    icon: '🥈',
    requirement: { type: 'referrals', count: 10 },
  },
  {
    id: 'referrer-25',
    name: 'Embajador Oro',
    description: 'Refiere a 25 empresarios',
    category: 'referrals',
    points: 1000,
    icon: '🥇',
    requirement: { type: 'referrals', count: 25 },
  },
  {
    id: 'referrer-50',
    name: 'Embajador Diamante',
    description: 'Refiere a 50 empresarios',
    category: 'referrals',
    points: 2500,
    icon: '💎',
    requirement: { type: 'referrals', count: 50 },
  },

  // Event Achievements
  {
    id: 'first-event',
    name: 'Primera Reunión',
    description: 'Asiste a tu primer evento',
    category: 'events',
    points: 25,
    icon: '🎉',
    requirement: { type: 'events', count: 1 },
  },
  {
    id: 'regular-5',
    name: 'Asistente Regular',
    description: 'Asiste a 5 eventos',
    category: 'events',
    points: 75,
    icon: '📅',
    requirement: { type: 'events', count: 5 },
  },
  {
    id: 'regular-10',
    name: 'Miembro Comprometido',
    description: 'Asiste a 10 eventos',
    category: 'events',
    points: 150,
    icon: '🎯',
    requirement: { type: 'events', count: 10 },
  },
  {
    id: 'regular-25',
    name: 'Pilar de la Comunidad',
    description: 'Asiste a 25 eventos',
    category: 'events',
    points: 400,
    icon: '🏛️',
    requirement: { type: 'events', count: 25 },
  },
  {
    id: 'regular-50',
    name: 'Leyenda de EA',
    description: 'Asiste a 50 eventos',
    category: 'events',
    points: 1000,
    icon: '🏆',
    requirement: { type: 'events', count: 50 },
  },
  {
    id: 'streak-3',
    name: 'Racha de 3',
    description: 'Asiste a 3 eventos consecutivos',
    category: 'events',
    points: 50,
    icon: '🔥',
    requirement: { type: 'streak', count: 3 },
  },
  {
    id: 'streak-6',
    name: 'Racha Imparable',
    description: 'Asiste a 6 eventos consecutivos',
    category: 'events',
    points: 150,
    icon: '⚡',
    requirement: { type: 'streak', count: 6 },
  },

  // Engagement Achievements
  {
    id: 'profile-complete',
    name: 'Perfil Completo',
    description: 'Completa tu perfil al 100%',
    category: 'engagement',
    points: 50,
    icon: '✅',
    requirement: { type: 'profile', count: 100 },
  },
  {
    id: 'first-post',
    name: 'Primera Publicación',
    description: 'Comparte tu primera actualización',
    category: 'engagement',
    points: 25,
    icon: '📝',
    requirement: { type: 'posts', count: 1 },
  },
  {
    id: 'helpful-10',
    name: 'Miembro Útil',
    description: 'Recibe 10 reacciones positivas',
    category: 'engagement',
    points: 75,
    icon: '👍',
    requirement: { type: 'reactions', count: 10 },
  },
  {
    id: 'mentor',
    name: 'Mentor',
    description: 'Ayuda a 5 nuevos miembros',
    category: 'engagement',
    points: 200,
    icon: '🎓',
    requirement: { type: 'mentoring', count: 5 },
  },
  {
    id: 'speaker',
    name: 'Speaker',
    description: 'Presenta en un evento de EA',
    category: 'engagement',
    points: 300,
    icon: '🎤',
    requirement: { type: 'speaking', count: 1 },
  },

  // Milestone Achievements
  {
    id: 'member-1year',
    name: 'Primer Aniversario',
    description: '1 año como miembro de EA',
    category: 'milestones',
    points: 200,
    icon: '🎂',
    requirement: { type: 'membership_years', count: 1 },
  },
  {
    id: 'member-3years',
    name: 'Veterano',
    description: '3 años como miembro de EA',
    category: 'milestones',
    points: 500,
    icon: '🌳',
    requirement: { type: 'membership_years', count: 3 },
  },
  {
    id: 'member-5years',
    name: 'Fundador Honorario',
    description: '5 años como miembro de EA',
    category: 'milestones',
    points: 1000,
    icon: '⭐',
    requirement: { type: 'membership_years', count: 5 },
  },
  {
    id: 'points-1000',
    name: 'Mil Puntos',
    description: 'Acumula 1,000 puntos',
    category: 'milestones',
    points: 100,
    icon: '🎯',
    requirement: { type: 'total_points', count: 1000 },
  },
  {
    id: 'points-5000',
    name: 'Cinco Mil',
    description: 'Acumula 5,000 puntos',
    category: 'milestones',
    points: 250,
    icon: '🚀',
    requirement: { type: 'total_points', count: 5000 },
  },
  {
    id: 'points-10000',
    name: 'Diez Mil',
    description: 'Acumula 10,000 puntos',
    category: 'milestones',
    points: 500,
    icon: '💫',
    requirement: { type: 'total_points', count: 10000 },
  },
];

export const memberLevels = [
  { name: 'Nuevo', minPoints: 0, maxPoints: 499, color: 'from-gray-400 to-gray-500', icon: '🌱' },
  { name: 'Bronce', minPoints: 500, maxPoints: 1499, color: 'from-amber-600 to-amber-700', icon: '🥉' },
  { name: 'Plata', minPoints: 1500, maxPoints: 3499, color: 'from-gray-300 to-gray-400', icon: '🥈' },
  { name: 'Oro', minPoints: 3500, maxPoints: 6999, color: 'from-yellow-400 to-yellow-500', icon: '🥇' },
  { name: 'Platino', minPoints: 7000, maxPoints: 14999, color: 'from-purple-400 to-purple-500', icon: '💎' },
  { name: 'Diamante', minPoints: 15000, maxPoints: Infinity, color: 'from-cyan-300 to-blue-400', icon: '👑' },
];

export const getMemberLevel = (points) => {
  return memberLevels.find(level => points >= level.minPoints && points <= level.maxPoints) || memberLevels[0];
};

export const getNextLevel = (points) => {
  const currentIndex = memberLevels.findIndex(level => points >= level.minPoints && points <= level.maxPoints);
  return memberLevels[currentIndex + 1] || null;
};

export const calculateProgress = (points) => {
  const currentLevel = getMemberLevel(points);
  const nextLevel = getNextLevel(points);
  
  if (!nextLevel) return 100;
  
  const levelRange = nextLevel.minPoints - currentLevel.minPoints;
  const progress = points - currentLevel.minPoints;
  
  return Math.round((progress / levelRange) * 100);
};

// Rewards for referrals
export const referralRewards = [
  { referrals: 1, reward: '1 mes gratis de membresía', points: 100 },
  { referrals: 3, reward: 'Acceso VIP a próximo evento', points: 300 },
  { referrals: 5, reward: 'Sesión de mentoría 1-a-1', points: 500 },
  { referrals: 10, reward: 'Feature en newsletter', points: 1000 },
  { referrals: 25, reward: 'Membresía anual gratis', points: 2500 },
];
