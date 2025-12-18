import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { eventsAPI } from '../../services/api';
import {
  Calendar,
  Plus,
  Edit3,
  Trash2,
  Users,
  MapPin,
  Clock,
  Image,
  X,
  Save,
  Eye,
  Copy,
  MoreHorizontal,
  CheckCircle,
  Star,
  Loader2,
  RefreshCw,
} from 'lucide-react';

const categories = ['Networking', 'Taller', 'Conferencia', 'Gala', 'Webinar', 'Mastermind'];

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showAttendeesModal, setShowAttendeesModal] = useState(false);
  const [attendees, setAttendees] = useState([]);
  const [loadingAttendees, setLoadingAttendees] = useState(false);
  const [selectedEventForAttendees, setSelectedEventForAttendees] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    endTime: '',
    location: '',
    category: 'Networking',
    capacity: 50,
    featured: false,
    points: 50,
  });

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await eventsAPI.getAll();
      if (data?.events) {
        setEvents(data.events.map(e => ({
          id: e.id,
          title: e.title,
          description: e.description || '',
          date: e.date,
          time: e.time || '',
          endTime: e.end_time || '',
          location: e.location || e.address || '',
          category: e.category || 'Networking',
          capacity: e.max_attendees || 50,
          registered: e.registered || e.current_attendees || 0,
          featured: e.featured || false,
          status: e.status || 'upcoming',
          points: e.points || 50,
          image: e.image,
        })));
      }
    } catch (err) {
      console.error('Error loading events:', err);
      setError('Error al cargar los eventos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    
    try {
      const eventData = {
        title: formData.title,
        description: formData.description,
        date: formData.date,
        time: formData.time,
        end_time: formData.endTime,
        location: formData.location,
        category: formData.category,
        max_attendees: formData.capacity,
        featured: formData.featured,
        points: formData.points,
        status: 'upcoming',
      };

      if (editingEvent) {
        await eventsAPI.update(editingEvent.id, eventData);
      } else {
        await eventsAPI.create(eventData);
      }
      
      await fetchEvents();
      setShowModal(false);
      setEditingEvent(null);
      resetForm();
    } catch (err) {
      console.error('Error saving event:', err);
      setError('Error al guardar el evento');
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      date: '',
      time: '',
      endTime: '',
      location: '',
      category: 'Networking',
      capacity: 50,
      featured: false,
      points: 50,
    });
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date,
      time: event.time,
      endTime: event.endTime,
      location: event.location,
      category: event.category,
      capacity: event.capacity,
      featured: event.featured,
      points: event.points,
    });
    setShowModal(true);
  };

  const handleDelete = async (eventId) => {
    if (confirm('¿Estás seguro de eliminar este evento?')) {
      try {
        await eventsAPI.delete(eventId);
        await fetchEvents();
      } catch (err) {
        console.error('Error deleting event:', err);
        setError('Error al eliminar el evento');
      }
    }
  };

  const openNewEventModal = () => {
    setEditingEvent(null);
    resetForm();
    setShowModal(true);
  };

  const handleViewAttendees = async (event) => {
    setSelectedEventForAttendees(event);
    setShowAttendeesModal(true);
    setLoadingAttendees(true);
    
    try {
      const data = await eventsAPI.getById(event.id);
      if (data?.attendees) {
        setAttendees(data.attendees);
      } else {
        setAttendees([]);
      }
    } catch (err) {
      console.error('Error loading attendees:', err);
      setAttendees([]);
    } finally {
      setLoadingAttendees(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Gestión de Eventos</h1>
          <p className="text-gray-500">Crea y administra eventos para la comunidad</p>
        </div>
      </div>

      <div>
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-between">
              <p className="text-red-400">{error}</p>
              <button
                onClick={fetchEvents}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
              >
                <RefreshCw size={16} />
                Reintentar
              </button>
            </div>
          )}

          {/* Header Actions */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="glass-card px-4 py-2 flex items-center gap-2">
                <Calendar size={18} className="text-gold-500" />
                <span className="text-white font-medium">{loading ? '...' : events.length} eventos</span>
              </div>
              <button
                onClick={fetchEvents}
                disabled={loading}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-50"
              >
                <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
              </button>
            </div>
            <motion.button
              onClick={openNewEventModal}
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus size={18} />
              Nuevo Evento
            </motion.button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 size={32} className="animate-spin text-gold-500" />
            </div>
          )}

          {/* Empty State */}
          {!loading && events.length === 0 && (
            <div className="text-center py-12">
              <Calendar size={48} className="mx-auto text-gray-600 mb-4" />
              <p className="text-gray-400 mb-4">No hay eventos creados</p>
              <button onClick={openNewEventModal} className="btn-primary">
                <Plus size={18} />
                Crear primer evento
              </button>
            </div>
          )}

          {/* Events Grid */}
          {!loading && events.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-6">
            {events.map((event) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card overflow-hidden group"
              >
                {/* Event Header */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-xl font-bold text-dark-950 leading-none">
                          {new Date(event.date).getDate()}
                        </span>
                        <span className="text-xs text-dark-950/70 uppercase">
                          {new Date(event.date).toLocaleDateString('es-ES', { month: 'short' })}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {event.featured && (
                            <Star size={14} className="text-gold-500 fill-gold-500" />
                          )}
                          <span className="px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-300 text-xs">
                            {event.category}
                          </span>
                        </div>
                        <h3 className="font-heading font-bold text-lg text-white">{event.title}</h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(event)}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Edit3 size={16} className="text-gray-400" />
                      </button>
                      <button
                        onClick={() => handleDelete(event.id)}
                        className="p-2 rounded-lg hover:bg-red-500/20 transition-colors"
                      >
                        <Trash2 size={16} className="text-red-400" />
                      </button>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>

                  <div className="flex flex-wrap gap-3 text-sm text-gray-400 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock size={14} className="text-gold-500" />
                      {event.time} - {event.endTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} className="text-gold-500" />
                      {event.location.split(',')[0]}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-400">Registrados</span>
                      <span className="text-white font-medium">{event.registered}/{event.capacity}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-gold-500 to-gold-600 rounded-full transition-all"
                        style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                      <Star size={14} className="text-gold-500" />
                      <span className="text-gold-500 font-medium">{event.points} puntos</span>
                    </div>
                    <button 
                      onClick={() => handleViewAttendees(event)}
                      className="text-sm text-gold-500 hover:text-gold-400 transition-colors flex items-center gap-1"
                    >
                      <Eye size={14} />
                      Ver asistentes
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          )}
      </div>

      {/* Event Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white rounded-t-2xl z-10">
                <h2 className="font-bold text-xl text-[#1e3a5f]">
                  {editingEvent ? 'Editar Evento' : 'Nuevo Evento'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Título del evento
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    placeholder="Ej: Reunión Mensual de Networking"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent resize-none"
                    placeholder="Describe el evento..."
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Categoría
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hora inicio
                    </label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hora fin
                    </label>
                    <input
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ubicación
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    placeholder="Dirección del evento"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Capacidad
                    </label>
                    <input
                      type="number"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                      min={1}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Puntos por asistir
                    </label>
                    <input
                      type="number"
                      value={formData.points}
                      onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) })}
                      min={0}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-5 h-5 rounded border-gray-300 text-[#d4af37] focus:ring-[#d4af37]"
                  />
                  <span className="text-gray-700">Marcar como evento destacado</span>
                </label>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#d4af37] text-white font-medium hover:bg-[#c9a432] transition-colors disabled:opacity-50"
                  >
                    {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                    {saving ? 'Guardando...' : editingEvent ? 'Guardar Cambios' : 'Crear Evento'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Attendees Modal */}
      <AnimatePresence>
        {showAttendeesModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowAttendeesModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl w-full max-w-lg max-h-[80vh] overflow-hidden shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-xl text-[#1e3a5f]">Asistentes</h2>
                  <p className="text-sm text-gray-500">{selectedEventForAttendees?.title}</p>
                </div>
                <button
                  onClick={() => setShowAttendeesModal(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {loadingAttendees ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 size={32} className="text-[#1e3a5f] animate-spin" />
                  </div>
                ) : attendees.length === 0 ? (
                  <div className="text-center py-8">
                    <Users size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500">No hay asistentes registrados</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {attendees.map((attendee, index) => (
                      <div key={attendee.id || index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                          {attendee.initials || attendee.name?.charAt(0) || '?'}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{attendee.name}</p>
                          <p className="text-sm text-gray-500">{attendee.email}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          attendee.status === 'attended' ? 'bg-green-100 text-green-700' :
                          attendee.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {attendee.status === 'attended' ? 'Asistió' :
                           attendee.status === 'confirmed' ? 'Confirmado' : 'Registrado'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setShowAttendeesModal(false)}
                  className="px-6 py-2 rounded-lg bg-[#1e3a5f] text-white font-medium hover:bg-[#152a45] transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
