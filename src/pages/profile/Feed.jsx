import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { feedAPI } from '../../services/api';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import CreatePost from '../../components/profile/CreatePost';
import PostCard from '../../components/profile/PostCard';
import {
  TrendingUp,
  Users,
  Calendar,
  ArrowRight,
  Sparkles,
  Loader2,
} from 'lucide-react';

const trendingTopics = [
  { tag: '#Networking', posts: 234 },
  { tag: '#MarketingDigital', posts: 189 },
  { tag: '#Emprendimiento', posts: 156 },
  { tag: '#Liderazgo', posts: 134 },
  { tag: '#Ventas', posts: 98 },
];

const suggestedConnections = [
  { name: 'Roberto Méndez', company: 'Méndez Auto', initials: 'RM' },
  { name: 'Carmen Silva', company: 'Silva Designs', initials: 'CS' },
  { name: 'Diego Fernández', company: 'DF Tech', initials: 'DF' },
];

const upcomingEvents = [
  { title: 'Reunión Mensual', date: '3 Dic', time: '9:00 AM' },
  { title: 'Taller Marketing', date: '10 Dic', time: '6:00 PM' },
];

export default function Feed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setIsLoading(true);
      const data = await feedAPI.getPosts();
      // Ensure data is an array
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error loading posts:', err);
      setError('No se pudieron cargar las publicaciones. Intenta de nuevo más tarde.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    // Optimistically add the new post or reload feed
    // Ideally the API returns the full post object with author details
    // For now we'll reload to be safe and consistent with server state
    loadPosts();
  };

  const handleDeletePost = (postId) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="Feed" 
          subtitle="Mantente conectado con la comunidad"
        />

        <main className="p-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-6">
              {/* Create Post */}
              <CreatePost onPostCreated={handlePostCreated} />

              {/* Loading State */}
              {isLoading && (
                <div className="flex justify-center py-12">
                  <Loader2 size={32} className="text-[#d4af37] animate-spin" />
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center">
                  {error}
                  <button 
                    onClick={loadPosts}
                    className="block mx-auto mt-2 text-sm font-semibold hover:underline"
                  >
                    Intentar de nuevo
                  </button>
                </div>
              )}

              {/* Empty State */}
              {!isLoading && !error && posts.length === 0 && (
                <div className="bg-white p-8 rounded-xl text-center text-gray-500 border border-gray-100">
                  <p>No hay publicaciones aún. ¡Sé el primero en compartir algo!</p>
                </div>
              )}

              {/* Posts */}
              {!isLoading && posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  isOwner={post.user_id === user?.id} // Check ownership
                  onDelete={handleDeletePost}
                />
              ))}

              {/* Load More - Placeholder logic for now */}
              {!isLoading && posts.length > 0 && (
                <div className="text-center py-4">
                  <button className="px-6 py-2 text-[#1e3a5f] font-medium hover:bg-white rounded-lg transition-colors">
                    Cargar más publicaciones
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24"
              >
                <div className="h-16 bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f]" />
                <div className="px-4 pb-4 -mt-8">
                  <div className="w-16 h-16 rounded-full bg-[#1e3a5f] border-4 border-white flex items-center justify-center mb-3 overflow-hidden">
                    {user?.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-xl font-bold text-[#d4af37]">{user?.name?.charAt(0) || 'U'}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-[#1e3a5f]">{user?.name}</h3>
                  <p className="text-sm text-gray-500">{user?.company || 'Miembro'}</p>
                  
                  {/* Points Display */}
                   <div className="mt-3 flex items-center gap-2 px-3 py-1.5 bg-[#d4af37]/10 rounded-lg w-fit">
                    <Sparkles size={14} className="text-[#d4af37]" />
                    <span className="text-sm font-bold text-[#1e3a5f]">{user?.points || 0} Puntos</span>
                  </div>

                  <Link
                    to="/perfil/mi-perfil"
                    className="mt-4 flex items-center justify-center gap-2 w-full py-2 border border-[#1e3a5f] text-[#1e3a5f] rounded-lg text-sm font-medium hover:bg-[#1e3a5f]/5 transition-colors"
                  >
                    Ver mi perfil
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>

              {/* Trending Topics */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
              >
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp size={18} className="text-[#d4af37]" />
                  <h3 className="font-bold text-[#1e3a5f]">Tendencias</h3>
                </div>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <button
                      key={index}
                      className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-[#1e3a5f] font-medium">{topic.tag}</span>
                      <span className="text-xs text-gray-400">{topic.posts} posts</span>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Suggested Connections */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Users size={18} className="text-[#d4af37]" />
                  <h3 className="font-bold text-[#1e3a5f]">Sugerencias</h3>
                </div>
                <div className="space-y-3">
                  {suggestedConnections.map((person, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1e3a5f] flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-[#d4af37]">{person.initials}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[#1e3a5f] text-sm truncate">{person.name}</p>
                        <p className="text-xs text-gray-500 truncate">{person.company}</p>
                      </div>
                      <button className="text-xs font-medium text-[#d4af37] hover:underline">
                        Conectar
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Upcoming Events */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Calendar size={18} className="text-[#d4af37]" />
                  <h3 className="font-bold text-[#1e3a5f]">Próximos Eventos</h3>
                </div>
                <div className="space-y-3">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-12 h-12 rounded-lg bg-[#d4af37]/10 flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-[#1e3a5f]">{event.date.split(' ')[0]}</span>
                        <span className="text-xs text-[#1e3a5f]/60">{event.date.split(' ')[1]}</span>
                      </div>
                      <div>
                        <p className="font-medium text-[#1e3a5f] text-sm">{event.title}</p>
                        <p className="text-xs text-gray-500">{event.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  to="/perfil/eventos"
                  className="mt-3 flex items-center justify-center gap-2 w-full py-2 text-[#1e3a5f] text-sm font-medium hover:underline"
                >
                  Ver todos los eventos
                  <ArrowRight size={14} />
                </Link>
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
