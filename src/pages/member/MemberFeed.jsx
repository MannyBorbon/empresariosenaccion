import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  Image,
  Video,
  Send,
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  X,
  Smile,
  BadgeCheck,
  Globe,
  Users,
  Lock,
  Loader2,
  Trash2,
  Flag,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function MemberFeed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostMedia, setNewPostMedia] = useState([]);
  const [isPosting, setIsPosting] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [visibility, setVisibility] = useState('public');
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadFeed();
  }, []);

  const loadFeed = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/posts.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setPosts(data.posts || []);
      }
    } catch (error) {
      console.error('Error loading feed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const token = localStorage.getItem('ea_token');
    
    for (const file of files) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('category', 'publicaciones');
      formData.append('user_id', user.id);

      try {
        const response = await fetch(`${API_BASE}/upload.php`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        });
        const data = await response.json();
        if (data.success) {
          setNewPostMedia(prev => [...prev, {
            url: data.url,
            type: data.type,
            filename: data.filename
          }]);
        }
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    }
  };

  const removeMedia = (index) => {
    setNewPostMedia(prev => prev.filter((_, i) => i !== index));
  };

  const handleCreatePost = async () => {
    if (!newPostContent.trim() && newPostMedia.length === 0) return;

    setIsPosting(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/posts.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          content: newPostContent,
          media: newPostMedia,
          visibility
        })
      });
      const data = await response.json();
      if (data.success) {
        setPosts(prev => [data.post, ...prev]);
        setNewPostContent('');
        setNewPostMedia([]);
        setShowCreatePost(false);
      }
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setIsPosting(false);
    }
  };

  const handleLike = async (postId) => {
    const token = localStorage.getItem('ea_token');
    try {
      const response = await fetch(`${API_BASE}/posts.php`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ action: 'like', post_id: postId })
      });
      const data = await response.json();
      if (data.success) {
        setPosts(prev => prev.map(post => {
          if (post.id === postId) {
            return {
              ...post,
              user_liked: data.liked,
              likes_count: data.liked ? post.likes_count + 1 : post.likes_count - 1
            };
          }
          return post;
        }));
      }
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const visibilityOptions = [
    { value: 'public', label: 'Público', icon: Globe },
    { value: 'members', label: 'Solo Miembros', icon: Users },
    { value: 'connections', label: 'Conexiones', icon: Lock },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Create Post Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4"
      >
        <div className="flex items-start gap-3">
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0)}
            </div>
          )}
          <div className="flex-1">
            <button
              onClick={() => setShowCreatePost(true)}
              className="w-full text-left px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition-colors"
            >
              ¿Qué quieres compartir, {user?.name?.split(' ')[0]}?
            </button>
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
              <button
                onClick={() => {
                  setShowCreatePost(true);
                  setTimeout(() => fileInputRef.current?.click(), 100);
                }}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Image size={20} className="text-green-500" />
                Foto
              </button>
              <button
                onClick={() => {
                  setShowCreatePost(true);
                  setTimeout(() => fileInputRef.current?.click(), 100);
                }}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Video size={20} className="text-blue-500" />
                Video
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle size={32} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay publicaciones aún</h3>
            <p className="text-gray-500 mb-4">¡Sé el primero en compartir algo con la comunidad!</p>
            <button
              onClick={() => setShowCreatePost(true)}
              className="px-6 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] transition-colors"
            >
              Crear publicación
            </button>
          </div>
        ) : (
          posts.map((post, index) => (
            <PostCard 
              key={post.id} 
              post={post} 
              onLike={handleLike}
              index={index}
            />
          ))
        )}
      </div>

      {/* Create Post Modal */}
      <AnimatePresence>
        {showCreatePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreatePost(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Crear publicación</h2>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4 max-h-96 overflow-y-auto">
                <div className="flex items-center gap-3 mb-4">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                      {user?.name?.charAt(0)}
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-gray-900">{user?.name}</p>
                    <select
                      value={visibility}
                      onChange={(e) => setVisibility(e.target.value)}
                      className="text-sm text-gray-500 bg-gray-100 rounded-lg px-2 py-1 border-none"
                    >
                      {visibilityOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="¿Qué quieres compartir?"
                  className="w-full min-h-32 resize-none border-none outline-none text-gray-900 placeholder-gray-400"
                  autoFocus
                />

                {/* Media Preview */}
                {newPostMedia.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {newPostMedia.map((media, index) => (
                      <div key={index} className="relative group">
                        {media.type === 'image' ? (
                          <img src={media.url} alt="" className="w-full h-32 object-cover rounded-lg" />
                        ) : (
                          <video src={media.url} className="w-full h-32 object-cover rounded-lg" />
                        )}
                        <button
                          onClick={() => removeMedia(index)}
                          className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,video/*"
                      multiple
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <Image size={24} className="text-green-500" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                      <Smile size={24} className="text-yellow-500" />
                    </button>
                  </div>
                  <button
                    onClick={handleCreatePost}
                    disabled={isPosting || (!newPostContent.trim() && newPostMedia.length === 0)}
                    className="px-6 py-2 bg-[#1e3a5f] text-white rounded-full font-medium hover:bg-[#152a45] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                  >
                    {isPosting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Publicando...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Publicar
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PostCard({ post, onLike, index }) {
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const loadComments = async () => {
    if (comments.length > 0) {
      setShowComments(!showComments);
      return;
    }

    setIsLoadingComments(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'https://albormockups.com/api'}/posts/${post.id}/comments`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setComments(data.comments || []);
        setShowComments(true);
      }
    } catch (error) {
      console.error('Error loading comments:', error);
    } finally {
      setIsLoadingComments(false);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'https://albormockups.com/api'}/posts/${post.id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ content: newComment })
      });
      const data = await response.json();
      if (data.success) {
        setComments(prev => [...prev, data.comment]);
        setNewComment('');
      }
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Ahora';
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    if (days < 7) return `${days}d`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
    >
      {/* Post Header */}
      <div className="p-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            {post.author_avatar ? (
              <img src={post.author_avatar} alt={post.author_name} className="w-12 h-12 rounded-full object-cover" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                {post.author_name?.charAt(0)}
              </div>
            )}
            {post.author_is_provider && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#d4af37] rounded-full flex items-center justify-center">
                <BadgeCheck size={12} className="text-white" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900">{post.author_name}</span>
              {post.author_is_provider && (
                <span className="text-xs text-[#d4af37] font-medium">Proveedor Verificado</span>
              )}
            </div>
            <p className="text-sm text-gray-500">{post.author_title} • {post.author_company}</p>
            <p className="text-xs text-gray-400">{formatDate(post.created_at)}</p>
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <MoreHorizontal size={20} className="text-gray-400" />
          </button>
          {showMenu && (
            <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-1 z-10">
              <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                <Flag size={16} />
                Reportar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Post Content */}
      {post.content && (
        <div className="px-4 pb-3">
          <p className="text-gray-900 whitespace-pre-wrap">{post.content}</p>
        </div>
      )}

      {/* Post Media */}
      {post.media && post.media.length > 0 && (
        <div className={`grid ${post.media.length === 1 ? 'grid-cols-1' : 'grid-cols-2'} gap-0.5`}>
          {post.media.map((media, idx) => (
            <div key={idx} className={post.media.length === 1 ? '' : 'aspect-square'}>
              {media.type === 'image' ? (
                <img 
                  src={media.url} 
                  alt="" 
                  className={`w-full ${post.media.length === 1 ? 'max-h-96' : 'h-full'} object-cover`}
                />
              ) : (
                <video 
                  src={media.url} 
                  controls 
                  className={`w-full ${post.media.length === 1 ? 'max-h-96' : 'h-full'} object-cover`}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Post Stats */}
      <div className="px-4 py-2 flex items-center justify-between text-sm text-gray-500 border-b border-gray-100">
        <div className="flex items-center gap-1">
          {post.likes_count > 0 && (
            <>
              <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <Heart size={12} className="text-white fill-white" />
              </div>
              <span>{post.likes_count}</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-4">
          {post.comments_count > 0 && (
            <span>{post.comments_count} comentarios</span>
          )}
        </div>
      </div>

      {/* Post Actions */}
      <div className="px-4 py-1 flex items-center border-b border-gray-100">
        <button
          onClick={() => onLike(post.id)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-colors ${
            post.user_liked ? 'text-red-500' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Heart size={20} className={post.user_liked ? 'fill-current' : ''} />
          <span className="font-medium">Me gusta</span>
        </button>
        <button
          onClick={loadComments}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
        >
          {isLoadingComments ? (
            <Loader2 size={20} className="animate-spin" />
          ) : (
            <MessageCircle size={20} />
          )}
          <span className="font-medium">Comentar</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <Share2 size={20} />
          <span className="font-medium">Compartir</span>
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
                <div className="w-8 h-8 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  U
                </div>
                <div className="flex-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                    placeholder="Escribe un comentario..."
                    className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                  <button
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="p-2 text-[#1e3a5f] hover:bg-gray-100 rounded-full disabled:opacity-50"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>

              {/* Comments List */}
              {comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-3">
                  {comment.avatar ? (
                    <img src={comment.avatar} alt={comment.name} className="w-8 h-8 rounded-full object-cover" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white text-sm font-bold">
                      {comment.name?.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="bg-gray-100 rounded-2xl px-4 py-2">
                      <p className="font-semibold text-sm text-gray-900">{comment.name}</p>
                      <p className="text-sm text-gray-700">{comment.content}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-1 px-2 text-xs text-gray-500">
                      <button className="hover:underline">Me gusta</button>
                      <button className="hover:underline">Responder</button>
                      <span>{formatDate(comment.created_at)}</span>
                    </div>
                  </div>
                </div>
              ))}

              {comments.length === 0 && (
                <p className="text-center text-gray-500 text-sm py-4">
                  No hay comentarios aún. ¡Sé el primero en comentar!
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
