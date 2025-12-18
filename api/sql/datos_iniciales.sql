-- =====================================================
-- DATOS INICIALES - Empresarios en Acción
-- Ejecutar en phpMyAdmin después de crear las tablas
-- =====================================================

-- =====================================================
-- 1. USUARIOS DE PRUEBA
-- =====================================================

-- Contraseña: admin123 (bcrypt hash)
-- Contraseña: member123 (bcrypt hash)
-- Contraseña: test123 (bcrypt hash)

-- Actualizar admin si existe o insertar
INSERT INTO users (id, name, email, password, role, status, company, title, bio, referral_code, points, created_at) 
VALUES (1, 'Manuel Admin', 'manuelbg3244@gmail.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'active', 'Empresarios en Acción', 'Administrador', 'Administrador del sistema', 'ADMIN001', 0, NOW())
ON DUPLICATE KEY UPDATE 
    password = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    status = 'active',
    role = 'admin';

-- Miembro de prueba 1
INSERT INTO users (name, email, password, role, status, company, title, bio, location, industry, referral_code, points, total_referrals, total_points_earned, created_at) 
VALUES (
    'Carlos Empresario', 
    'miembro@test.com', 
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 
    'member', 
    'active', 
    'Tech Solutions MX', 
    'CEO & Fundador', 
    'Emprendedor apasionado por la tecnología y los negocios. Más de 10 años de experiencia en el sector.',
    'Ciudad de México',
    'Tecnología',
    'CARL1234', 
    250,
    3,
    350,
    NOW()
)
ON DUPLICATE KEY UPDATE status = 'active';

-- Miembro de prueba 2
INSERT INTO users (name, email, password, role, status, company, title, bio, location, industry, referral_code, points, created_at) 
VALUES (
    'María González', 
    'maria@test.com', 
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 
    'member', 
    'active', 
    'Diseño Creativo', 
    'Directora Creativa', 
    'Diseñadora gráfica con especialidad en branding y marketing digital.',
    'Guadalajara',
    'Diseño',
    'MARI5678', 
    150,
    NOW()
)
ON DUPLICATE KEY UPDATE status = 'active';

-- Miembro de prueba 3 (Proveedor de Toolbox)
INSERT INTO users (name, email, password, role, status, company, title, bio, location, industry, referral_code, points, is_toolbox_provider, toolbox_service_category, created_at) 
VALUES (
    'Roberto Fotógrafo', 
    'roberto@test.com', 
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 
    'member', 
    'active', 
    'Roberto Photo Studio', 
    'Fotógrafo Profesional', 
    'Fotógrafo profesional con más de 15 años de experiencia en fotografía comercial, eventos y retratos.',
    'Monterrey',
    'Fotografía',
    'ROBE9012', 
    500,
    TRUE,
    'fotografia-video',
    NOW()
)
ON DUPLICATE KEY UPDATE status = 'active';

-- Miembro de prueba 4
INSERT INTO users (name, email, password, role, status, company, title, bio, location, industry, referral_code, points, created_at) 
VALUES (
    'Ana Martínez', 
    'ana@test.com', 
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 
    'member', 
    'active', 
    'Consultoría Legal AM', 
    'Abogada Corporativa', 
    'Especialista en derecho corporativo y contratos comerciales.',
    'Ciudad de México',
    'Legal',
    'ANAM3456', 
    75,
    NOW()
)
ON DUPLICATE KEY UPDATE status = 'active';

-- =====================================================
-- 2. CATEGORÍAS DE TOOLBOX
-- =====================================================

INSERT INTO toolbox_categories (name, slug, description, icon, color, sort_order, is_active) VALUES
('Fotografía y Video', 'fotografia-video', 'Servicios de fotografía profesional y producción de video', 'Camera', '#3B82F6', 1, TRUE),
('Diseño Gráfico', 'diseno-grafico', 'Diseño de logos, branding, material publicitario', 'Palette', '#8B5CF6', 2, TRUE),
('Marketing Digital', 'marketing-digital', 'Redes sociales, publicidad digital, SEO', 'TrendingUp', '#10B981', 3, TRUE),
('Desarrollo Web', 'desarrollo-web', 'Páginas web, tiendas en línea, aplicaciones', 'Code', '#F59E0B', 4, TRUE),
('Consultoría', 'consultoria', 'Asesoría empresarial, legal, financiera', 'Briefcase', '#EF4444', 5, TRUE),
('Contabilidad', 'contabilidad', 'Servicios contables, fiscales, nóminas', 'Calculator', '#6366F1', 6, TRUE),
('Legal', 'legal', 'Servicios legales, contratos, marcas', 'Scale', '#EC4899', 7, TRUE),
('Capacitación', 'capacitacion', 'Cursos, talleres, coaching empresarial', 'GraduationCap', '#14B8A6', 8, TRUE),
('Imprenta', 'imprenta', 'Impresión de tarjetas, lonas, material POP', 'Printer', '#F97316', 9, TRUE),
('Otros Servicios', 'otros', 'Otros servicios para tu negocio', 'MoreHorizontal', '#6B7280', 10, TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- =====================================================
-- 3. HERRAMIENTAS DE EJEMPLO EN TOOLBOX
-- =====================================================

INSERT INTO toolbox_tools (name, slug, description, short_description, category, provider_name, provider_email, provider_phone, provider_whatsapp, provider_bio, price_type, base_price, member_price, discount_percentage, points_accepted, max_points_discount, is_featured, is_active, created_by) VALUES
(
    'Fotografía Profesional para Negocios',
    'fotografia-profesional-negocios',
    'Servicio completo de fotografía profesional para tu negocio. Incluye sesión de fotos de productos, retratos corporativos, fotografía de instalaciones y edición profesional. Entrega en alta resolución lista para web y redes sociales.',
    'Fotografía profesional para productos, retratos corporativos y más',
    'fotografia-video',
    'Roberto Photo Studio',
    'roberto@test.com',
    '+52 81 1234 5678',
    '528112345678',
    'Fotógrafo profesional con más de 15 años de experiencia en fotografía comercial.',
    'package',
    3500,
    2800,
    20,
    TRUE,
    100,
    TRUE,
    TRUE,
    1
),
(
    'Diseño de Logo e Identidad',
    'diseno-logo-identidad',
    'Creación de logo profesional con manual de identidad corporativa. Incluye 3 propuestas de diseño, revisiones ilimitadas, archivos en todos los formatos y guía de uso de marca.',
    'Logo profesional + manual de identidad corporativa',
    'diseno-grafico',
    'Diseño Creativo MX',
    'maria@test.com',
    '+52 33 9876 5432',
    '523398765432',
    'Estudio de diseño especializado en branding y comunicación visual.',
    'fixed',
    8000,
    6500,
    18,
    TRUE,
    150,
    TRUE,
    TRUE,
    1
),
(
    'Gestión de Redes Sociales',
    'gestion-redes-sociales',
    'Manejo profesional de tus redes sociales. Incluye estrategia de contenido, diseño de publicaciones, programación, interacción con seguidores y reportes mensuales de resultados.',
    'Manejo completo de Facebook, Instagram y LinkedIn',
    'marketing-digital',
    'Social Media Pro',
    'contacto@socialmediapro.mx',
    '+52 55 1111 2222',
    '525511112222',
    'Agencia especializada en marketing digital y redes sociales.',
    'package',
    5000,
    4000,
    20,
    TRUE,
    200,
    FALSE,
    TRUE,
    1
),
(
    'Página Web Profesional',
    'pagina-web-profesional',
    'Desarrollo de página web profesional con diseño responsivo, optimizada para SEO. Incluye hasta 5 secciones, formulario de contacto, integración con redes sociales y capacitación para actualizar contenido.',
    'Página web moderna y optimizada para tu negocio',
    'desarrollo-web',
    'WebDev Solutions',
    'hola@webdevsolutions.mx',
    '+52 55 3333 4444',
    '525533334444',
    'Desarrolladores web con experiencia en soluciones empresariales.',
    'fixed',
    15000,
    12000,
    20,
    TRUE,
    300,
    TRUE,
    TRUE,
    1
),
(
    'Asesoría Legal Empresarial',
    'asesoria-legal-empresarial',
    'Consultoría legal para empresas. Revisión de contratos, constitución de sociedades, protección de marca, asesoría en cumplimiento normativo.',
    'Asesoría legal integral para tu empresa',
    'legal',
    'Consultoría Legal AM',
    'ana@test.com',
    '+52 55 5555 6666',
    '525555556666',
    'Despacho especializado en derecho corporativo y comercial.',
    'hourly',
    1500,
    1200,
    20,
    TRUE,
    100,
    FALSE,
    TRUE,
    1
);

-- =====================================================
-- 4. PORTFOLIO DE EJEMPLO
-- =====================================================

-- Obtener ID de la herramienta de fotografía
SET @foto_tool_id = (SELECT id FROM toolbox_tools WHERE slug = 'fotografia-profesional-negocios' LIMIT 1);

INSERT INTO toolbox_tool_portfolio (tool_id, title, description, image_url, client_name, is_featured) VALUES
(@foto_tool_id, 'Sesión de Producto - Joyería', 'Fotografía de producto para catálogo de joyería artesanal', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800', 'Joyería Artesanal MX', TRUE),
(@foto_tool_id, 'Retrato Corporativo', 'Sesión de retratos para equipo directivo', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800', 'Tech Corp', FALSE),
(@foto_tool_id, 'Fotografía de Alimentos', 'Menú fotográfico para restaurante', 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800', 'Restaurante El Sabor', TRUE);

-- Portfolio para diseño
SET @diseno_tool_id = (SELECT id FROM toolbox_tools WHERE slug = 'diseno-logo-identidad' LIMIT 1);

INSERT INTO toolbox_tool_portfolio (tool_id, title, description, image_url, client_name, is_featured) VALUES
(@diseno_tool_id, 'Branding Cafetería', 'Identidad visual completa para cafetería artesanal', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', 'Café Artesano', TRUE),
(@diseno_tool_id, 'Logo Tecnología', 'Diseño de logo para startup de tecnología', 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800', 'TechStart', FALSE);

-- =====================================================
-- 5. PAQUETES DE EJEMPLO
-- =====================================================

INSERT INTO toolbox_tool_packages (tool_id, name, description, price, member_price, features, duration, is_popular) VALUES
(@foto_tool_id, 'Básico', 'Ideal para empezar', 2500, 2000, '10 fotos editadas\nUso comercial\nEntrega en 5 días', '2 horas', FALSE),
(@foto_tool_id, 'Profesional', 'El más solicitado', 3500, 2800, '25 fotos editadas\nUso comercial\nEntrega en 3 días\nFotos para redes sociales', '4 horas', TRUE),
(@foto_tool_id, 'Premium', 'Cobertura completa', 6000, 4800, '50 fotos editadas\nUso comercial ilimitado\nEntrega en 24 horas\nVideo corto incluido', '8 horas', FALSE);

-- =====================================================
-- 6. EVENTOS DE EJEMPLO
-- =====================================================

INSERT INTO events (title, description, date, time, location, address, max_attendees, status, created_by) VALUES
('Networking Empresarial Enero', 'Evento mensual de networking para conocer a otros empresarios de la comunidad. Incluye desayuno y dinámicas de presentación.', DATE_ADD(CURDATE(), INTERVAL 7 DAY), '09:00:00', 'Hotel Marriott CDMX', 'Paseo de la Reforma 465, Cuauhtémoc', 50, 'upcoming', 1),
('Taller: Marketing Digital para PyMEs', 'Aprende las estrategias más efectivas de marketing digital para hacer crecer tu negocio. Impartido por expertos del sector.', DATE_ADD(CURDATE(), INTERVAL 14 DAY), '10:00:00', 'Centro de Negocios EA', 'Av. Insurgentes Sur 1234', 30, 'upcoming', 1),
('Conferencia: Tendencias 2025', 'Descubre las tendencias de negocios para el próximo año y cómo aprovecharlas para tu empresa.', DATE_ADD(CURDATE(), INTERVAL 21 DAY), '18:00:00', 'Auditorio Nacional', 'Paseo de la Reforma 50', 200, 'upcoming', 1);

-- =====================================================
-- 7. NOTICIAS DE EJEMPLO
-- =====================================================

INSERT INTO news (title, content, excerpt, category, status, author_id, published_at) VALUES
('Bienvenidos a Empresarios en Acción', 'Nos complace dar la bienvenida a todos los nuevos miembros de nuestra comunidad. Empresarios en Acción es una plataforma diseñada para conectar empresarios, compartir conocimientos y hacer crecer nuestros negocios juntos.', 'Conoce nuestra comunidad de empresarios y todo lo que tenemos para ti.', 'Anuncios', 'published', 1, NOW()),
('Nueva Caja de Herramientas Disponible', 'Hemos lanzado nuestra nueva Caja de Herramientas con proveedores verificados que ofrecen descuentos exclusivos para miembros. Usa tus puntos acumulados para obtener aún más beneficios.', 'Descubre los servicios con descuento exclusivo para miembros.', 'Novedades', 'published', 1, NOW()),
('Programa de Referidos: Gana Puntos', 'Invita a otros empresarios a unirse y gana 100 puntos por cada referido que se registre. Los puntos pueden canjearse por descuentos en la Caja de Herramientas.', 'Gana puntos recomendando a otros empresarios.', 'Beneficios', 'published', 1, NOW());

-- =====================================================
-- 8. CURSOS DE LA ACADEMIA
-- =====================================================

INSERT INTO academy_courses (title, description, instructor, duration, level, category, status) VALUES
('Fundamentos de Marketing Digital', 'Aprende los conceptos básicos del marketing digital: SEO, SEM, redes sociales y email marketing.', 'María González', '4 horas', 'beginner', 'Marketing', 'active'),
('Finanzas para Emprendedores', 'Gestiona las finanzas de tu negocio: flujo de caja, presupuestos, inversiones y más.', 'Carlos Empresario', '6 horas', 'intermediate', 'Finanzas', 'active'),
('Liderazgo Empresarial', 'Desarrolla habilidades de liderazgo para dirigir equipos de alto rendimiento.', 'Roberto Fotógrafo', '3 horas', 'advanced', 'Liderazgo', 'active'),
('Ventas Consultivas', 'Técnicas de venta enfocadas en entender y resolver las necesidades del cliente.', 'Ana Martínez', '5 horas', 'intermediate', 'Ventas', 'active');

-- =====================================================
-- 9. BADGES INICIALES PARA USUARIO DE PRUEBA
-- =====================================================

-- Obtener ID del usuario Carlos
SET @carlos_id = (SELECT id FROM users WHERE email = 'miembro@test.com' LIMIT 1);

INSERT INTO user_badges (user_id, badge_type, badge_name, description, icon) VALUES
(@carlos_id, 'first_referral', '¡Primera Recomendación!', 'Referiste a tu primer miembro', '🎉'),
(@carlos_id, 'good_start', '¡Buen Comienzo!', 'Ya tienes 5 referidos', '👏')
ON DUPLICATE KEY UPDATE badge_name = VALUES(badge_name);

-- =====================================================
-- 10. SKILLS DE EJEMPLO
-- =====================================================

INSERT INTO user_skills (user_id, skill) VALUES
(@carlos_id, 'Tecnología'),
(@carlos_id, 'Emprendimiento'),
(@carlos_id, 'Liderazgo'),
(@carlos_id, 'Marketing Digital');

-- =====================================================
-- RESUMEN DE USUARIOS CREADOS
-- =====================================================
-- 
-- | Email                    | Contraseña | Rol    |
-- |--------------------------|------------|--------|
-- | manuelbg3244@gmail.com   | admin123   | admin  |
-- | miembro@test.com         | member123  | member |
-- | maria@test.com           | member123  | member |
-- | roberto@test.com         | member123  | member |
-- | ana@test.com             | member123  | member |
--
-- Nota: Todas las contraseñas usan el hash de "password" por defecto de Laravel
-- En producción, cambiar las contraseñas después de la primera sesión
-- =====================================================
