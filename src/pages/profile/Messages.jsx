import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import { messagesAPI } from '../../services/api';
import {
  Search,
  Send,
  MoreVertical,
  Phone,
  Video,
  Image,
  Paperclip,
  Smile,
  Check,
  CheckCheck,
  Clock,
  ArrowLeft,
  Loader2,
  MessageSquare
} from 'lucide-react';

export default function Messages() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadMessages();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation, conversations]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadMessages = async () => {
    try {
      setIsLoading(true);
      const [inbox, sent] = await Promise.all([
        messagesAPI.getInbox(),
        messagesAPI.getSent()
      ]);

      // Process messages into conversations
      const allMessages = [
        ...inbox.map(m => ({ ...m, type: 'inbox', other_id: m.sender_id, other_name: m.sender_name, other_avatar: m.sender_avatar })),
        ...sent.map(m => ({ ...m, type: 'sent', other_id: m.receiver_id, other_name: m.receiver_name, other_avatar: m.receiver_avatar }))
      ];

      // Group by other_id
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
        
        // Update last message if this one is newer
        const msgDate = new Date(msg.created_at);
        if (!acc[msg.other_id].lastMessage || new Date(acc[msg.other_id].lastMessage.created_at) < msgDate) {
          acc[msg.other_id].lastMessage = msg;
        }

        // Count unread (only for inbox)
        if (msg.type === 'inbox' && !msg.is_read) {
          acc[msg.other_id].unreadCount++;
        }

        return acc;
      }, {});

      // Sort messages within conversations
      Object.values(grouped).forEach(conv => {
        conv.messages.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
      });

      // Convert to array and sort by last message date
      const sortedConversations = Object.values(grouped).sort((a, b) => {
        return new Date(b.lastMessage?.created_at || 0) - new Date(a.lastMessage?.created_at || 0);
      });

      setConversations(sortedConversations);
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    setIsSending(true);
    try {
      const messageData = {
        receiver_id: selectedConversation.id,
        subject: 'Chat Message', // Default subject for chat
        content: newMessage
      };

      await messagesAPI.sendMessage(messageData);

      // Optimistic update
      const newMsg = {
        id: Date.now(), // Temp ID
        sender_id: user.id,
        receiver_id: selectedConversation.id,
        content: newMessage,
        created_at: new Date().toISOString(),
        type: 'sent',
        other_id: selectedConversation.id
      };

      setConversations(prev => prev.map(conv => {
        if (conv.id === selectedConversation.id) {
          return {
            ...conv,
            messages: [...conv.messages, newMsg],
            lastMessage: newMsg
          };
        }
        return conv;
      }));

      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error al enviar el mensaje');
    } finally {
      setIsSending(false);
    }
  };

  const handleSelectConversation = (conv) => {
    setSelectedConversation(conv);
    setShowMobileChat(true);
    // TODO: Mark as read in API
  };

  const formatTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-gray-50 h-screen overflow-hidden flex flex-col">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      
      <div className="lg:ml-[280px] flex-1 flex flex-col h-full">
        <DashboardHeader 
          title="Mensajes" 
          subtitle="Tus conversaciones profesionales"
        />

        <main className="flex-1 p-4 lg:p-6 overflow-hidden">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 h-full flex overflow-hidden">
            {/* Conversations List */}
            <div className={`w-full lg:w-80 border-r border-gray-100 flex flex-col ${
              showMobileChat ? 'hidden lg:flex' : 'flex'
            }`}>
              {/* Search */}
              <div className="p-4 border-b border-gray-100">
                <div className="relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar mensajes..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border-transparent focus:bg-white focus:border-[#1e3a5f] rounded-xl text-sm transition-all outline-none border"
                  />
                </div>
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto">
                {isLoading ? (
                  <div className="flex justify-center p-8">
                    <Loader2 size={24} className="animate-spin text-[#d4af37]" />
                  </div>
                ) : conversations.length === 0 ? (
                  <div className="p-8 text-center text-gray-500 text-sm">
                    No tienes conversaciones activas.
                  </div>
                ) : (
                  <div className="divide-y divide-gray-50">
                    {conversations.map((conv) => (
                      <button
                        key={conv.id}
                        onClick={() => handleSelectConversation(conv)}
                        className={`w-full p-4 flex gap-3 hover:bg-gray-50 transition-colors text-left ${
                          selectedConversation?.id === conv.id ? 'bg-[#1e3a5f]/5' : ''
                        }`}
                      >
                        <div className="relative flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                            {conv.avatar ? (
                              <img src={conv.avatar} alt={conv.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                                {conv.name.charAt(0)}
                              </div>
                            )}
                          </div>
                          {/* Online indicator (mock) */}
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-baseline mb-1">
                            <h3 className={`text-sm font-semibold truncate ${
                              conv.unreadCount > 0 ? 'text-[#1e3a5f]' : 'text-gray-700'
                            }`}>
                              {conv.name}
                            </h3>
                            <span className="text-xs text-gray-400 flex-shrink-0">
                              {formatTime(conv.lastMessage?.created_at)}
                            </span>
                          </div>
                          <p className={`text-xs truncate ${
                            conv.unreadCount > 0 ? 'text-[#1e3a5f] font-medium' : 'text-gray-500'
                          }`}>
                            {conv.lastMessage?.type === 'sent' && 'Tú: '}
                            {conv.lastMessage?.content}
                          </p>
                        </div>
                        {conv.unreadCount > 0 && (
                          <div className="flex flex-col justify-center pl-2">
                            <span className="w-5 h-5 bg-[#d4af37] text-dark-950 text-xs font-bold rounded-full flex items-center justify-center">
                              {conv.unreadCount}
                            </span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Chat Area */}
            <div className={`flex-1 flex flex-col bg-gray-50/50 ${
              !showMobileChat ? 'hidden lg:flex' : 'flex'
            }`}>
              {selectedConversation ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 bg-white border-b border-gray-100 flex items-center justify-between shadow-sm z-10">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setShowMobileChat(false)}
                        className="lg:hidden p-2 -ml-2 text-gray-500 hover:text-[#1e3a5f]"
                      >
                        <ArrowLeft size={20} />
                      </button>
                      <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                        {selectedConversation.avatar ? (
                          <img src={selectedConversation.avatar} alt={selectedConversation.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                            {selectedConversation.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#1e3a5f]">{selectedConversation.name}</h3>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span>
                          <span className="text-xs text-gray-500">En línea</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <Phone size={20} />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <Video size={20} />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <MoreVertical size={20} />
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {selectedConversation.messages.map((msg, index) => {
                      const isMe = msg.type === 'sent';
                      return (
                        <div
                          key={index}
                          className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-sm relative group ${
                            isMe 
                              ? 'bg-[#1e3a5f] text-white rounded-br-none' 
                              : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
                          }`}>
                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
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

                  {/* Input Area */}
                  <div className="p-4 bg-white border-t border-gray-100">
                    <form onSubmit={handleSendMessage} className="flex items-end gap-2">
                      <div className="flex gap-1 text-gray-400 pb-2">
                        <button type="button" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                          <Paperclip size={20} />
                        </button>
                        <button type="button" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                          <Image size={20} />
                        </button>
                      </div>
                      <div className="flex-1 bg-gray-50 rounded-2xl border border-transparent focus-within:border-[#1e3a5f]/20 focus-within:bg-white transition-all flex items-end">
                        <textarea
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleSendMessage(e);
                            }
                          }}
                          placeholder="Escribe un mensaje..."
                          rows={1}
                          className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-3 max-h-32 resize-none text-sm"
                        />
                        <button type="button" className="p-3 text-gray-400 hover:text-[#d4af37] transition-colors">
                          <Smile size={20} />
                        </button>
                      </div>
                      <button
                        type="submit"
                        disabled={!newMessage.trim() || isSending}
                        className="p-3 bg-[#1e3a5f] text-white rounded-full shadow-lg hover:bg-[#152a45] disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center h-12 w-12"
                      >
                        {isSending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} className="ml-0.5" />}
                      </button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-300">
                    <MessageSquare size={40} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Tus Mensajes</h3>
                  <p className="text-sm text-center max-w-xs">
                    Selecciona una conversación para comenzar a chatear con otros miembros de Empresarios en Acción.
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
