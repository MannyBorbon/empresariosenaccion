import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import ShareModal from '../../components/member/ShareModal';
import {
  Camera,
  Edit,
  MapPin,
  Briefcase,
  Globe,
  Linkedin,
  Mail,
  Phone,
  Award,
  Users,
  Calendar,
  BadgeCheck,
  Plus,
  X,
  Check,
  Loader2,
  Share2,
  MessageSquare,
  UserPlus,
  UserMinus,
  Clock,
  Gift,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function MemberProfile() {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [isUploading, setIsUploading] = useState(false);
  const [showSkillsModal, setShowSkillsModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageContent, setMessageContent] = useState('');
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [skills, setSkills] = useState([]);
  
  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const isOwnProfile = !userId || userId === currentUser?.id?.toString();

  useEffect(() => {
    loadProfile();
  }, [userId]);

  const loadProfile = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('ea_token');
      const endpoint = isOwnProfile ? '/profile.php?action=me' : `/profile.php?id=${userId}`;
      
      const response = await fetch(`${API_BASE}${endpoint}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (data.success) {
        setProfile(data.user);
        setEditData(data.user);
        setSkills(data.user.skills || []);
        loadUserPosts(data.user.id);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadUserPosts = async (profileId) => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/profile.php?action=user_posts&id=${profileId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setPosts(data.posts || []);
      }
    } catch (error) {
      console.error('Error loading posts:', error);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const formData = new FormData();
      formData.append('file', file);
      formData.append('category', 'avatars');
      formData.append('user_id', currentUser.id);

      const uploadResponse = await fetch(`${API_BASE}/upload.php`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      const uploadData = await uploadResponse.json();

      if (uploadData.success) {
        const updateResponse = await fetch(`${API_BASE}/profile.php?action=avatar`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ url: uploadData.url })
        });
        const updateData = await updateResponse.json();
        
        if (updateData.success) {
          setProfile(prev => ({ ...prev, avatar: uploadData.url }));
        }
      }
    } catch (error) {
      console.error('Error uploading avatar:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const formData = new FormData();
      formData.append('file', file);
      formData.append('category', 'miembros');
      formData.append('user_id', currentUser.id);

      const uploadResponse = await fetch(`${API_BASE}/upload.php`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      const uploadData = await uploadResponse.json();

      if (uploadData.success) {
        const updateResponse = await fetch(`${API_BASE}/profile.php?action=cover`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ url: uploadData.url })
        });
        const updateData = await updateResponse.json();
        
        if (updateData.success) {
          setProfile(prev => ({ ...prev, cover_photo: uploadData.url }));
        }
      }
    } catch (error) {
      console.error('Error uploading cover:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/profile.php`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editData)
      });
      const data = await response.json();
      
      if (data.success) {
        setProfile(data.user);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  const handleSaveSkills = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/profile.php?action=skills`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ skills })
      });
      const data = await response.json();
      
      if (data.success) {
        setProfile(prev => ({ ...prev, skills }));
        setShowSkillsModal(false);
      }
    } catch (error) {
      console.error('Error saving skills:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!messageContent.trim() || !profile) return;
    
    setIsSendingMessage(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/messages.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          receiver_id: profile.id,
          subject: 'Mensaje directo',
          content: messageContent
        })
      });
      const data = await response.json();
      
      if (data.success) {
        setShowMessageModal(false);
        setMessageContent('');
        alert('Mensaje enviado correctamente');
      } else {
        alert(data.message || 'Error al enviar mensaje');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error al enviar mensaje');
    } finally {
      setIsSendingMessage(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleConnect = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/connections.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ user_id: profile.id })
      });
      const data = await response.json();
      
      if (data.success) {
        setProfile(prev => ({ ...prev, connection_status: 'pending' }));
      }
    } catch (error) {
      console.error('Error sending connection:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Perfil no encontrado</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Cover & Avatar Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
      >
        {/* Cover Photo */}
        <div className="relative h-48 md:h-64 bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f]">
          {profile.cover_photo && (
            <img 
              src={profile.cover_photo} 
              alt="Cover" 
              className="w-full h-full object-cover"
            />
          )}
          {isOwnProfile && (
            <>
              <input
                ref={coverInputRef}
                type="file"
                accept="image/*"
                onChange={handleCoverUpload}
                className="hidden"
              />
              <button
                onClick={() => coverInputRef.current?.click()}
                disabled={isUploading}
                className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white rounded-lg text-sm font-medium text-gray-700 transition-colors"
              >
                <Camera size={18} />
                Cambiar portada
              </button>
            </>
          )}
        </div>

        {/* Profile Info */}
        <div className="relative px-6 pb-6">
          {/* Avatar */}
          <div className="absolute -top-16 left-6">
            <div className="relative">
              {profile.avatar ? (
                <img 
                  src={profile.avatar} 
                  alt={profile.name}
                  className="w-32 h-32 rounded-full border-4 border-white object-cover bg-white"
                />
              ) : (
                <div className="w-32 h-32 rounded-full border-4 border-white bg-[#1e3a5f] flex items-center justify-center text-white text-4xl font-bold">
                  {profile.name?.charAt(0)}
                </div>
              )}
              {profile.is_toolbox_provider && (
                <div className="absolute bottom-2 right-2 w-8 h-8 bg-[#d4af37] rounded-full flex items-center justify-center border-2 border-white">
                  <BadgeCheck size={18} className="text-white" />
                </div>
              )}
              {isOwnProfile && (
                <>
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => avatarInputRef.current?.click()}
                    disabled={isUploading}
                    className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                  >
                    <Camera size={18} className="text-gray-600" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end pt-4 gap-2">
            {isOwnProfile ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Edit size={18} />
                Editar perfil
              </button>
            ) : (
              <>
                {profile.connection_status === 'accepted' ? (
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                    <UserMinus size={18} />
                    Conectado
                  </button>
                ) : profile.connection_status === 'pending' ? (
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-500 cursor-not-allowed">
                    <Clock size={18} />
                    Pendiente
                  </button>
                ) : (
                  <button
                    onClick={handleConnect}
                    className="flex items-center gap-2 px-4 py-2 bg-[#1e3a5f] text-white rounded-lg text-sm font-medium hover:bg-[#152a45] transition-colors"
                  >
                    <UserPlus size={18} />
                    Conectar
                  </button>
                )}
                <button 
                  onClick={() => setShowMessageModal(true)}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <MessageSquare size={18} />
                  Mensaje
                </button>
                <button
                  onClick={() => setShowShareModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#d4af37] text-white rounded-lg text-sm font-medium hover:bg-[#c4a030] transition-colors"
                >
                  <Gift size={18} />
                  Recomendar
                </button>
              </>
            )}
          </div>

          {/* Name & Title */}
          <div className="mt-12">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
              {profile.is_toolbox_provider && (
                <span className="px-2 py-1 bg-[#d4af37]/10 text-[#d4af37] text-xs font-semibold rounded-full flex items-center gap-1">
                  <BadgeCheck size={14} />
                  Proveedor Verificado
                </span>
              )}
            </div>
            <p className="text-lg text-gray-600 mt-1">{profile.title || profile.headline}</p>
            <p className="text-[#1e3a5f] font-medium">{profile.company}</p>
            
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500">
              {profile.location && (
                <span className="flex items-center gap-1">
                  <MapPin size={16} />
                  {profile.location}
                </span>
              )}
              {profile.industry && (
                <span className="flex items-center gap-1">
                  <Briefcase size={16} />
                  {profile.industry}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Users size={16} />
                {profile.connections_count || 0} conexiones
              </span>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#1e3a5f]">{profile.points || 0}</p>
                <p className="text-sm text-gray-500">Puntos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#1e3a5f]">{profile.total_referrals || 0}</p>
                <p className="text-sm text-gray-500">Referidos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#1e3a5f]">{profile.posts_count || 0}</p>
                <p className="text-sm text-gray-500">Publicaciones</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Badges */}
      {profile.badges && profile.badges.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6"
        >
          <h2 className="text-lg font-bold text-gray-900 mb-4">Insignias</h2>
          <div className="flex flex-wrap gap-3">
            {profile.badges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#d4af37]/10 to-[#d4af37]/5 rounded-full border border-[#d4af37]/20"
              >
                <Award size={18} className="text-[#d4af37]" />
                <span className="text-sm font-medium text-gray-700">{badge.badge_name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Bio & Info */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Left Column - About */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-2 space-y-6"
        >
          {/* About */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Acerca de</h2>
            <p className="text-gray-600 whitespace-pre-wrap">
              {profile.bio || 'Sin descripción aún.'}
            </p>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Habilidades</h2>
              {isOwnProfile && (
                <button
                  onClick={() => setShowSkillsModal(true)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Edit size={18} className="text-gray-500" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.skills && profile.skills.length > 0 ? (
                profile.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-[#1e3a5f]/10 text-[#1e3a5f] rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No hay habilidades agregadas</p>
              )}
            </div>
          </div>

          {/* Posts */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Publicaciones</h2>
            {posts.length > 0 ? (
              <div className="space-y-4">
                {posts.slice(0, 3).map((post) => (
                  <div key={post.id} className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-gray-700 line-clamp-3">{post.content}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span>{post.likes_count} likes</span>
                      <span>{post.comments_count} comentarios</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No hay publicaciones aún</p>
            )}
          </div>
        </motion.div>

        {/* Right Column - Contact & Provider Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {/* Contact Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Contacto</h2>
            <div className="space-y-3">
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-gray-600 hover:text-[#1e3a5f]">
                  <Mail size={18} />
                  <span className="text-sm truncate">{profile.email}</span>
                </a>
              )}
              {profile.phone && (
                <a href={`tel:${profile.phone}`} className="flex items-center gap-3 text-gray-600 hover:text-[#1e3a5f]">
                  <Phone size={18} />
                  <span className="text-sm">{profile.phone}</span>
                </a>
              )}
              {profile.website && (
                <a href={profile.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-[#1e3a5f]">
                  <Globe size={18} />
                  <span className="text-sm truncate">{profile.website}</span>
                </a>
              )}
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-[#1e3a5f]">
                  <Linkedin size={18} />
                  <span className="text-sm">LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          {/* Provider Info */}
          {profile.is_toolbox_provider && profile.provider_info && (
            <div className="bg-gradient-to-br from-[#d4af37]/10 to-[#d4af37]/5 rounded-2xl border border-[#d4af37]/20 p-6">
              <div className="flex items-center gap-2 mb-4">
                <BadgeCheck size={24} className="text-[#d4af37]" />
                <h2 className="text-lg font-bold text-gray-900">Proveedor Toolbox</h2>
              </div>
              <p className="text-sm text-gray-600 mb-3">{profile.toolbox_service_category}</p>
              <p className="text-sm text-gray-600 mb-4">{profile.provider_info.service_description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Descuento miembros:</span>
                <span className="font-bold text-[#d4af37]">{profile.provider_info.discount_percentage}%</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-gray-500">Servicios completados:</span>
                <span className="font-bold text-gray-900">{profile.provider_info.total_services}</span>
              </div>
            </div>
          )}

          {/* Member Since */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 text-gray-600">
              <Calendar size={18} />
              <span className="text-sm">Miembro desde {profile.member_since || new Date(profile.created_at).getFullYear()}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold">Editar perfil</h2>
              <button onClick={() => setIsEditing(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                <input
                  type="text"
                  value={editData.name || ''}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                <input
                  type="text"
                  value={editData.title || ''}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
                <input
                  type="text"
                  value={editData.company || ''}
                  onChange={(e) => setEditData({ ...editData, company: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
                <input
                  type="text"
                  value={editData.location || ''}
                  onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Industria</label>
                <input
                  type="text"
                  value={editData.industry || ''}
                  onChange={(e) => setEditData({ ...editData, industry: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Acerca de</label>
                <textarea
                  value={editData.bio || ''}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                <input
                  type="tel"
                  value={editData.phone || ''}
                  onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sitio Web</label>
                <input
                  type="url"
                  value={editData.website || ''}
                  onChange={(e) => setEditData({ ...editData, website: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
                <input
                  type="url"
                  value={editData.linkedin || ''}
                  onChange={(e) => setEditData({ ...editData, linkedin: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveProfile}
                className="px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] transition-colors"
              >
                Guardar
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Skills Modal */}
      {showSkillsModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl w-full max-w-md"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold">Editar habilidades</h2>
              <button onClick={() => setShowSkillsModal(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="p-4">
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="Agregar habilidad..."
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
                <button
                  onClick={addSkill}
                  className="px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45]"
                >
                  <Plus size={20} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 min-h-24">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-1 px-3 py-1 bg-[#1e3a5f]/10 text-[#1e3a5f] rounded-full text-sm"
                  >
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="hover:text-red-500">
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowSkillsModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveSkills}
                className="px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45]"
              >
                Guardar
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Share/Recommend Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        user={profile}
        referralCode={currentUser?.referral_code}
        type="profile"
      />

      {/* Message Modal */}
      {showMessageModal && profile && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl w-full max-w-md"
          >
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Enviar mensaje</h2>
              <button
                onClick={() => setShowMessageModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-xl">
                {profile.avatar ? (
                  <img src={profile.avatar} alt={profile.name} className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                    {profile.name?.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-gray-900">{profile.name}</p>
                  <p className="text-sm text-gray-500">{profile.company}</p>
                </div>
              </div>
              <textarea
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                placeholder="Escribe tu mensaje..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 resize-none"
              />
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowMessageModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={handleSendMessage}
                disabled={!messageContent.trim() || isSendingMessage}
                className="flex items-center gap-2 px-6 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] disabled:opacity-50"
              >
                {isSendingMessage ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <MessageSquare size={18} />
                )}
                Enviar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
