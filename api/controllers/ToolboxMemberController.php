<?php
class ToolboxMemberController {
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
        
        $query = "SELECT id, name, email, phone, points FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // ==================== CATEGORÍAS ====================
    
    public function getCategories() {
        $query = "SELECT c.*, 
                    (SELECT COUNT(*) FROM toolbox_tools WHERE category = c.slug AND is_active = TRUE) as tools_count
                  FROM toolbox_categories c 
                  WHERE c.is_active = TRUE 
                  ORDER BY c.sort_order";
        $stmt = $this->conn->query($query);
        $categories = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode(["success" => true, "categories" => $categories]);
    }

    // ==================== HERRAMIENTAS ====================
    
    public function getTools() {
        $category = isset($_GET['category']) ? $_GET['category'] : null;
        $featured = isset($_GET['featured']) ? $_GET['featured'] : null;
        $search = isset($_GET['search']) ? $_GET['search'] : null;
        
        $query = "SELECT t.id, t.name, t.slug, t.short_description, t.category,
                         t.provider_name, t.cover_image, t.icon,
                         t.price_type, t.base_price, t.member_price, t.hourly_rate,
                         t.discount_percentage, t.points_accepted, t.max_points_discount,
                         t.is_featured, t.rating, t.total_contacts,
                         (SELECT COUNT(*) FROM toolbox_tool_portfolio WHERE tool_id = t.id) as portfolio_count
                  FROM toolbox_tools t 
                  WHERE t.is_active = TRUE";
        
        $params = [];
        
        if ($category) {
            $query .= " AND t.category = ?";
            $params[] = $category;
        }
        
        if ($featured === 'true') {
            $query .= " AND t.is_featured = TRUE";
        }
        
        if ($search) {
            $query .= " AND (t.name LIKE ? OR t.description LIKE ? OR t.provider_name LIKE ?)";
            $searchTerm = "%$search%";
            $params[] = $searchTerm;
            $params[] = $searchTerm;
            $params[] = $searchTerm;
        }
        
        $query .= " ORDER BY t.is_featured DESC, t.sort_order, t.name";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute($params);
        $tools = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "tools" => $tools]);
    }

    public function getTool($idOrSlug) {
        // Try to find by ID or slug
        $query = "SELECT * FROM toolbox_tools WHERE (id = ? OR slug = ?) AND is_active = TRUE";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$idOrSlug, $idOrSlug]);
        $tool = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$tool) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Herramienta no encontrada"]);
            return;
        }

        // Increment view count
        $updateQuery = "UPDATE toolbox_tools SET total_views = total_views + 1 WHERE id = ?";
        $updateStmt = $this->conn->prepare($updateQuery);
        $updateStmt->execute([$tool['id']]);

        // Get portfolio
        $portfolioQuery = "SELECT * FROM toolbox_tool_portfolio WHERE tool_id = ? ORDER BY is_featured DESC, sort_order";
        $portfolioStmt = $this->conn->prepare($portfolioQuery);
        $portfolioStmt->execute([$tool['id']]);
        $tool['portfolio'] = $portfolioStmt->fetchAll(PDO::FETCH_ASSOC);

        // Get packages
        $packagesQuery = "SELECT * FROM toolbox_tool_packages WHERE tool_id = ? ORDER BY sort_order";
        $packagesStmt = $this->conn->prepare($packagesQuery);
        $packagesStmt->execute([$tool['id']]);
        $tool['packages'] = $packagesStmt->fetchAll(PDO::FETCH_ASSOC);

        // Get reviews
        $reviewsQuery = "SELECT r.*, u.name as user_name, u.avatar as user_avatar, u.company as user_company
                        FROM toolbox_tool_reviews r 
                        JOIN users u ON r.user_id = u.id 
                        WHERE r.tool_id = ? AND r.is_visible = TRUE 
                        ORDER BY r.created_at DESC LIMIT 10";
        $reviewsStmt = $this->conn->prepare($reviewsQuery);
        $reviewsStmt->execute([$tool['id']]);
        $tool['reviews'] = $reviewsStmt->fetchAll(PDO::FETCH_ASSOC);

        // Get user's available points
        $user = $this->getUserFromToken();
        $tool['user_points'] = $user ? (int)$user['points'] : 0;

        echo json_encode(["success" => true, "tool" => $tool]);
    }

    // ==================== CONTACTAR / USAR HERRAMIENTA ====================

    public function contactTool($toolId, $data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "Debes iniciar sesión"]);
            return;
        }

        // Get tool info
        $toolQuery = "SELECT * FROM toolbox_tools WHERE id = ? AND is_active = TRUE";
        $toolStmt = $this->conn->prepare($toolQuery);
        $toolStmt->execute([$toolId]);
        $tool = $toolStmt->fetch(PDO::FETCH_ASSOC);

        if (!$tool) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Herramienta no encontrada"]);
            return;
        }

        $contactType = $data['contact_type'] ?? 'phone';
        $pointsToUse = isset($data['points_to_use']) ? (int)$data['points_to_use'] : 0;
        $message = $data['message'] ?? null;

        // Validate points
        if ($pointsToUse > 0) {
            if ($pointsToUse > $user['points']) {
                http_response_code(400);
                echo json_encode(["success" => false, "message" => "No tienes suficientes puntos"]);
                return;
            }
            
            // Check max points discount
            $maxPoints = $tool['max_points_discount'] ?? 50;
            if ($pointsToUse > $maxPoints) {
                $pointsToUse = $maxPoints;
            }
        }

        // Calculate discount
        $discountApplied = $pointsToUse; // 1 point = $1 MXN

        try {
            $this->conn->beginTransaction();

            // Create contact record
            $contactQuery = "INSERT INTO toolbox_contacts (tool_id, user_id, contact_type, message, points_used, discount_applied, status)
                            VALUES (?, ?, ?, ?, ?, ?, 'contacted')";
            $contactStmt = $this->conn->prepare($contactQuery);
            $contactStmt->execute([
                $toolId,
                $user['id'],
                $contactType,
                $message,
                $pointsToUse,
                $discountApplied
            ]);
            $contactId = $this->conn->lastInsertId();

            // Deduct points if used
            if ($pointsToUse > 0) {
                $newBalance = $user['points'] - $pointsToUse;
                
                $updateUserQuery = "UPDATE users SET points = ? WHERE id = ?";
                $updateUserStmt = $this->conn->prepare($updateUserQuery);
                $updateUserStmt->execute([$newBalance, $user['id']]);

                // Record points transaction
                $transQuery = "INSERT INTO points_transactions (user_id, amount, type, source, reference_id, reference_type, description, balance_after)
                              VALUES (?, ?, 'spent', 'toolbox', ?, 'toolbox_contact', ?, ?)";
                $transStmt = $this->conn->prepare($transQuery);
                $transStmt->execute([
                    $user['id'],
                    -$pointsToUse,
                    $contactId,
                    "Descuento en: " . $tool['name'],
                    $newBalance
                ]);
            }

            // Update tool contact count
            $updateToolQuery = "UPDATE toolbox_tools SET total_contacts = total_contacts + 1 WHERE id = ?";
            $updateToolStmt = $this->conn->prepare($updateToolQuery);
            $updateToolStmt->execute([$toolId]);

            $this->conn->commit();

            // Get contact info to return
            $contactInfo = [];
            if ($contactType === 'phone' && $tool['provider_phone']) {
                $contactInfo['phone'] = $tool['provider_phone'];
            }
            if ($contactType === 'whatsapp' && $tool['provider_whatsapp']) {
                $contactInfo['whatsapp'] = $tool['provider_whatsapp'];
                $contactInfo['whatsapp_link'] = "https://wa.me/" . preg_replace('/[^0-9]/', '', $tool['provider_whatsapp']);
            }
            if ($contactType === 'email' && $tool['provider_email']) {
                $contactInfo['email'] = $tool['provider_email'];
            }
            if ($contactType === 'website' && $tool['provider_website']) {
                $contactInfo['website'] = $tool['provider_website'];
            }

            echo json_encode([
                "success" => true,
                "message" => "Contacto registrado exitosamente",
                "contact_id" => $contactId,
                "points_used" => $pointsToUse,
                "discount_applied" => $discountApplied,
                "contact_info" => $contactInfo,
                "new_points_balance" => $pointsToUse > 0 ? $newBalance : $user['points']
            ]);

        } catch (Exception $e) {
            $this->conn->rollBack();
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al registrar contacto"]);
        }
    }

    // ==================== MIS CONTACTOS ====================

    public function getMyContacts() {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        $query = "SELECT c.*, t.name as tool_name, t.category, t.cover_image, t.provider_name, t.provider_phone, t.provider_email
                  FROM toolbox_contacts c
                  JOIN toolbox_tools t ON c.tool_id = t.id
                  WHERE c.user_id = ?
                  ORDER BY c.created_at DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$user['id']]);
        $contacts = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "contacts" => $contacts]);
    }

    // ==================== RESEÑAS ====================

    public function addReview($toolId, $data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (!isset($data['rating']) || $data['rating'] < 1 || $data['rating'] > 5) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Rating debe ser entre 1 y 5"]);
            return;
        }

        // Check if user has contacted this tool
        $checkQuery = "SELECT id FROM toolbox_contacts WHERE tool_id = ? AND user_id = ?";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$toolId, $user['id']]);
        $contact = $checkStmt->fetch(PDO::FETCH_ASSOC);

        // Check if already reviewed
        $reviewCheckQuery = "SELECT id FROM toolbox_tool_reviews WHERE tool_id = ? AND user_id = ?";
        $reviewCheckStmt = $this->conn->prepare($reviewCheckQuery);
        $reviewCheckStmt->execute([$toolId, $user['id']]);
        if ($reviewCheckStmt->fetch()) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Ya has dejado una reseña para esta herramienta"]);
            return;
        }

        $query = "INSERT INTO toolbox_tool_reviews (tool_id, user_id, contact_id, rating, title, review, is_verified)
                  VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([
            $toolId,
            $user['id'],
            $contact ? $contact['id'] : null,
            $data['rating'],
            $data['title'] ?? null,
            $data['review'] ?? null,
            $contact ? true : false
        ]);

        // Update tool average rating
        $avgQuery = "SELECT AVG(rating) as avg_rating FROM toolbox_tool_reviews WHERE tool_id = ? AND is_visible = TRUE";
        $avgStmt = $this->conn->prepare($avgQuery);
        $avgStmt->execute([$toolId]);
        $avgRating = $avgStmt->fetch(PDO::FETCH_ASSOC)['avg_rating'];

        $updateQuery = "UPDATE toolbox_tools SET rating = ? WHERE id = ?";
        $updateStmt = $this->conn->prepare($updateQuery);
        $updateStmt->execute([$avgRating, $toolId]);

        echo json_encode(["success" => true, "message" => "Reseña agregada exitosamente"]);
    }
}
?>
