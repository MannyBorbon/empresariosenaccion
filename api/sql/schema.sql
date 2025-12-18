-- =====================================================
-- Base de Datos: Empresarios en Acción
-- Ejecutar en phpMyAdmin
-- =====================================================

CREATE DATABASE IF NOT EXISTS empresarios_accion;
USE empresarios_accion;

-- =====================================================
-- Tabla: users (Usuarios/Miembros)
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'member') DEFAULT 'member',
    name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    avatar VARCHAR(500),
    initials VARCHAR(5),
    title VARCHAR(255),
    bio TEXT,
    location VARCHAR(255),
    phone VARCHAR(50),
    website VARCHAR(255),
    linkedin VARCHAR(255),
    facebook VARCHAR(255),
    instagram VARCHAR(255),
    industry VARCHAR(100),
    member_since YEAR,
    connections INT DEFAULT 0,
    referral_code VARCHAR(50) UNIQUE,
    referred_by INT,
    plan ENUM('basico', 'premium', 'elite') DEFAULT 'basico',
    status ENUM('active', 'pending', 'inactive', 'suspended') DEFAULT 'pending',
    points INT DEFAULT 0,
    auth_token VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (referred_by) REFERENCES users(id) ON DELETE SET NULL
);

-- =====================================================
-- Tabla: skills (Habilidades de usuarios)
-- =====================================================
CREATE TABLE IF NOT EXISTS user_skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    skill VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: achievements (Logros de usuarios)
-- =====================================================
CREATE TABLE IF NOT EXISTS user_achievements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    achievement VARCHAR(255) NOT NULL,
    date_earned DATE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: events (Eventos)
-- =====================================================
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date DATE NOT NULL,
    time TIME,
    location VARCHAR(255),
    address TEXT,
    max_attendees INT,
    current_attendees INT DEFAULT 0,
    image VARCHAR(500),
    status ENUM('upcoming', 'ongoing', 'completed', 'cancelled') DEFAULT 'upcoming',
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- =====================================================
-- Tabla: event_attendees (Asistentes a eventos)
-- =====================================================
CREATE TABLE IF NOT EXISTS event_attendees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    user_id INT NOT NULL,
    status ENUM('registered', 'attended', 'cancelled') DEFAULT 'registered',
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (event_id, user_id)
);

-- =====================================================
-- Tabla: news (Noticias/Anuncios)
-- =====================================================
CREATE TABLE IF NOT EXISTS news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    excerpt VARCHAR(500),
    image VARCHAR(500),
    category VARCHAR(100),
    author_id INT,
    status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
    published_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
);

-- =====================================================
-- Tabla: toolbox_services (Servicios del Toolbox)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    base_price DECIMAL(10,2) NOT NULL,
    member_price DECIMAL(10,2),
    monthly_payment DECIMAL(10,2),
    months INT DEFAULT 1,
    icon VARCHAR(100),
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- Tabla: toolbox_requests (Solicitudes de servicios)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    service_id INT NOT NULL,
    details TEXT,
    total_amount DECIMAL(10,2),
    paid_amount DECIMAL(10,2) DEFAULT 0,
    payment_plan ENUM('full', 'monthly') DEFAULT 'full',
    status ENUM('pending', 'approved', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES toolbox_services(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: payments (Pagos)
-- =====================================================
CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    request_id INT,
    amount DECIMAL(10,2) NOT NULL,
    payment_type ENUM('membership', 'toolbox', 'event', 'other') NOT NULL,
    payment_method VARCHAR(50),
    transaction_id VARCHAR(255),
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (request_id) REFERENCES toolbox_requests(id) ON DELETE SET NULL
);

-- =====================================================
-- Tabla: commissions (Comisiones por referidos)
-- =====================================================
CREATE TABLE IF NOT EXISTS commissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    referred_user_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    level INT DEFAULT 1,
    status ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending',
    paid_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (referred_user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: posts (Publicaciones de empresarios)
-- =====================================================
CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    content TEXT,
    visibility ENUM('public', 'members', 'connections') DEFAULT 'public',
    likes_count INT DEFAULT 0,
    comments_count INT DEFAULT 0,
    shares_count INT DEFAULT 0,
    status ENUM('active', 'hidden', 'deleted') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: post_media (Imágenes y videos de posts)
-- =====================================================
CREATE TABLE IF NOT EXISTS post_media (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    type ENUM('image', 'video', 'document') NOT NULL,
    url VARCHAR(500) NOT NULL,
    thumbnail VARCHAR(500),
    file_name VARCHAR(255),
    file_size INT,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: post_likes (Likes de posts)
-- =====================================================
CREATE TABLE IF NOT EXISTS post_likes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_like (post_id, user_id)
);

-- =====================================================
-- Tabla: post_comments (Comentarios de posts)
-- =====================================================
CREATE TABLE IF NOT EXISTS post_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    user_id INT NOT NULL,
    parent_id INT DEFAULT NULL,
    content TEXT NOT NULL,
    likes_count INT DEFAULT 0,
    status ENUM('active', 'hidden', 'deleted') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_id) REFERENCES post_comments(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: post_shares (Compartidos de posts)
-- =====================================================
CREATE TABLE IF NOT EXISTS post_shares (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    user_id INT NOT NULL,
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: messages (Mensajes internos)
-- =====================================================
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    subject VARCHAR(255),
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: crm_contacts (Contactos del CRM personal)
-- =====================================================
CREATE TABLE IF NOT EXISTS crm_contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    company VARCHAR(255),
    position VARCHAR(255),
    notes TEXT,
    status ENUM('lead', 'prospect', 'client', 'inactive') DEFAULT 'lead',
    last_contact DATE,
    next_followup DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: academy_courses (Cursos de la Academia)
-- =====================================================
CREATE TABLE IF NOT EXISTS academy_courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    instructor VARCHAR(255),
    duration VARCHAR(50),
    level ENUM('beginner', 'intermediate', 'advanced') DEFAULT 'beginner',
    category VARCHAR(100),
    thumbnail VARCHAR(500),
    video_url VARCHAR(500),
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- Tabla: user_courses (Progreso de cursos)
-- =====================================================
CREATE TABLE IF NOT EXISTS user_courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    progress INT DEFAULT 0,
    completed BOOLEAN DEFAULT FALSE,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES academy_courses(id) ON DELETE CASCADE,
    UNIQUE KEY unique_enrollment (user_id, course_id)
);

-- =====================================================
-- DATOS INICIALES
-- =====================================================

-- Usuario Administrador con control total
INSERT INTO users (email, password, role, name, initials, title, company, status) VALUES
('manuelbg3244@gmail.com', '785120369', 'admin', 'Manuel Borbon', 'MB', 'Administrador General', 'Empresarios en Acción', 'active');

-- Tabla de permisos de admin
CREATE TABLE IF NOT EXISTS admin_permissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    permission VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_permission (user_id, permission)
);

-- Asignar todos los permisos al admin Manuel Borbon
INSERT INTO admin_permissions (user_id, permission) 
SELECT id, 'manage_users' FROM users WHERE email = 'manuelbg3244@gmail.com'
UNION ALL
SELECT id, 'manage_events' FROM users WHERE email = 'manuelbg3244@gmail.com'
UNION ALL
SELECT id, 'manage_content' FROM users WHERE email = 'manuelbg3244@gmail.com'
UNION ALL
SELECT id, 'manage_payments' FROM users WHERE email = 'manuelbg3244@gmail.com'
UNION ALL
SELECT id, 'manage_settings' FROM users WHERE email = 'manuelbg3244@gmail.com'
UNION ALL
SELECT id, 'view_reports' FROM users WHERE email = 'manuelbg3244@gmail.com'
UNION ALL
SELECT id, 'manage_toolbox' FROM users WHERE email = 'manuelbg3244@gmail.com'
UNION ALL
SELECT id, 'manage_commissions' FROM users WHERE email = 'manuelbg3244@gmail.com'
UNION ALL
SELECT id, 'full_access' FROM users WHERE email = 'manuelbg3244@gmail.com';

-- Usuarios de ejemplo
INSERT INTO users (email, password, role, name, company, initials, title, bio, location, phone, website, industry, member_since, connections, plan, status) VALUES
('maria@example.com', 'user123', 'member', 'María García', 'García Marketing Solutions', 'MG', 'CEO & Fundadora', 'Especialista en marketing digital con más de 15 años de experiencia.', 'Phoenix, AZ', '(602) 555-1234', 'https://garciamarketing.com', 'Marketing Digital', 2020, 127, 'premium', 'active'),
('carlos@example.com', 'user123', 'member', 'Carlos Rodríguez', 'Rodríguez Construction', 'CR', 'Director General', 'Líder en la industria de la construcción.', 'Phoenix, AZ', '(602) 555-5678', 'https://rodriguezconstruction.com', 'Construcción', 2019, 89, 'premium', 'active');

-- Servicios del Toolbox
INSERT INTO toolbox_services (name, description, category, base_price, member_price, monthly_payment, months, icon) VALUES
('Diseño Gráfico', 'Logos, tarjetas, flyers, posts para redes', 'design', 350, 300, 100, 3, 'Palette'),
('Sitios Web', 'Diseño y desarrollo de tu sitio profesional', 'web', 575, 500, 100, 5, 'Globe'),
('Marketing Digital', 'Redes sociales, ads, SEO, email marketing', 'marketing', 460, 400, 100, 4, 'Megaphone'),
('Foto & Video', 'Sesiones fotográficas, videos promocionales', 'media', 350, 300, 100, 3, 'Camera'),
('Impresión', 'Tarjetas, flyers, banners, merchandising', 'print', 230, 200, 100, 2, 'Printer'),
('Documentos', 'Propuestas, facturas, presentaciones', 'docs', 115, 100, 100, 1, 'FileText');

-- Eventos de ejemplo
INSERT INTO events (title, description, date, time, location, max_attendees, status) VALUES
('Reunión Mensual', 'Networking y presentaciones de negocios', '2024-12-03', '09:00:00', 'Sala Principal', 50, 'upcoming'),
('Taller Marketing Digital', 'Aprende estrategias de marketing efectivas', '2024-12-10', '18:00:00', 'Auditorio', 100, 'upcoming'),
('Conferencia Liderazgo', 'Desarrolla tus habilidades de liderazgo', '2024-12-15', '10:00:00', 'Hotel Marriott', 150, 'upcoming');

-- Cursos de la Academia
INSERT INTO academy_courses (title, description, instructor, duration, level, category) VALUES
('Marketing Digital 101', 'Fundamentos del marketing digital para tu negocio', 'María García', '4 horas', 'beginner', 'Marketing'),
('Ventas Efectivas', 'Técnicas de cierre y negociación', 'Carlos Rodríguez', '3 horas', 'intermediate', 'Ventas'),
('Liderazgo Empresarial', 'Desarrolla tu potencial como líder', 'Manuel Borbon', '5 horas', 'advanced', 'Liderazgo');
