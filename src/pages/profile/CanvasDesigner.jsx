import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import {
  Type,
  Image,
  Square,
  Circle,
  Minus,
  Download,
  Undo,
  Redo,
  Trash2,
  Copy,
  Layers,
  Palette,
  Move,
  ZoomIn,
  ZoomOut,
  Save,
  Share2,
  Grid,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  ChevronDown,
  Plus,
  Sparkles,
} from 'lucide-react';

const templates = [
  { id: 1, name: 'Tarjeta de Presentación', size: '3.5" x 2"', category: 'business' },
  { id: 2, name: 'Flyer Evento', size: '8.5" x 11"', category: 'marketing' },
  { id: 3, name: 'Post Instagram', size: '1080 x 1080', category: 'social' },
  { id: 4, name: 'Story Instagram', size: '1080 x 1920', category: 'social' },
  { id: 5, name: 'Banner Facebook', size: '820 x 312', category: 'social' },
  { id: 6, name: 'Logo', size: '500 x 500', category: 'branding' },
];

const tools = [
  { icon: Move, name: 'Seleccionar', id: 'select' },
  { icon: Type, name: 'Texto', id: 'text' },
  { icon: Square, name: 'Rectángulo', id: 'rectangle' },
  { icon: Circle, name: 'Círculo', id: 'circle' },
  { icon: Minus, name: 'Línea', id: 'line' },
  { icon: Image, name: 'Imagen', id: 'image' },
];

const colors = [
  '#1a237e', '#3f51b5', '#2196f3', '#00bcd4', '#009688',
  '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107',
  '#ff9800', '#ff5722', '#f44336', '#e91e63', '#9c27b0',
  '#673ab7', '#d4a574', '#c9a227', '#b8860b', '#ffffff',
  '#000000', '#333333', '#666666', '#999999', '#cccccc',
];

export default function CanvasDesigner() {
  const [selectedTool, setSelectedTool] = useState('select');
  const [selectedColor, setSelectedColor] = useState('#d4a574');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showTemplates, setShowTemplates] = useState(true);
  const [elements, setElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [zoom, setZoom] = useState(100);
  const canvasRef = useRef(null);

  const addElement = (type) => {
    const newElement = {
      id: Date.now(),
      type,
      x: 100,
      y: 100,
      width: type === 'text' ? 200 : 100,
      height: type === 'text' ? 40 : 100,
      color: selectedColor,
      text: type === 'text' ? 'Texto aquí' : '',
      fontSize: 24,
    };
    setElements([...elements, newElement]);
    setSelectedElement(newElement.id);
  };

  const deleteElement = () => {
    if (selectedElement) {
      setElements(elements.filter(el => el.id !== selectedElement));
      setSelectedElement(null);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950">
      <Sidebar isAdmin={false} />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="Canvas Designer" 
          subtitle="Crea diseños profesionales para tu negocio"
        />

        {showTemplates && !selectedTemplate ? (
          /* Template Selection */
          <main className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                  <Palette size={32} className="text-white" />
                </div>
                <h2 className="font-heading font-bold text-2xl text-white mb-2">
                  Elige una Plantilla
                </h2>
                <p className="text-gray-400">
                  Selecciona el tipo de diseño que deseas crear
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates.map((template) => (
                  <motion.button
                    key={template.id}
                    onClick={() => {
                      setSelectedTemplate(template);
                      setShowTemplates(false);
                    }}
                    className="group p-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-gold-500/30 transition-all duration-300 text-left"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="aspect-video rounded-lg bg-gradient-to-br from-primary-900/50 to-dark-900/50 mb-4 flex items-center justify-center border border-white/10 group-hover:border-gold-500/20 transition-colors">
                      <Sparkles size={32} className="text-gold-500/50 group-hover:text-gold-500 transition-colors" />
                    </div>
                    <h3 className="font-heading font-semibold text-white mb-1">{template.name}</h3>
                    <p className="text-sm text-gray-400">{template.size}</p>
                  </motion.button>
                ))}
              </div>

              <div className="mt-8 text-center">
                <button
                  onClick={() => {
                    setSelectedTemplate({ id: 0, name: 'Personalizado', size: '800 x 600' });
                    setShowTemplates(false);
                  }}
                  className="btn-secondary"
                >
                  <Plus size={18} />
                  Crear Diseño Personalizado
                </button>
              </div>
            </motion.div>
          </main>
        ) : (
          /* Canvas Editor */
          <div className="flex h-[calc(100vh-73px)]">
            {/* Left Toolbar */}
            <div className="w-16 bg-dark-900 border-r border-white/5 flex flex-col items-center py-4 gap-2">
              {tools.map((tool) => (
                <motion.button
                  key={tool.id}
                  onClick={() => {
                    setSelectedTool(tool.id);
                    if (tool.id !== 'select') {
                      addElement(tool.id === 'text' ? 'text' : tool.id);
                    }
                  }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    selectedTool === tool.id
                      ? 'bg-gold-500 text-dark-950'
                      : 'text-gray-400 hover:bg-white/10 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  title={tool.name}
                >
                  <tool.icon size={20} />
                </motion.button>
              ))}
              
              <div className="flex-1" />
              
              <motion.button
                onClick={() => setZoom(Math.max(25, zoom - 25))}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-all"
                whileTap={{ scale: 0.95 }}
              >
                <ZoomOut size={20} />
              </motion.button>
              <span className="text-xs text-gray-400">{zoom}%</span>
              <motion.button
                onClick={() => setZoom(Math.min(200, zoom + 25))}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-all"
                whileTap={{ scale: 0.95 }}
              >
                <ZoomIn size={20} />
              </motion.button>
            </div>

            {/* Canvas Area */}
            <div className="flex-1 bg-dark-950 overflow-auto p-8 flex items-center justify-center">
              <div
                ref={canvasRef}
                className="bg-white rounded-lg shadow-2xl relative"
                style={{
                  width: 800 * (zoom / 100),
                  height: 600 * (zoom / 100),
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'center center',
                }}
              >
                {/* Grid */}
                <div 
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage: 'linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                
                {/* Elements */}
                {elements.map((element) => (
                  <div
                    key={element.id}
                    onClick={() => setSelectedElement(element.id)}
                    className={`absolute cursor-move ${
                      selectedElement === element.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    style={{
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height,
                    }}
                  >
                    {element.type === 'text' && (
                      <div
                        contentEditable
                        suppressContentEditableWarning
                        className="w-full h-full flex items-center outline-none"
                        style={{ color: element.color, fontSize: element.fontSize }}
                      >
                        {element.text}
                      </div>
                    )}
                    {element.type === 'rectangle' && (
                      <div
                        className="w-full h-full rounded"
                        style={{ backgroundColor: element.color }}
                      />
                    )}
                    {element.type === 'circle' && (
                      <div
                        className="w-full h-full rounded-full"
                        style={{ backgroundColor: element.color }}
                      />
                    )}
                    {element.type === 'line' && (
                      <div
                        className="w-full h-1 absolute top-1/2 -translate-y-1/2"
                        style={{ backgroundColor: element.color }}
                      />
                    )}
                    
                    {/* Resize Handles */}
                    {selectedElement === element.id && (
                      <>
                        <div className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 rounded-full cursor-nw-resize" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full cursor-ne-resize" />
                        <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-500 rounded-full cursor-sw-resize" />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 rounded-full cursor-se-resize" />
                      </>
                    )}
                  </div>
                ))}

                {/* Empty State */}
                {elements.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <Palette size={48} className="mx-auto mb-4 opacity-50" />
                      <p>Usa las herramientas para agregar elementos</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel */}
            <div className="w-72 bg-dark-900 border-l border-white/5 overflow-y-auto">
              {/* Template Info */}
              <div className="p-4 border-b border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-heading font-semibold text-white text-sm">
                    {selectedTemplate?.name}
                  </h3>
                  <button
                    onClick={() => {
                      setShowTemplates(true);
                      setSelectedTemplate(null);
                      setElements([]);
                    }}
                    className="text-xs text-gold-500 hover:text-gold-400"
                  >
                    Cambiar
                  </button>
                </div>
                <p className="text-xs text-gray-400">{selectedTemplate?.size}</p>
              </div>

              {/* Colors */}
              <div className="p-4 border-b border-white/5">
                <h3 className="font-heading font-semibold text-white text-sm mb-3">Colores</h3>
                <div className="grid grid-cols-5 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-lg transition-transform ${
                        selectedColor === color ? 'ring-2 ring-white scale-110' : ''
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Element Properties */}
              {selectedElement && (
                <div className="p-4 border-b border-white/5">
                  <h3 className="font-heading font-semibold text-white text-sm mb-3">Propiedades</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Posición X</label>
                      <input
                        type="number"
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm"
                        value={elements.find(el => el.id === selectedElement)?.x || 0}
                        onChange={(e) => {
                          setElements(elements.map(el => 
                            el.id === selectedElement ? { ...el, x: parseInt(e.target.value) } : el
                          ));
                        }}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Posición Y</label>
                      <input
                        type="number"
                        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm"
                        value={elements.find(el => el.id === selectedElement)?.y || 0}
                        onChange={(e) => {
                          setElements(elements.map(el => 
                            el.id === selectedElement ? { ...el, y: parseInt(e.target.value) } : el
                          ));
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="p-4 space-y-2">
                <button
                  onClick={deleteElement}
                  disabled={!selectedElement}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Trash2 size={16} />
                  Eliminar
                </button>
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-gray-300 hover:bg-white/10 transition-colors">
                  <Copy size={16} />
                  Duplicar
                </button>
                <div className="pt-4 space-y-2">
                  <button className="btn-secondary w-full py-2.5">
                    <Save size={16} />
                    Guardar
                  </button>
                  <button className="btn-primary w-full py-2.5">
                    <Download size={16} />
                    Descargar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
