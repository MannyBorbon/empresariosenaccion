-- =====================================================
-- DATOS INICIALES SIMPLIFICADOS
-- Ejecutar en phpMyAdmin
-- =====================================================

-- PASO 1: Primero agregar columnas faltantes a users (si no existen)
-- =====================================================

ALTER TABLE users ADD COLUMN IF NOT EXISTS points INT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS total_referrals INT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS total_points_earned INT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_toolbox_provider TINYINT(1) DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS toolbox_service_category VARCHAR(100);
ALTER TABLE users ADD COLUMN IF NOT EXISTS cover_photo VARCHAR(500);
ALTER TABLE users ADD COLUMN IF NOT EXISTS headline VARCHAR(255);

-- PASO 2: Insertar/Actualizar usuarios
-- =====================================================

-- Admin (contraseña: password)
INSERT INTO users (id, name, email, password, role, status, company, title, referral_code) 
VALUES (1, 'Manuel Admin', 'manuelbg3244@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'active', 'Empresarios en Acción', 'Administrador', 'ADMIN001')
ON DUPLICATE KEY UPDATE 
    password = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    status = 'active',
    role = 'admin';

-- Miembro de prueba (contraseña: password)
INSERT INTO users (name, email, password, role, status, company, title, location, referral_code) 
VALUES (
    'Carlos Empresario', 
    'miembro@test.com', 
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 
    'member', 
    'active', 
    'Tech Solutions MX', 
    'CEO & Fundador', 
    'Ciudad de México',
    'CARL1234'
)
ON DUPLICATE KEY UPDATE status = 'active';

-- María (contraseña: password)
INSERT INTO users (name, email, password, role, status, company, title, location, referral_code) 
VALUES (
    'María González', 
    'maria@test.com', 
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 
    'member', 
    'active', 
    'Diseño Creativo', 
    'Directora Creativa', 
    'Guadalajara',
    'MARI5678'
)
ON DUPLICATE KEY UPDATE status = 'active';

-- Roberto (contraseña: password)
INSERT INTO users (name, email, password, role, status, company, title, location, referral_code) 
VALUES (
    'Roberto Fotógrafo', 
    'roberto@test.com', 
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 
    'member', 
    'active', 
    'Roberto Photo Studio', 
    'Fotógrafo Profesional', 
    'Monterrey',
    'ROBE9012'
)
ON DUPLICATE KEY UPDATE status = 'active';

-- PASO 3: Actualizar puntos después de crear usuarios
-- =====================================================

UPDATE users SET points = 0 WHERE email = 'manuelbg3244@gmail.com';
UPDATE users SET points = 250, total_referrals = 3 WHERE email = 'miembro@test.com';
UPDATE users SET points = 150 WHERE email = 'maria@test.com';
UPDATE users SET points = 500, is_toolbox_provider = 1, toolbox_service_category = 'fotografia-video' WHERE email = 'roberto@test.com';

-- =====================================================
-- RESUMEN DE USUARIOS
-- =====================================================
-- 
-- | Email                    | Contraseña | Rol    |
-- |--------------------------|------------|--------|
-- | manuelbg3244@gmail.com   | password   | admin  |
-- | miembro@test.com         | password   | member |
-- | maria@test.com           | password   | member |
-- | roberto@test.com         | password   | member |
--
-- NOTA: La contraseña para TODOS es "password"
-- =====================================================
