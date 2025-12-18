-- =====================================================
-- TABLA: toolbox_commissions
-- Comisiones por uso de Caja de Herramientas
-- El proveedor paga comisión a Empresarios en Acción
-- =====================================================

-- Crear tabla si no existe
CREATE TABLE IF NOT EXISTS toolbox_commissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    provider_id INT NOT NULL,
    client_id INT NOT NULL,
    tool_id INT NOT NULL,
    contact_id INT,
    service_amount DECIMAL(10,2) DEFAULT 0,
    commission_rate DECIMAL(5,2) DEFAULT 10.00,
    commission_amount DECIMAL(10,2) DEFAULT 0,
    status ENUM('pending','paid','cancelled') DEFAULT 'pending',
    paid_at TIMESTAMP NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (provider_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (tool_id) REFERENCES toolbox_tools(id) ON DELETE CASCADE,
    FOREIGN KEY (contact_id) REFERENCES toolbox_contacts(id) ON DELETE SET NULL
);

-- Índices para mejor rendimiento
CREATE INDEX idx_toolbox_commissions_provider ON toolbox_commissions(provider_id);
CREATE INDEX idx_toolbox_commissions_status ON toolbox_commissions(status);
CREATE INDEX idx_toolbox_commissions_created ON toolbox_commissions(created_at);
