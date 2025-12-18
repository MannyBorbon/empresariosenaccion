import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  X,
  Send,
  Search,
  ArrowLeft,
  Loader2,
  Check,
  CheckCheck,
  MoreVertical,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      loadConversations();
    }
  }, [isOpen]);

  useEffect(() => {
    loadUnreadCount();
    const interval = setInterval(loadUnreadCount, 30000); // Check every 30s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadUnreadCount = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/messages/unread.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setUnreadCount(data.count || 0);
      }
    } catch (error) {
      console.error('Error loading unread count:', error);
    }
  };

  const loadConversations = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const [inbox, sent] = await Promise.all([
        fetch(`${API_BASE}/messages.php?type=inbox`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }).then(r => r.json()),
        fetch(`${API_BASE}/messages.php?type=sent`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }).then(r => r.json())
      ]);

      // Process into conversations
      const allMessages = [
        ...(Array.isArray(inbox) ? inbox : []).map(m => ({ 
          ...m, 
          direction: 'inbox', 
          other_id: m.sender_id, 
          other_name: m.sender_name, 
          other_avatar: m.sender_avatar 
        })),
        ...(Array.isArray(sent) ? sent : []).map(m => ({ 
          ...m, 
          direction: 'sent', 
          other_id: m.receiver_id, 
          other_name: m.receiver_name, 
          other_avatar: m.receiver_avatar 
        }))
      ];

      const grouped = allMessages.reduce((acc, msg) => {
        if (!acc[msg.other_id]) {
          acc[msg.other_id] = {
            id: msg.other_id,
            name: msg.other_name,
            avatar: msg.other_avatar,
            messages: [],
            lastMessage: null,
            unreadCount: 0
          };
        }
        acc[msg.other_id].messages.push(msg);
        
        const msgDate = new Date(msg.created_at);
        if (!acc[msg.other_id].lastMessage || new Date(acc[msg.other_id].lastMessage.created_at) < msgDate) {
          acc[msg.other_id].lastMessage = msg;
        }

        if (msg.direction === 'inbox' && !msg.is_read) {
          acc[msg.other_id].unreadCount++;
        }

        return acc;
      }, {});

      Object.values(grouped).forEach(conv => {
        conv.messages.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
      });

      const sortedConversations = Object.values(grouped).sort((a, b) => {
        return new Date(b.lastMessage?.created_at || 0) - new Date(a.lastMessage?.created_at || 0);
      });

      setConversations(sortedConversations);
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const selectConversation = (conv) => {
    setSelectedConversation(conv);
    setMessages(conv.messages);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    setIsSending(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/messages.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          receiver_id: selectedConversation.id,
          subject: 'Chat',
          content: newMessage
        })
      });
      const data = await response.json();
      
      if (data.success) {
        const newMsg = {
          id: data.id || Date.now(),
          content: newMessage,
          created_at: new Date().toISOString(),
          direction: 'sent',
          other_id: selectedConversation.id
        };
        setMessages(prev => [...prev, newMsg]);
        setNewMessage('');
        
        // Update conversation
        setConversations(prev => prev.map(conv => {
          if (conv.id === selectedConversation.id) {
            return { ...conv, messages: [...conv.messages, newMsg], lastMessage: newMsg };
          }
          return conv;
        }));
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsSending(false);
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return '';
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

  const filteredConversations = conversations.filter(conv =>
    conv.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#1e3a5f] text-white rounded-full shadow-lg hover:bg-[#152a45] transition-all hover:scale-105 flex items-center justify-center"
      >
        <MessageSquare size={24} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Chat Modal/Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop - Desktop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-40 hidden lg:block"
              onClick={() => {
                setIsOpen(false);
                setSelectedConversation(null);
              }}
            />

            {/* Chat Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed z-50 bg-white shadow-2xl overflow-hidden
                         lg:bottom-6 lg:right-6 lg:w-96 lg:h-[32rem] lg:rounded-2xl
                         inset-0 lg:inset-auto"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-[#1e3a5f] text-white p-4 flex items-center justify-between">
                {selectedConversation ? (
                  <>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSelectedConversation(null)}
                        className="p-1 hover:bg-white/10 rounded-full lg:hidden"
                      >
                        <ArrowLeft size={20} />
                      </button>
                      <button
                        onClick={() => setSelectedConversation(null)}
                        className="hidden lg:block p-1 hover:bg-white/10 rounded-full"
                      >
                        <ArrowLeft size={20} />
                      </button>
                      {selectedConversation.avatar ? (
                        <img 
                          src={selectedConversation.avatar} 
                          alt={selectedConversation.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">
                          {selectedConversation.name?.charAt(0)}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold">{selectedConversation.name}</p>
                        <p className="text-xs text-white/70">En linea</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <MessageSquare size={24} />
                      <span className="font-semibold text-lg">Mensajes</span>
                    </div>
                  </>
                )}
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setSelectedConversation(null);
                  }}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Content */}
              <div className="h-[calc(100%-4rem)] lg:h-[calc(32rem-4rem)] flex flex-col">
                {selectedConversation ? (
                  /* Chat View */
                  <>
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                      {messages.map((msg, idx) => {
                        const isMe = msg.direction === 'sent';
                        return (
                          <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                              isMe 
                                ? 'bg-[#1e3a5f] text-white rounded-br-sm' 
                                : 'bg-white text-gray-900 rounded-bl-sm shadow-sm'
                            }`}>
                              <p className="text-sm">{msg.content}</p>
                              <div className={`flex items-center justify-end gap-1 mt-1 ${
                                isMe ? 'text-white/60' : 'text-gray-400'
                              }`}>
                                <span className="text-[10px]">{formatTime(msg.created_at)}</span>
                                {isMe && <CheckCheck size={12} />}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-200">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Escribe un mensaje..."
                          className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                        />
                        <button
                          type="submit"
                          disabled={!newMessage.trim() || isSending}
                          className="p-2 bg-[#1e3a5f] text-white rounded-full disabled:opacity-50 hover:bg-[#152a45] transition-colors"
                        >
                          {isSending ? (
                            <Loader2 size={20} className="animate-spin" />
                          ) : (
                            <Send size={20} />
                          )}
                        </button>
                      </div>
                    </form>
                  </>
                ) : (
                  /* Conversations List */
                  <>
                    {/* Search */}
                    <div className="p-3 border-b border-gray-200">
                      <div className="relative">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Buscar conversaciones..."
                          className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                        />
                      </div>
                    </div>

                    {/* List */}
                    <div className="flex-1 overflow-y-auto">
                      {isLoading ? (
                        <div className="flex items-center justify-center h-32">
                          <Loader2 size={24} className="text-[#1e3a5f] animate-spin" />
                        </div>
                      ) : filteredConversations.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-32 text-gray-500">
                          <MessageSquare size={32} className="mb-2 text-gray-300" />
                          <p className="text-sm">No hay conversaciones</p>
                        </div>
                      ) : (
                        filteredConversations.map((conv) => (
                          <button
                            key={conv.id}
                            onClick={() => selectConversation(conv)}
                            className="w-full p-3 flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100"
                          >
                            <div className="relative flex-shrink-0">
                              {conv.avatar ? (
                                <img 
                                  src={conv.avatar} 
                                  alt={conv.name}
                                  className="w-12 h-12 rounded-full object-cover"
                                />
                              ) : (
                                <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                                  {conv.name?.charAt(0)}
                                </div>
                              )}
                              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                            </div>
                            <div className="flex-1 min-w-0 text-left">
                              <div className="flex items-center justify-between">
                                <p className={`font-semibold truncate ${conv.unreadCount > 0 ? 'text-[#1e3a5f]' : 'text-gray-900'}`}>
                                  {conv.name}
                                </p>
                                <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                                  {formatTime(conv.lastMessage?.created_at)}
                                </span>
                              </div>
                              <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'text-[#1e3a5f] font-medium' : 'text-gray-500'}`}>
                                {conv.lastMessage?.direction === 'sent' && 'Tu: '}
                                {conv.lastMessage?.content}
                              </p>
                            </div>
                            {conv.unreadCount > 0 && (
                              <span className="w-5 h-5 bg-[#d4af37] text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                                {conv.unreadCount}
                              </span>
                            )}
                          </button>
                        ))
                      )}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
