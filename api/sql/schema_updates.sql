
-- =====================================================
-- Tabla: point_transactions (Historial de puntos)
-- =====================================================
CREATE TABLE IF NOT EXISTS point_transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    amount INT NOT NULL,
    type ENUM('referral', 'purchase_reward', 'redemption', 'manual_adjust', 'event_attendance') NOT NULL,
    description VARCHAR(255),
    reference_id INT, -- ID de referencia (ej. user_id del referido, id de transacción, etc)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Tabla: toolbox_providers (Proveedores de servicios del Toolbox)
-- =====================================================
CREATE TABLE IF NOT EXISTS toolbox_providers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    service_name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    base_price DECIMAL(10,2),
    member_discount_percentage INT DEFAULT 0, -- Descuento ofrecido a miembros
    status ENUM('pending', 'approved', 'rejected', 'inactive') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- Modificación: toolbox_services puede ser interno o de un proveedor
-- =====================================================
-- Se recomienda agregar provider_id a toolbox_services si se quiere unificar
-- ALTER TABLE toolbox_services ADD COLUMN provider_id INT DEFAULT NULL;
-- ALTER TABLE toolbox_services ADD FOREIGN KEY (provider_id) REFERENCES users(id) ON DELETE SET NULL;
