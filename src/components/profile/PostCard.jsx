import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { feedAPI } from '../../services/api';
import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Bookmark,
  Flag,
  Trash2,
  Edit,
  Globe,
  Users,
  Lock,
  Play,
  X,
  Send,
} from 'lucide-react';

function formatTimeAgo(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString.replace(' ', 'T')); // Handle SQL timestamp format if needed
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);
  
  if (seconds < 60) return 'Ahora';
  if (seconds < 3600) return `Hace ${Math.floor(seconds / 60)} min`;
  if (seconds < 86400) return `Hace ${Math.floor(seconds / 3600)} h`;
  if (seconds < 604800) return `Hace ${Math.floor(seconds / 86400)} días`;
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

const visibilityIcons = {
  public: Globe,
  members: Users,
  connections: Lock,
};

export default function PostCard({ post, onDelete, onEdit, isOwner = false }) {
  const [liked, setLiked] = useState(!!post.is_liked); // API returns 1/0 usually
  const [likesCount, setLikesCount] = useState(parseInt(post.likes_count) || 0);
  const [saved, setSaved] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showFullContent, setShowFullContent] = useState(false);
  const [comment, setComment] = useState('');
  // For demo purposes, we keep local comments state until full comment API is ready
  const [comments, setComments] = useState([]);
  const [lightboxMedia, setLightboxMedia] = useState(null);

  const VisibilityIcon = visibilityIcons[post.visibility] || Globe;
  const contentIsLong = post.content?.length > 300;

  const handleLike = async () => {
    // Optimistic UI update
    const previousLiked = liked;
    const previousCount = likesCount;
    
    setLiked(!liked);
    setLikesCount(prev => !liked ? prev + 1 : prev - 1);

    try {
      await feedAPI.likePost(post.id);
    } catch (error) {
      // Revert on error
      console.error("Error liking post:", error);
      setLiked(previousLiked);
      setLikesCount(previousCount);
    }
  };

  const handleComment = () => {
    if (!comment.trim()) return;
    setComments(prev => [...prev, {
      id: Date.now(),
      author: { name: 'Tú', initials: 'TU' },
      text: comment,
      time: 'Ahora',
    }]);
    setComment('');
    // TODO: Connect to API
  };

  // Ensure author data exists even if sparse
  const authorName = post.author_name || post.author?.name || 'Usuario';
  const authorCompany = post.author_company || post.author?.company || 'Miembro';
  const authorAvatar = post.author_avatar || post.author?.avatar;
  const authorInitials = post.author_initials || post.author?.initials || authorName.charAt(0);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center flex-shrink-0 overflow-hidden">
              {authorAvatar ? (
                <img src={authorAvatar} alt="" className="w-full h-full rounded-full object-cover" />
              ) : (
                <span className="text-lg font-bold text-[#d4af37]">{authorInitials}</span>
              )}
            </div>
            <div>
              <p className="font-semibold text-[#1e3a5f]">{authorName}</p>
              <p className="text-sm text-gray-500">{authorCompany}</p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>{formatTimeAgo(post.created_at || post.createdAt)}</span>
                <span>•</span>
                <VisibilityIcon size={12} />
              </div>
            </div>
          </div>

          {/* Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <MoreHorizontal size={20} className="text-gray-400" />
            </button>

            <AnimatePresence>
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-10"
                >
                  <button
                    onClick={() => { setSaved(!saved); setShowMenu(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                  >
                    <Bookmark size={18} className={saved ? 'text-[#d4af37] fill-[#d4af37]' : 'text-gray-400'} />
                    <span className="text-sm">{saved ? 'Guardado' : 'Guardar'}</span>
                  </button>
                  {isOwner && (
                    <>
                      <button
                        onClick={() => { onEdit?.(post); setShowMenu(false); }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                      >
                        <Edit size={18} className="text-gray-400" />
                        <span className="text-sm">Editar</span>
                      </button>
                      <button
                        onClick={() => { onDelete?.(post.id); setShowMenu(false); }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 text-red-600 transition-colors"
                      >
                        <Trash2 size={18} />
                        <span className="text-sm">Eliminar</span>
                      </button>
                    </>
                  )}
                  {!isOwner && (
                    <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                      <Flag size={18} className="text-gray-400" />
                      <span className="text-sm">Reportar</span>
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Content */}
        {post.content && (
          <div className="px-4 pb-3">
            <p className="text-gray-700 whitespace-pre-wrap">
              {contentIsLong && !showFullContent
                ? post.content.slice(0, 300) + '...'
                : post.content
              }
            </p>
            {contentIsLong && (
              <button
                onClick={() => setShowFullContent(!showFullContent)}
                className="text-[#1e3a5f] font-medium text-sm mt-1 hover:underline"
              >
                {showFullContent ? 'Ver menos' : 'Ver más'}
              </button>
            )}
          </div>
        )}

        {/* Media Grid */}
        {post.media && post.media.length > 0 && (
          <div className={`grid gap-0.5 ${
            post.media.length === 1 ? 'grid-cols-1' :
            post.media.length === 2 ? 'grid-cols-2' :
            post.media.length === 3 ? 'grid-cols-2' :
            'grid-cols-2'
          }`}>
            {post.media.slice(0, 4).map((item, index) => (
              <div
                key={index}
                onClick={() => setLightboxMedia(item)}
                className={`relative cursor-pointer overflow-hidden bg-gray-100 ${
                  post.media.length === 3 && index === 0 ? 'row-span-2' : ''
                } ${post.media.length === 1 ? '' : 'aspect-square'}`}
              >
                {item.type === 'video' ? (
                  <>
                    <video src={item.url} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
                        <Play size={28} className="text-[#1e3a5f] ml-1" />
                      </div>
                    </div>
                  </>
                ) : (
                  <img
                    src={item.url}
                    alt=""
                    className={`w-full h-full object-cover hover:scale-105 transition-transform duration-300 ${
                      post.media.length === 1 ? 'max-h-[500px]' : ''
                    }`}
                  />
                )}
                {index === 3 && post.media.length > 4 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">+{post.media.length - 4}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="px-4 py-3 flex items-center justify-between text-sm text-gray-500 border-b border-gray-100">
          <div className="flex items-center gap-4">
            {likesCount > 0 && (
              <span className="flex items-center gap-1">
                <span className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
                  <Heart size={12} className="text-white fill-white" />
                </span>
                {likesCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setShowComments(!showComments)} className="hover:underline">
              {post.comment_count || comments.length} comentarios
            </button>
            <span>{post.shares_count || 0} compartidos</span>
          </div>
        </div>

        {/* Actions */}
        <div className="px-4 py-2 flex items-center justify-around border-b border-gray-100">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              liked ? 'text-red-500' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Heart size={20} className={liked ? 'fill-red-500' : ''} />
            <span className="hidden sm:inline font-medium">Me gusta</span>
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <MessageCircle size={20} />
            <span className="hidden sm:inline font-medium">Comentar</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            <Share2 size={20} />
            <span className="hidden sm:inline font-medium">Compartir</span>
          </button>
        </div>

        {/* Comments Section */}
        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 space-y-4">
                {/* Comment Input */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#1e3a5f] flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-[#d4af37]">TU</span>
                  </div>
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleComment()}
                      placeholder="Escribe un comentario..."
                      className="w-full px-4 py-2 pr-10 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                    />
                    <button
                      onClick={handleComment}
                      disabled={!comment.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#1e3a5f] disabled:text-gray-300"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-3">
                  {comments.map((c) => (
                    <div key={c.id} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1e3a5f] flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-[#d4af37]">{c.author.initials}</span>
                      </div>
                      <div className="flex-1">
                        <div className="bg-gray-100 rounded-2xl px-4 py-2">
                          <p className="font-semibold text-sm text-[#1e3a5f]">{c.author.name}</p>
                          <p className="text-sm text-gray-700">{c.text}</p>
                        </div>
                        <div className="flex items-center gap-4 mt-1 px-2 text-xs text-gray-500">
                          <button className="hover:underline">Me gusta</button>
                          <button className="hover:underline">Responder</button>
                          <span>{c.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxMedia(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 text-white hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setLightboxMedia(null)}
            >
              <X size={24} />
            </button>
            {lightboxMedia.type === 'video' ? (
              <video
                src={lightboxMedia.url}
                controls
                autoPlay
                className="max-w-full max-h-full rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <img
                src={lightboxMedia.url}
                alt=""
                className="max-w-full max-h-full object-contain rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
