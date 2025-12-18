import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { feedAPI, filesAPI } from '../../services/api';
import {
  Image,
  Video,
  FileText,
  X,
  Send,
  Smile,
  Globe,
  Users,
  Lock,
  ChevronDown,
  Play,
  Loader2,
} from 'lucide-react';

const visibilityOptions = [
  { id: 'public', label: 'Público', icon: Globe, description: 'Visible para todos' },
  { id: 'members', label: 'Solo Miembros', icon: Users, description: 'Solo miembros de EA' },
  { id: 'connections', label: 'Conexiones', icon: Lock, description: 'Solo tus conexiones' },
];

export default function CreatePost({ onPostCreated }) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [mediaFiles, setMediaFiles] = useState([]); // Raw files to upload
  const [visibility, setVisibility] = useState('public');
  const [showVisibilityMenu, setShowVisibilityMenu] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMediaPreview, setShowMediaPreview] = useState(false);
  const fileInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const handleFileSelect = (e, type) => {
    const files = Array.from(e.target.files);
    const newMedia = files.map(file => ({
      id: Date.now() + Math.random(),
      file,
      type: type || (file.type.startsWith('video') ? 'video' : 'image'),
      preview: URL.createObjectURL(file),
      name: file.name,
    }));
    setMediaFiles(prev => [...prev, ...newMedia].slice(0, 4)); // Max 4 media items
    setShowMediaPreview(true);
  };

  const removeMedia = (id) => {
    setMediaFiles(prev => {
      const updated = prev.filter(m => m.id !== id);
      if (updated.length === 0) setShowMediaPreview(false);
      return updated;
    });
  };

  const handleSubmit = async () => {
    if (!content.trim() && mediaFiles.length === 0) return;
    
    setIsSubmitting(true);
    
    try {
        // 1. Upload files first
        const uploadedMedia = [];
        if (mediaFiles.length > 0) {
            for (const item of mediaFiles) {
                const result = await filesAPI.upload(item.file);
                uploadedMedia.push({
                    type: item.type,
                    url: result.url // The API should return the full URL
                });
            }
        }

        // 2. Create Post
        const postData = {
            content,
            visibility,
            media: uploadedMedia
        };

        const response = await feedAPI.createPost(postData);
        
        // 3. Notify parent to refresh feed
        if (onPostCreated) {
            onPostCreated(response);
        }
        
        // Reset form
        setContent('');
        setMediaFiles([]);
        setShowMediaPreview(false);
    } catch (error) {
        console.error("Error creating post:", error);
        alert("Error al publicar. Por favor intenta de nuevo.");
    } finally {
        setIsSubmitting(false);
    }
  };

  const selectedVisibility = visibilityOptions.find(v => v.id === visibility);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center flex-shrink-0 overflow-hidden">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-lg font-bold text-[#d4af37]">{user?.name?.charAt(0) || 'U'}</span>
            )}
          </div>
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`¿Qué quieres compartir, ${user?.name?.split(' ')[0] || 'colega'}?`}
              className="w-full resize-none border-0 focus:ring-0 text-gray-700 placeholder-gray-400 text-lg min-h-[80px]"
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Media Preview */}
      <AnimatePresence>
        {showMediaPreview && mediaFiles.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-b border-gray-100"
          >
            <div className={`p-4 grid gap-2 ${
              mediaFiles.length === 1 ? 'grid-cols-1' :
              mediaFiles.length === 2 ? 'grid-cols-2' :
              'grid-cols-2'
            }`}>
              {mediaFiles.map((item, index) => (
                <div
                  key={item.id}
                  className={`relative rounded-xl overflow-hidden bg-gray-100 ${
                    mediaFiles.length === 3 && index === 0 ? 'row-span-2' : ''
                  }`}
                >
                  {item.type === 'video' ? (
                    <div className="relative aspect-video">
                      <video
                        src={item.preview}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                          <Play size={24} className="text-[#1e3a5f] ml-1" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.preview}
                      alt=""
                      className={`w-full object-cover ${
                        mediaFiles.length === 1 ? 'max-h-96' : 'aspect-square'
                      }`}
                    />
                  )}
                  <button
                    onClick={() => removeMedia(item.id)}
                    className="absolute top-2 right-2 w-8 h-8 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions Bar */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {/* Image Upload */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFileSelect(e, 'image')}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Image size={20} className="text-green-600" />
            <span className="hidden sm:inline text-sm">Foto</span>
          </button>

          {/* Video Upload */}
          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            onChange={(e) => handleFileSelect(e, 'video')}
            className="hidden"
          />
          <button
            onClick={() => videoInputRef.current?.click()}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Video size={20} className="text-blue-600" />
            <span className="hidden sm:inline text-sm">Video</span>
          </button>

          {/* Document */}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            <FileText size={20} className="text-orange-600" />
            <span className="hidden sm:inline text-sm">Documento</span>
          </button>

          {/* Emoji */}
          <button className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            <Smile size={20} className="text-yellow-600" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          {/* Visibility Selector */}
          <div className="relative">
            <button
              onClick={() => setShowVisibilityMenu(!showVisibilityMenu)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <selectedVisibility.icon size={16} />
              <span className="hidden sm:inline">{selectedVisibility.label}</span>
              <ChevronDown size={14} />
            </button>

            <AnimatePresence>
              {showVisibilityMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 bottom-full mb-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-10"
                >
                  {visibilityOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => {
                        setVisibility(option.id);
                        setShowVisibilityMenu(false);
                      }}
                      className={`w-full flex items-start gap-3 p-3 hover:bg-gray-50 transition-colors ${
                        visibility === option.id ? 'bg-[#1e3a5f]/5' : ''
                      }`}
                    >
                      <option.icon size={20} className={visibility === option.id ? 'text-[#1e3a5f]' : 'text-gray-400'} />
                      <div className="text-left">
                        <p className={`font-medium ${visibility === option.id ? 'text-[#1e3a5f]' : 'text-gray-700'}`}>
                          {option.label}
                        </p>
                        <p className="text-xs text-gray-500">{option.description}</p>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || (!content.trim() && mediaFiles.length === 0)}
            className="flex items-center gap-2 px-5 py-2 bg-[#1e3a5f] text-white rounded-lg font-medium hover:bg-[#152a45] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span className="hidden sm:inline">Publicando...</span>
              </>
            ) : (
              <>
                <Send size={18} />
                <span className="hidden sm:inline">Publicar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
