<?php
class ToolboxAdminController {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    private function getUserFromToken() {
        $headers = getallheaders();
        $token = null;
        foreach($headers as $key => $value) {
            if(strtolower($key) === 'authorization') {
                $token = str_replace('Bearer ', '', $value);
                break;
            }
        }
        if (!$token) return null;
        
        $query = "SELECT id, name, role FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    private function isAdmin() {
        $user = $this->getUserFromToken();
        return $user && $user['role'] === 'admin';
    }

    private function generateSlug($text) {
        $text = strtolower($text);
        $text = preg_replace('/[^a-z0-9\s-]/', '', $text);
        $text = preg_replace('/[\s-]+/', '-', $text);
        return trim($text, '-');
    }

    // ==================== CATEGORÍAS ====================
    
    public function getCategories() {
        $query = "SELECT * FROM toolbox_categories WHERE is_active = TRUE ORDER BY sort_order";
        $stmt = $this->conn->query($query);
        $categories = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode(["success" => true, "categories" => $categories]);
    }

    // ==================== HERRAMIENTAS (CRUD) ====================
    
    public function getTools() {
        $category = isset($_GET['category']) ? $_GET['category'] : null;
        $status = isset($_GET['status']) ? $_GET['status'] : null;
        
        $query = "SELECT t.*, 
                    (SELECT COUNT(*) FROM toolbox_tool_portfolio WHERE tool_id = t.id) as portfolio_count,
                    (SELECT COUNT(*) FROM toolbox_contacts WHERE tool_id = t.id) as contacts_count
                  FROM toolbox_tools t WHERE 1=1";
        
        $params = [];
        
        if ($category) {
            $query .= " AND t.category = ?";
            $params[] = $category;
        }
        
        if ($status === 'active') {
            $query .= " AND t.is_active = TRUE";
        } elseif ($status === 'inactive') {
            $query .= " AND t.is_active = FALSE";
        }
        
        $query .= " ORDER BY t.sort_order, t.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute($params);
        $tools = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "tools" => $tools]);
    }

    public function getTool($id) {
        $query = "SELECT * FROM toolbox_tools WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        $tool = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$tool) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Herramienta no encontrada"]);
            return;
        }

        // Get portfolio
        $portfolioQuery = "SELECT * FROM toolbox_tool_portfolio WHERE tool_id = ? ORDER BY sort_order";
        $portfolioStmt = $this->conn->prepare($portfolioQuery);
        $portfolioStmt->execute([$id]);
        $tool['portfolio'] = $portfolioStmt->fetchAll(PDO::FETCH_ASSOC);

        // Get packages
        $packagesQuery = "SELECT * FROM toolbox_tool_packages WHERE tool_id = ? ORDER BY sort_order";
        $packagesStmt = $this->conn->prepare($packagesQuery);
        $packagesStmt->execute([$id]);
        $tool['packages'] = $packagesStmt->fetchAll(PDO::FETCH_ASSOC);

        // Get reviews
        $reviewsQuery = "SELECT r.*, u.name as user_name, u.avatar as user_avatar 
                        FROM toolbox_tool_reviews r 
                        JOIN users u ON r.user_id = u.id 
                        WHERE r.tool_id = ? AND r.is_visible = TRUE 
                        ORDER BY r.created_at DESC LIMIT 10";
        $reviewsStmt = $this->conn->prepare($reviewsQuery);
        $reviewsStmt->execute([$id]);
        $tool['reviews'] = $reviewsStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "tool" => $tool]);
    }

    public function createTool($data) {
        if (!$this->isAdmin()) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (empty($data['name']) || empty($data['category'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Nombre y categoría son requeridos"]);
            return;
        }

        $user = $this->getUserFromToken();
        $slug = $this->generateSlug($data['name']);
        
        // Check if slug exists
        $checkQuery = "SELECT id FROM toolbox_tools WHERE slug = ?";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$slug]);
        if ($checkStmt->fetch()) {
            $slug .= '-' . time();
        }

        try {
            $query = "INSERT INTO toolbox_tools (
                name, slug, description, short_description, category,
                provider_name, provider_email, provider_phone, provider_whatsapp, 
                provider_website, provider_bio, provider_photo,
                price_type, base_price, member_price, hourly_rate, 
                discount_percentage, points_accepted, max_points_discount,
                cover_image, icon, is_featured, is_active, sort_order, created_by
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            
            $stmt = $this->conn->prepare($query);
            $stmt->execute([
                $data['name'],
                $slug,
                $data['description'] ?? null,
                $data['short_description'] ?? null,
                $data['category'],
                $data['provider_name'] ?? null,
                $data['provider_email'] ?? null,
                $data['provider_phone'] ?? null,
                $data['provider_whatsapp'] ?? null,
                $data['provider_website'] ?? null,
                $data['provider_bio'] ?? null,
                $data['provider_photo'] ?? null,
                $data['price_type'] ?? 'fixed',
                $data['base_price'] ?? 0,
                $data['member_price'] ?? 0,
                $data['hourly_rate'] ?? null,
                $data['discount_percentage'] ?? 10,
                $data['points_accepted'] ?? true,
                $data['max_points_discount'] ?? 50,
                $data['cover_image'] ?? null,
                $data['icon'] ?? null,
                $data['is_featured'] ?? false,
                $data['is_active'] ?? true,
                $data['sort_order'] ?? 0,
                $user['id']
            ]);

            $toolId = $this->conn->lastInsertId();

            // Add packages if provided
            if (!empty($data['packages']) && is_array($data['packages'])) {
                $this->savePackages($toolId, $data['packages']);
            }

            echo json_encode([
                "success" => true, 
                "message" => "Herramienta creada exitosamente",
                "tool_id" => $toolId
            ]);

        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al crear herramienta: " . $e->getMessage()]);
        }
    }

    public function updateTool($id, $data) {
        if (!$this->isAdmin()) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $allowedFields = [
            'name', 'description', 'short_description', 'category',
            'provider_name', 'provider_email', 'provider_phone', 'provider_whatsapp',
            'provider_website', 'provider_bio', 'provider_photo',
            'price_type', 'base_price', 'member_price', 'hourly_rate',
            'discount_percentage', 'points_accepted', 'max_points_discount',
            'cover_image', 'icon', 'is_featured', 'is_active', 'sort_order'
        ];

        $updates = [];
        $params = [];

        foreach ($allowedFields as $field) {
            if (isset($data[$field])) {
                $updates[] = "$field = ?";
                $params[] = $data[$field];
            }
        }

        if (empty($updates)) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "No hay datos para actualizar"]);
            return;
        }

        $params[] = $id;
        $query = "UPDATE toolbox_tools SET " . implode(', ', $updates) . " WHERE id = ?";
        
        try {
            $stmt = $this->conn->prepare($query);
            $stmt->execute($params);

            // Update packages if provided
            if (isset($data['packages']) && is_array($data['packages'])) {
                $this->savePackages($id, $data['packages']);
            }

            echo json_encode(["success" => true, "message" => "Herramienta actualizada"]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al actualizar"]);
        }
    }

    public function deleteTool($id) {
        if (!$this->isAdmin()) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        try {
            $query = "DELETE FROM toolbox_tools WHERE id = ?";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([$id]);

            echo json_encode(["success" => true, "message" => "Herramienta eliminada"]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al eliminar"]);
        }
    }

    // ==================== PORTFOLIO ====================

    public function addPortfolioItem($toolId, $data) {
        if (!$this->isAdmin()) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (empty($data['title']) || empty($data['image_url'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Título e imagen son requeridos"]);
            return;
        }

        $query = "INSERT INTO toolbox_tool_portfolio (tool_id, title, description, image_url, video_url, client_name, project_date, sort_order, is_featured)
                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([
            $toolId,
            $data['title'],
            $data['description'] ?? null,
            $data['image_url'],
            $data['video_url'] ?? null,
            $data['client_name'] ?? null,
            $data['project_date'] ?? null,
            $data['sort_order'] ?? 0,
            $data['is_featured'] ?? false
        ]);

        echo json_encode([
            "success" => true,
            "message" => "Trabajo agregado al portfolio",
            "portfolio_id" => $this->conn->lastInsertId()
        ]);
    }

    public function deletePortfolioItem($portfolioId) {
        if (!$this->isAdmin()) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $query = "DELETE FROM toolbox_tool_portfolio WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$portfolioId]);

        echo json_encode(["success" => true, "message" => "Trabajo eliminado del portfolio"]);
    }

    // ==================== PACKAGES ====================

    private function savePackages($toolId, $packages) {
        // Delete existing packages
        $deleteQuery = "DELETE FROM toolbox_tool_packages WHERE tool_id = ?";
        $deleteStmt = $this->conn->prepare($deleteQuery);
        $deleteStmt->execute([$toolId]);

        // Insert new packages
        $insertQuery = "INSERT INTO toolbox_tool_packages (tool_id, name, description, price, member_price, features, duration, is_popular, sort_order)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        $insertStmt = $this->conn->prepare($insertQuery);

        foreach ($packages as $index => $package) {
            $insertStmt->execute([
                $toolId,
                $package['name'],
                $package['description'] ?? null,
                $package['price'],
                $package['member_price'] ?? null,
                $package['features'] ?? null,
                $package['duration'] ?? null,
                $package['is_popular'] ?? false,
                $index
            ]);
        }
    }

    // ==================== ESTADÍSTICAS ====================

    public function getStats() {
        if (!$this->isAdmin()) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $stats = [];

        // Total tools
        $toolsQuery = "SELECT COUNT(*) as total, SUM(is_active) as active FROM toolbox_tools";
        $toolsStmt = $this->conn->query($toolsQuery);
        $toolsData = $toolsStmt->fetch(PDO::FETCH_ASSOC);
        $stats['total_tools'] = (int)$toolsData['total'];
        $stats['active_tools'] = (int)$toolsData['active'];

        // Total contacts this month
        $contactsQuery = "SELECT COUNT(*) as total FROM toolbox_contacts WHERE MONTH(created_at) = MONTH(NOW()) AND YEAR(created_at) = YEAR(NOW())";
        $contactsStmt = $this->conn->query($contactsQuery);
        $stats['contacts_this_month'] = (int)$contactsStmt->fetch(PDO::FETCH_ASSOC)['total'];

        // Total points used
        $pointsQuery = "SELECT SUM(points_used) as total FROM toolbox_contacts";
        $pointsStmt = $this->conn->query($pointsQuery);
        $stats['total_points_used'] = (int)($pointsStmt->fetch(PDO::FETCH_ASSOC)['total'] ?? 0);

        // Top tools by contacts
        $topQuery = "SELECT t.id, t.name, t.category, COUNT(c.id) as contact_count 
                    FROM toolbox_tools t 
                    LEFT JOIN toolbox_contacts c ON t.id = c.tool_id 
                    GROUP BY t.id 
                    ORDER BY contact_count DESC 
                    LIMIT 5";
        $topStmt = $this->conn->query($topQuery);
        $stats['top_tools'] = $topStmt->fetchAll(PDO::FETCH_ASSOC);

        // Recent contacts
        $recentQuery = "SELECT c.*, t.name as tool_name, u.name as user_name 
                       FROM toolbox_contacts c 
                       JOIN toolbox_tools t ON c.tool_id = t.id 
                       JOIN users u ON c.user_id = u.id 
                       ORDER BY c.created_at DESC LIMIT 10";
        $recentStmt = $this->conn->query($recentQuery);
        $stats['recent_contacts'] = $recentStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "stats" => $stats]);
    }

    // ==================== CONTACTOS (para admin ver) ====================

    public function getContacts() {
        if (!$this->isAdmin()) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $toolId = isset($_GET['tool_id']) ? $_GET['tool_id'] : null;
        
        $query = "SELECT c.*, t.name as tool_name, t.category, u.name as user_name, u.email as user_email, u.phone as user_phone
                  FROM toolbox_contacts c
                  JOIN toolbox_tools t ON c.tool_id = t.id
                  JOIN users u ON c.user_id = u.id";
        
        $params = [];
        if ($toolId) {
            $query .= " WHERE c.tool_id = ?";
            $params[] = $toolId;
        }
        
        $query .= " ORDER BY c.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute($params);
        $contacts = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "contacts" => $contacts]);
    }
}
?>
