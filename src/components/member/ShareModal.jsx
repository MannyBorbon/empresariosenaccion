import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Copy,
  Check,
  Share2,
  MessageCircle,
  Mail,
  Facebook,
  Linkedin,
  Twitter,
  Link,
  Send,
  Award,
} from 'lucide-react';

export default function ShareModal({ isOpen, onClose, user, referralCode, type = 'profile' }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('share');

  if (!isOpen) return null;

  const baseUrl = 'https://albormockups.com';
  
  // Different share content based on type
  const getShareContent = () => {
    if (type === 'profile' && user) {
      return {
        title: `Conoce a ${user.name} en Empresarios en Acción`,
        text: `Te recomiendo conocer a ${user.name}${user.company ? ` de ${user.company}` : ''} en Empresarios en Acción, una comunidad de empresarios.`,
        url: `${baseUrl}/registro?ref=${referralCode}`,
      };
    }
    return {
      title: 'Únete a Empresarios en Acción',
      text: `Te invito a unirte a Empresarios en Acción, una comunidad de empresarios. Usa mi código: ${referralCode}`,
      url: `${baseUrl}/registro?ref=${referralCode}`,
    };
  };

  const content = getShareContent();

  const copyLink = () => {
    navigator.clipboard.writeText(content.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: content.title,
          text: content.text,
          url: content.url,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      copyLink();
    }
  };

  const shareOptions = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'bg-green-500 hover:bg-green-600',
      url: `https://wa.me/?text=${encodeURIComponent(content.text + ' ' + content.url)}`,
    },
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'bg-blue-600 hover:bg-blue-700',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(content.url)}&quote=${encodeURIComponent(content.text)}`,
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'bg-blue-700 hover:bg-blue-800',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(content.url)}`,
    },
    {
      name: 'Twitter',
      icon: Twitter,
      color: 'bg-sky-500 hover:bg-sky-600',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(content.text)}&url=${encodeURIComponent(content.url)}`,
    },
    {
      name: 'Email',
      icon: Mail,
      color: 'bg-gray-600 hover:bg-gray-700',
      url: `mailto:?subject=${encodeURIComponent(content.title)}&body=${encodeURIComponent(content.text + '\n\n' + content.url)}`,
    },
  ];

  const handleShare = (option) => {
    window.open(option.url, '_blank', 'width=600,height=400');
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-2xl w-full max-w-md overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">
              {type === 'profile' ? 'Recomendar Empresario' : 'Compartir Invitación'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Points Info */}
          <div className="px-4 py-3 bg-[#d4af37]/10 border-b border-[#d4af37]/20">
            <div className="flex items-center gap-2 text-[#d4af37]">
              <Award size={18} />
              <span className="text-sm font-medium">
                Gana <strong>100 puntos</strong> cuando se registren con tu código
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Preview */}
            {type === 'profile' && user && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-4">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                    {user.name?.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-gray-900">{user.name}</p>
                  {user.company && <p className="text-sm text-gray-500">{user.company}</p>}
                </div>
              </div>
            )}

            {/* Share Link */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tu link de referido
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-600 truncate">
                  {content.url}
                </div>
                <button
                  onClick={copyLink}
                  className={`p-2 rounded-lg transition-colors ${
                    copied 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                  }`}
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
              </div>
              {copied && (
                <p className="text-xs text-green-600 mt-1">¡Link copiado!</p>
              )}
            </div>

            {/* Referral Code */}
            <div className="mb-4 p-3 bg-[#1e3a5f]/5 rounded-xl text-center">
              <p className="text-xs text-gray-500 mb-1">Código de referido</p>
              <p className="text-2xl font-bold text-[#1e3a5f] tracking-wider">{referralCode}</p>
            </div>

            {/* Share Options */}
            <div className="grid grid-cols-5 gap-2 mb-4">
              {shareOptions.map((option) => (
                <button
                  key={option.name}
                  onClick={() => handleShare(option)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl text-white transition-colors ${option.color}`}
                >
                  <option.icon size={24} />
                  <span className="text-xs">{option.name}</span>
                </button>
              ))}
            </div>

            {/* Native Share Button */}
            {navigator.share && (
              <button
                onClick={shareNative}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#1e3a5f] text-white rounded-xl font-medium hover:bg-[#152a45] transition-colors"
              >
                <Share2 size={20} />
                Más opciones de compartir
              </button>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Cuando alguien se registre usando tu código, recibirás puntos automáticamente
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
