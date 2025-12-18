import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Search,
  Send,
  Paperclip,
  MoreVertical,
  Phone,
  Video,
  Trash2,
  Star,
  Archive,
  Loader2,
  User,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function Messages() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/messages.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success && data.conversations) {
        setConversations(data.conversations);
      } else {
        // Sample data
        setConversations([
          { id: 1, name: 'Carlos García', avatar: null, lastMessage: 'Gracias por la información', time: '10:30 AM', unread: 2 },
          { id: 2, name: 'María López', avatar: null, lastMessage: '¿Cuándo es la próxima reunión?', time: 'Ayer', unread: 0 },
          { id: 3, name: 'Juan Pérez', avatar: null, lastMessage: 'Perfecto, nos vemos ahí', time: 'Lun', unread: 0 },
        ]);
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
      setConversations([
        { id: 1, name: 'Carlos García', avatar: null, lastMessage: 'Gracias por la información', time: '10:30 AM', unread: 2 },
        { id: 2, name: 'María López', avatar: null, lastMessage: '¿Cuándo es la próxima reunión?', time: 'Ayer', unread: 0 },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMessages = async (conversationId) => {
    setSelectedConversation(conversations.find(c => c.id === conversationId));
    // Sample messages
    setMessages([
      { id: 1, sender: 'other', text: 'Hola, ¿cómo estás?', time: '10:00 AM' },
      { id: 2, sender: 'me', text: 'Muy bien, gracias. ¿En qué puedo ayudarte?', time: '10:05 AM' },
      { id: 3, sender: 'other', text: 'Quería preguntarte sobre el próximo evento', time: '10:10 AM' },
      { id: 4, sender: 'me', text: 'Claro, el evento será el próximo viernes a las 6 PM', time: '10:15 AM' },
      { id: 5, sender: 'other', text: 'Gracias por la información', time: '10:30 AM' },
    ]);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    const message = {
      id: Date.now(),
      sender: 'me',
      text: newMessage,
      time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const filteredConversations = conversations.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="h-[calc(100vh-120px)]">
      <div className="flex h-full bg-white rounded-xl border border-gray-200 overflow-hidden">
        {/* Conversations List */}
        <div className="w-80 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-[#1e3a5f] mb-3">Mensajes</h2>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar conversación..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 size={24} className="text-[#1e3a5f] animate-spin" />
              </div>
            ) : filteredConversations.length === 0 ? (
              <div className="text-center py-12 px-4">
                <MessageSquare size={32} className="mx-auto text-gray-300 mb-2" />
                <p className="text-sm text-gray-500">No hay conversaciones</p>
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => loadMessages(conversation.id)}
                  className={`w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left ${
                    selectedConversation?.id === conversation.id ? 'bg-gray-100' : ''
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">{getInitials(conversation.name)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-900 truncate">{conversation.name}</p>
                      <span className="text-xs text-gray-400">{conversation.time}</span>
                    </div>
                    <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                  </div>
                  {conversation.unread > 0 && (
                    <span className="w-5 h-5 rounded-full bg-[#d4af37] text-white text-xs flex items-center justify-center">
                      {conversation.unread}
                    </span>
                  )}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1e3a5f] flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{getInitials(selectedConversation.name)}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{selectedConversation.name}</p>
                    <p className="text-xs text-green-500">En línea</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Phone size={18} className="text-gray-500" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Video size={18} className="text-gray-500" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <MoreVertical size={18} className="text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                      message.sender === 'me' 
                        ? 'bg-[#1e3a5f] text-white rounded-br-md' 
                        : 'bg-gray-100 text-gray-900 rounded-bl-md'
                    }`}>
                      <p>{message.text}</p>
                      <p className={`text-xs mt-1 ${message.sender === 'me' ? 'text-white/70' : 'text-gray-400'}`}>
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <form onSubmit={sendMessage} className="p-4 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <button type="button" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Paperclip size={20} className="text-gray-500" />
                  </button>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Escribe un mensaje..."
                    className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                  <button 
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="p-2 rounded-full bg-[#1e3a5f] text-white hover:bg-[#152a45] transition-colors disabled:opacity-50"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare size={64} className="mx-auto text-gray-200 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Selecciona una conversación</h3>
                <p className="text-gray-500">Elige una conversación para ver los mensajes</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
