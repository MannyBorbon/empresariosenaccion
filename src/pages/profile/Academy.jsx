import { useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import {
  Play,
  BookOpen,
  Award,
  Clock,
  CheckCircle,
  Lock,
  ChevronRight,
  Star,
  Download,
  FileText,
  Video,
  Users,
  Target,
  TrendingUp,
  MessageSquare,
  Zap,
} from 'lucide-react';

// Cursos disponibles
const courses = [
  {
    id: 1,
    title: 'Fundamentos del Networking',
    description: 'Aprende los principios básicos para construir relaciones de negocio efectivas.',
    instructor: 'Carlos Mendoza',
    duration: '2h 30min',
    lessons: 8,
    completedLessons: 8,
    progress: 100,
    level: 'Básico',
    thumbnail: '🤝',
    locked: false,
    certificate: true,
  },
  {
    id: 2,
    title: 'El Arte de Invitar',
    description: 'Técnicas probadas para invitar prospectos sin parecer vendedor.',
    instructor: 'María García',
    duration: '1h 45min',
    lessons: 6,
    completedLessons: 4,
    progress: 67,
    level: 'Intermedio',
    thumbnail: '💬',
    locked: false,
    certificate: false,
  },
  {
    id: 3,
    title: 'Cierre de Ventas Efectivo',
    description: 'Domina las técnicas de cierre que usan los mejores vendedores.',
    instructor: 'Roberto Sánchez',
    duration: '3h 15min',
    lessons: 12,
    completedLessons: 0,
    progress: 0,
    level: 'Avanzado',
    thumbnail: '🎯',
    locked: false,
    certificate: false,
  },
  {
    id: 4,
    title: 'Liderazgo y Duplicación',
    description: 'Cómo construir un equipo que se duplique sin tu presencia.',
    instructor: 'Ana López',
    duration: '4h 00min',
    lessons: 15,
    completedLessons: 0,
    progress: 0,
    level: 'Avanzado',
    thumbnail: '👥',
    locked: true,
    certificate: false,
    unlockRequirement: 'Completa "Cierre de Ventas Efectivo"',
  },
  {
    id: 5,
    title: 'Marketing en Redes Sociales',
    description: 'Estrategias para atraer prospectos usando Instagram, Facebook y TikTok.',
    instructor: 'Laura Hernández',
    duration: '2h 00min',
    lessons: 10,
    completedLessons: 0,
    progress: 0,
    level: 'Intermedio',
    thumbnail: '📱',
    locked: false,
    certificate: false,
  },
];

// Lecciones del curso seleccionado
const courseLessons = [
  { id: 1, title: 'Introducción al Networking', duration: '15:00', completed: true, type: 'video' },
  { id: 2, title: 'Los 5 Pilares del Networking Efectivo', duration: '22:00', completed: true, type: 'video' },
  { id: 3, title: 'Cómo Presentarte en 30 Segundos', duration: '18:00', completed: true, type: 'video' },
  { id: 4, title: 'Guía: Tu Elevator Pitch', duration: '10 min lectura', completed: true, type: 'document' },
  { id: 5, title: 'El Seguimiento: La Clave del Éxito', duration: '25:00', completed: false, type: 'video', current: true },
  { id: 6, title: 'Construyendo Relaciones a Largo Plazo', duration: '20:00', completed: false, type: 'video' },
  { id: 7, title: 'Ejercicio Práctico', duration: '15 min', completed: false, type: 'exercise' },
  { id: 8, title: 'Examen Final', duration: '20 min', completed: false, type: 'quiz' },
];

// Recursos descargables
const resources = [
  { id: 1, name: 'Guión para Llamadas en Frío', type: 'PDF', size: '245 KB', downloads: 1250 },
  { id: 2, name: 'Plantilla de Seguimiento', type: 'Excel', size: '128 KB', downloads: 890 },
  { id: 3, name: 'Scripts para WhatsApp', type: 'PDF', size: '312 KB', downloads: 2100 },
  { id: 4, name: 'Presentación del Negocio', type: 'PowerPoint', size: '4.5 MB', downloads: 1560 },
  { id: 5, name: 'Objeciones y Respuestas', type: 'PDF', size: '198 KB', downloads: 1890 },
];

export default function Academy() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('courses');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const stats = {
    coursesCompleted: 1,
    totalCourses: courses.length,
    hoursLearned: 4.5,
    certificates: 1,
  };

  return (
    <div className="min-h-screen bg-dark-950">
      <Sidebar isAdmin={false} />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="Academia" 
          subtitle="Capacítate para crecer tu negocio"
        />

        <main className="p-6">
          {/* Stats */}
          <div className="grid sm:grid-cols-4 gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                  <CheckCircle size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{stats.coursesCompleted}/{stats.totalCourses}</p>
                  <p className="text-sm text-gray-400">Cursos completados</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Clock size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{stats.hoursLearned}h</p>
                  <p className="text-sm text-gray-400">Horas de aprendizaje</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
                  <Award size={24} className="text-dark-950" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">{stats.certificates}</p>
                  <p className="text-sm text-gray-400">Certificados</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <TrendingUp size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">67%</p>
                  <p className="text-sm text-gray-400">Progreso general</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 mb-6">
            {[
              { id: 'courses', label: 'Cursos', icon: BookOpen },
              { id: 'resources', label: 'Recursos', icon: Download },
              { id: 'certificates', label: 'Certificados', icon: Award },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gold-500 text-dark-950'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Courses Tab */}
          {activeTab === 'courses' && !selectedCourse && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`glass-card overflow-hidden group cursor-pointer ${course.locked ? 'opacity-60' : ''}`}
                  onClick={() => !course.locked && setSelectedCourse(course)}
                >
                  {/* Thumbnail */}
                  <div className="h-32 bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center text-5xl relative">
                    {course.thumbnail}
                    {course.locked && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Lock size={32} className="text-white" />
                      </div>
                    )}
                    {course.progress === 100 && (
                      <div className="absolute top-3 right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle size={18} className="text-white" />
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        course.level === 'Básico' ? 'bg-green-500/20 text-green-400' :
                        course.level === 'Intermedio' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {course.level}
                      </span>
                      {course.certificate && (
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-gold-500/20 text-gold-400">
                          Certificado
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-gold-400 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">{course.description}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {course.duration}
                      </span>
                      <span>{course.lessons} lecciones</span>
                    </div>

                    {course.progress > 0 && (
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-gray-500">Progreso</span>
                          <span className="text-gold-400">{course.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-gold-500 to-gold-400 rounded-full"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {course.locked && (
                      <p className="text-xs text-yellow-400 mt-3 flex items-center gap-1">
                        <Lock size={12} />
                        {course.unlockRequirement}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Course Detail View */}
          {activeTab === 'courses' && selectedCourse && (
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  ← Volver a cursos
                </button>

                {/* Video Player Placeholder */}
                <div className="glass-card overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
                    <motion.button
                      className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Play size={32} className="text-white ml-1" />
                    </motion.button>
                  </div>
                  <div className="p-6">
                    <h2 className="font-heading font-bold text-2xl text-white mb-2">{selectedCourse.title}</h2>
                    <p className="text-gray-400 mb-4">{selectedCourse.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>Por {selectedCourse.instructor}</span>
                      <span>•</span>
                      <span>{selectedCourse.duration}</span>
                      <span>•</span>
                      <span>{selectedCourse.lessons} lecciones</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lessons Sidebar */}
              <div className="glass-card h-fit">
                <div className="p-4 border-b border-white/5">
                  <h3 className="font-heading font-bold text-lg text-white">Contenido del curso</h3>
                  <p className="text-sm text-gray-400">{selectedCourse.completedLessons}/{selectedCourse.lessons} completadas</p>
                </div>
                <div className="p-2">
                  {courseLessons.map((lesson, index) => (
                    <button
                      key={lesson.id}
                      className={`w-full p-3 rounded-xl flex items-center gap-3 transition-all ${
                        lesson.current ? 'bg-gold-500/20' : 'hover:bg-white/5'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        lesson.completed ? 'bg-green-500' :
                        lesson.current ? 'bg-gold-500' : 'bg-white/10'
                      }`}>
                        {lesson.completed ? (
                          <CheckCircle size={16} className="text-white" />
                        ) : lesson.type === 'video' ? (
                          <Play size={14} className={lesson.current ? 'text-dark-950' : 'text-gray-400'} />
                        ) : lesson.type === 'document' ? (
                          <FileText size={14} className="text-gray-400" />
                        ) : (
                          <span className="text-xs font-bold text-gray-400">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1 text-left">
                        <p className={`text-sm font-medium ${lesson.current ? 'text-gold-400' : 'text-white'}`}>
                          {lesson.title}
                        </p>
                        <p className="text-xs text-gray-500">{lesson.duration}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Resources Tab */}
          {activeTab === 'resources' && (
            <div className="glass-card">
              <div className="p-4 border-b border-white/5">
                <h3 className="font-heading font-bold text-lg text-white">Recursos Descargables</h3>
                <p className="text-sm text-gray-400">Material de apoyo para tu negocio</p>
              </div>
              <div className="divide-y divide-white/5">
                {resources.map((resource) => (
                  <div key={resource.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center">
                        <FileText size={24} className="text-gold-500" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{resource.name}</h4>
                        <p className="text-sm text-gray-500">{resource.type} • {resource.size} • {resource.downloads} descargas</p>
                      </div>
                    </div>
                    <motion.button
                      className="px-4 py-2 rounded-xl bg-gold-500 text-dark-950 font-medium flex items-center gap-2 hover:bg-gold-400 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Download size={16} />
                      Descargar
                    </motion.button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificates Tab */}
          {activeTab === 'certificates' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 text-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-4">
                  <Award size={40} className="text-dark-950" />
                </div>
                <h3 className="font-heading font-bold text-lg text-white mb-2">Fundamentos del Networking</h3>
                <p className="text-sm text-gray-400 mb-4">Completado el 15 Nov 2024</p>
                <motion.button
                  className="w-full py-3 rounded-xl bg-gold-500 text-dark-950 font-medium flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download size={18} />
                  Descargar Certificado
                </motion.button>
              </motion.div>

              {/* Locked certificates */}
              {courses.filter(c => !c.certificate && c.id !== 1).map((course) => (
                <div key={course.id} className="glass-card p-6 text-center opacity-50">
                  <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <Lock size={32} className="text-gray-500" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-500">Completa el curso para obtener tu certificado</p>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
