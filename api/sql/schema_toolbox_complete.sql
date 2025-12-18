-- =====================================================
-- Sistema Completo de Caja de Herramientas
-- Ejecutar en phpMyAdmin
-- =====================================================

-- =====================================================
-- Tabla: toolbox_tools (Herramientas/Servicios)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_tools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    short_description VARCHAR(500),
    category VARCHAR(100) NOT NULL,
    
    -- Información del proveedor
    provider_name VARCHAR(255),
    provider_email VARCHAR(255),
    provider_phone VARCHAR(50),
    provider_whatsapp VARCHAR(50),
    provider_website VARCHAR(500),
    provider_bio TEXT,
    provider_photo VARCHAR(500),
    
    -- Precios
    price_type ENUM('fixed', 'hourly', 'package', 'quote') DEFAULT 'fixed',
    base_price DECIMAL(10,2) DEFAULT 0,
    member_price DECIMAL(10,2) DEFAULT 0,
    hourly_rate DECIMAL(10,2) DEFAULT NULL,
    discount_percentage INT DEFAULT 10,
    points_accepted BOOLEAN DEFAULT TRUE,
    max_points_discount INT DEFAULT 50,
    
    -- Media
    cover_image VARCHAR(500),
    icon VARCHAR(100),
    
    -- Configuración
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    
    -- Stats
    total_views INT DEFAULT 0,
    total_contacts INT DEFAULT 0,
    total_services INT DEFAULT 0,
    rating DECIMAL(3,2) DEFAULT 0,
    
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- =====================================================
-- Tabla: toolbox_tool_portfolio (Portfolio de trabajos)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_tool_portfolio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tool_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(500) NOT NULL,
    video_url VARCHAR(500),
    client_name VARCHAR(255),
    project_date DATE,
    sort_order INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (tool_id) REFERENCES toolbox_tools(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: toolbox_tool_packages (Paquetes de precios)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_tool_packages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tool_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    member_price DECIMAL(10,2),
    features TEXT,
    duration VARCHAR(100),
    is_popular BOOLEAN DEFAULT FALSE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (tool_id) REFERENCES toolbox_tools(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: toolbox_contacts (Registro de contactos)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tool_id INT NOT NULL,
    user_id INT NOT NULL,
    contact_type ENUM('phone', 'whatsapp', 'email', 'website', 'form') NOT NULL,
    message TEXT,
    points_used INT DEFAULT 0,
    discount_applied DECIMAL(10,2) DEFAULT 0,
    status ENUM('contacted', 'in_progress', 'completed', 'cancelled') DEFAULT 'contacted',
    rating INT DEFAULT NULL,
    review TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    
    FOREIGN KEY (tool_id) REFERENCES toolbox_tools(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: toolbox_tool_reviews (Reseñas de herramientas)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_tool_reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tool_id INT NOT NULL,
    user_id INT NOT NULL,
    contact_id INT,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    review TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    is_visible BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (tool_id) REFERENCES toolbox_tools(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (contact_id) REFERENCES toolbox_contacts(id) ON DELETE SET NULL
);

-- =====================================================
-- Tabla: toolbox_categories (Categorías de herramientas)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description VARCHAR(500),
    icon VARCHAR(100),
    color VARCHAR(20),
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- Insertar categorías predefinidas
-- =====================================================
INSERT INTO toolbox_categories (name, slug, description, icon, color, sort_order) VALUES
('Fotografía y Video', 'fotografia-video', 'Servicios de fotografía profesional y producción de video', 'Camera', '#3B82F6', 1),
('Diseño Gráfico', 'diseno-grafico', 'Diseño de logos, branding, material publicitario', 'Palette', '#8B5CF6', 2),
('Marketing Digital', 'marketing-digital', 'Redes sociales, publicidad digital, SEO', 'TrendingUp', '#10B981', 3),
('Desarrollo Web', 'desarrollo-web', 'Páginas web, tiendas en línea, aplicaciones', 'Code', '#F59E0B', 4),
('Consultoría', 'consultoria', 'Asesoría empresarial, legal, financiera', 'Briefcase', '#EF4444', 5),
('Contabilidad', 'contabilidad', 'Servicios contables, fiscales, nóminas', 'Calculator', '#6366F1', 6),
('Legal', 'legal', 'Servicios legales, contratos, marcas', 'Scale', '#EC4899', 7),
('Capacitación', 'capacitacion', 'Cursos, talleres, coaching empresarial', 'GraduationCap', '#14B8A6', 8),
('Imprenta', 'imprenta', 'Impresión de tarjetas, lonas, material POP', 'Printer', '#F97316', 9),
('Otros Servicios', 'otros', 'Otros servicios para tu negocio', 'MoreHorizontal', '#6B7280', 10)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- =====================================================
-- Índices para mejor rendimiento
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_tools_category ON toolbox_tools(category);
CREATE INDEX IF NOT EXISTS idx_tools_active ON toolbox_tools(is_active);
CREATE INDEX IF NOT EXISTS idx_portfolio_tool ON toolbox_tool_portfolio(tool_id);
CREATE INDEX IF NOT EXISTS idx_contacts_tool ON toolbox_contacts(tool_id);
CREATE INDEX IF NOT EXISTS idx_contacts_user ON toolbox_contacts(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_tool ON toolbox_tool_reviews(tool_id);
