-- =====================================================
-- Tablas adicionales para el sistema de miembros
-- Ejecutar en phpMyAdmin
-- =====================================================

-- Agregar campos a users si no existen
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS cover_photo VARCHAR(500) DEFAULT NULL AFTER avatar,
ADD COLUMN IF NOT EXISTS headline VARCHAR(255) DEFAULT NULL AFTER title,
ADD COLUMN IF NOT EXISTS is_toolbox_provider BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS toolbox_verified_at TIMESTAMP NULL,
ADD COLUMN IF NOT EXISTS toolbox_service_category VARCHAR(100) DEFAULT NULL,
ADD COLUMN IF NOT EXISTS total_referrals INT DEFAULT 0,
ADD COLUMN IF NOT EXISTS total_points_earned INT DEFAULT 0;

-- =====================================================
-- Tabla: connections (Conexiones entre usuarios)
-- =====================================================
CREATE TABLE IF NOT EXISTS connections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    connected_user_id INT NOT NULL,
    status ENUM('pending', 'accepted', 'rejected', 'blocked') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (connected_user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_connection (user_id, connected_user_id)
);

-- =====================================================
-- Tabla: referrals (Sistema de referidos)
-- =====================================================
CREATE TABLE IF NOT EXISTS referrals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    referrer_id INT NOT NULL,
    referred_email VARCHAR(255) NOT NULL,
    referred_name VARCHAR(255),
    referred_user_id INT DEFAULT NULL,
    referral_type ENUM('internal', 'external') DEFAULT 'external',
    message TEXT,
    status ENUM('pending', 'registered', 'active', 'expired') DEFAULT 'pending',
    points_awarded INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    converted_at TIMESTAMP NULL,
    FOREIGN KEY (referrer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (referred_user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- =====================================================
-- Tabla: points_transactions (Historial de puntos)
-- =====================================================
CREATE TABLE IF NOT EXISTS points_transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    amount INT NOT NULL,
    type ENUM('earned', 'spent', 'expired', 'bonus', 'adjustment') NOT NULL,
    source ENUM('referral', 'event', 'post', 'toolbox', 'bonus', 'admin') NOT NULL,
    reference_id INT DEFAULT NULL,
    reference_type VARCHAR(50) DEFAULT NULL,
    description VARCHAR(255),
    balance_after INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: toolbox_providers (Proveedores verificados)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_providers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    service_category VARCHAR(100) NOT NULL,
    service_description TEXT,
    discount_percentage INT DEFAULT 10,
    rating DECIMAL(3,2) DEFAULT 0,
    total_services INT DEFAULT 0,
    verified_by INT,
    status ENUM('pending', 'active', 'suspended', 'inactive') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    verified_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL
);

-- =====================================================
-- Tabla: toolbox_service_requests (Solicitudes de servicio)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_service_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    provider_id INT NOT NULL,
    service_category VARCHAR(100) NOT NULL,
    description TEXT,
    points_used INT DEFAULT 0,
    cash_amount DECIMAL(10,2) DEFAULT 0,
    status ENUM('pending', 'accepted', 'in_progress', 'completed', 'cancelled', 'disputed') DEFAULT 'pending',
    rating INT DEFAULT NULL,
    review TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (provider_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: user_badges (Insignias de usuarios)
-- =====================================================
CREATE TABLE IF NOT EXISTS user_badges (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    badge_type VARCHAR(50) NOT NULL,
    badge_name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    icon VARCHAR(100),
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_badge (user_id, badge_type)
);

-- =====================================================
-- Tabla: notifications (Notificaciones)
-- =====================================================
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT,
    link VARCHAR(500),
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: comment_likes (Likes en comentarios)
-- =====================================================
CREATE TABLE IF NOT EXISTS comment_likes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    comment_id INT NOT NULL,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (comment_id) REFERENCES post_comments(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_comment_like (comment_id, user_id)
);

-- =====================================================
-- Insertar badges predefinidos
-- =====================================================
-- Los badges se asignarán dinámicamente, pero aquí están los tipos:
-- 'toolbox_provider' - Proveedor verificado de Toolbox
-- 'top_referrer' - Top referidor del mes
-- 'founding_member' - Miembro fundador
-- 'premium_member' - Miembro premium
-- 'event_host' - Organizador de eventos
-- 'active_contributor' - Contribuidor activo (muchos posts)
-- 'connector' - Muchas conexiones
-- 'mentor' - Mentor de la comunidad

-- =====================================================
-- Índices para mejor rendimiento
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_posts_user ON posts(user_id);
CREATE INDEX IF NOT EXISTS idx_posts_created ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_post_likes_post ON post_likes(post_id);
CREATE INDEX IF NOT EXISTS idx_post_comments_post ON post_comments(post_id);
CREATE INDEX IF NOT EXISTS idx_referrals_referrer ON referrals(referrer_id);
CREATE INDEX IF NOT EXISTS idx_points_user ON points_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, is_read);
