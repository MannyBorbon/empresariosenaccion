<?php
class ToolboxProviderController {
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
        
        $query = "SELECT id, name, email, points, is_toolbox_provider FROM users WHERE auth_token = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function getProviders() {
        $category = isset($_GET['category']) ? $_GET['category'] : null;
        
        $query = "SELECT u.id, u.name, u.avatar, u.company, u.title, u.industry,
                         tp.service_category, tp.service_description, tp.discount_percentage, 
                         tp.rating, tp.total_services, tp.verified_at
                  FROM toolbox_providers tp
                  JOIN users u ON tp.user_id = u.id
                  WHERE tp.status = 'active'";
        
        $params = [];
        if ($category) {
            $query .= " AND tp.service_category = ?";
            $params[] = $category;
        }
        
        $query .= " ORDER BY tp.rating DESC, tp.total_services DESC";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute($params);
        $providers = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get categories
        $catQuery = "SELECT DISTINCT service_category FROM toolbox_providers WHERE status = 'active' ORDER BY service_category";
        $catStmt = $this->conn->query($catQuery);
        $categories = $catStmt->fetchAll(PDO::FETCH_COLUMN);

        echo json_encode([
            "success" => true,
            "providers" => $providers,
            "categories" => $categories
        ]);
    }

    public function getProviderDetails($providerId) {
        $query = "SELECT u.id, u.name, u.avatar, u.cover_photo, u.company, u.title, u.bio, 
                         u.industry, u.location, u.website, u.linkedin,
                         tp.service_category, tp.service_description, tp.discount_percentage, 
                         tp.rating, tp.total_services, tp.verified_at
                  FROM toolbox_providers tp
                  JOIN users u ON tp.user_id = u.id
                  WHERE u.id = ? AND tp.status = 'active'";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$providerId]);
        $provider = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$provider) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Proveedor no encontrado"]);
            return;
        }

        // Get reviews
        $reviewsQuery = "SELECT tsr.rating, tsr.review, tsr.completed_at,
                                u.name as client_name, u.avatar as client_avatar
                         FROM toolbox_service_requests tsr
                         JOIN users u ON tsr.client_id = u.id
                         WHERE tsr.provider_id = ? AND tsr.status = 'completed' AND tsr.review IS NOT NULL
                         ORDER BY tsr.completed_at DESC
                         LIMIT 10";
        $reviewsStmt = $this->conn->prepare($reviewsQuery);
        $reviewsStmt->execute([$providerId]);
        $provider['reviews'] = $reviewsStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(["success" => true, "provider" => $provider]);
    }

    public function requestService($data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        if (empty($data['provider_id']) || empty($data['service_category'])) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Datos incompletos"]);
            return;
        }

        $pointsToUse = isset($data['points_to_use']) ? (int)$data['points_to_use'] : 0;
        
        // Validate points
        if ($pointsToUse > $user['points']) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "No tienes suficientes puntos"]);
            return;
        }

        // Check provider exists and is active
        $providerQuery = "SELECT tp.*, u.name as provider_name FROM toolbox_providers tp 
                         JOIN users u ON tp.user_id = u.id
                         WHERE tp.user_id = ? AND tp.status = 'active'";
        $providerStmt = $this->conn->prepare($providerQuery);
        $providerStmt->execute([$data['provider_id']]);
        $provider = $providerStmt->fetch(PDO::FETCH_ASSOC);

        if (!$provider) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Proveedor no disponible"]);
            return;
        }

        try {
            $this->conn->beginTransaction();

            // Create service request
            $query = "INSERT INTO toolbox_service_requests (client_id, provider_id, service_category, description, points_used, cash_amount, status) 
                      VALUES (?, ?, ?, ?, ?, ?, 'pending')";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([
                $user['id'],
                $data['provider_id'],
                $data['service_category'],
                $data['description'] ?? '',
                $pointsToUse,
                $data['cash_amount'] ?? 0
            ]);
            $requestId = $this->conn->lastInsertId();

            // Deduct points if used
            if ($pointsToUse > 0) {
                $newBalance = $user['points'] - $pointsToUse;
                $updateQuery = "UPDATE users SET points = ? WHERE id = ?";
                $updateStmt = $this->conn->prepare($updateQuery);
                $updateStmt->execute([$newBalance, $user['id']]);

                // Record transaction
                $transQuery = "INSERT INTO points_transactions (user_id, amount, type, source, reference_id, reference_type, description, balance_after) 
                               VALUES (?, ?, 'spent', 'toolbox', ?, 'service_request', 'Servicio Toolbox solicitado', ?)";
                $transStmt = $this->conn->prepare($transQuery);
                $transStmt->execute([$user['id'], -$pointsToUse, $requestId, $newBalance]);
            }

            // Notify provider
            $notifQuery = "INSERT INTO notifications (user_id, type, title, message, link) VALUES (?, 'service_request', 'Nueva solicitud de servicio', ?, ?)";
            $notifStmt = $this->conn->prepare($notifQuery);
            $notifStmt->execute([
                $data['provider_id'],
                "{$user['name']} ha solicitado tu servicio de {$data['service_category']}",
                "/toolbox/requests/$requestId"
            ]);

            $this->conn->commit();

            echo json_encode([
                "success" => true,
                "message" => "Solicitud enviada correctamente",
                "request_id" => $requestId
            ]);

        } catch (Exception $e) {
            $this->conn->rollBack();
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al procesar solicitud"]);
        }
    }

    public function getMyRequests() {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        // As client
        $clientQuery = "SELECT tsr.*, u.name as provider_name, u.avatar as provider_avatar, u.company as provider_company
                        FROM toolbox_service_requests tsr
                        JOIN users u ON tsr.provider_id = u.id
                        WHERE tsr.client_id = ?
                        ORDER BY tsr.created_at DESC";
        $clientStmt = $this->conn->prepare($clientQuery);
        $clientStmt->execute([$user['id']]);
        $asClient = $clientStmt->fetchAll(PDO::FETCH_ASSOC);

        // As provider (if applicable)
        $asProvider = [];
        if ($user['is_toolbox_provider']) {
            $providerQuery = "SELECT tsr.*, u.name as client_name, u.avatar as client_avatar, u.company as client_company
                             FROM toolbox_service_requests tsr
                             JOIN users u ON tsr.client_id = u.id
                             WHERE tsr.provider_id = ?
                             ORDER BY tsr.created_at DESC";
            $providerStmt = $this->conn->prepare($providerQuery);
            $providerStmt->execute([$user['id']]);
            $asProvider = $providerStmt->fetchAll(PDO::FETCH_ASSOC);
        }

        echo json_encode([
            "success" => true,
            "as_client" => $asClient,
            "as_provider" => $asProvider
        ]);
    }

    public function updateRequestStatus($requestId, $data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        // Check ownership
        $checkQuery = "SELECT * FROM toolbox_service_requests WHERE id = ? AND (client_id = ? OR provider_id = ?)";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$requestId, $user['id'], $user['id']]);
        $request = $checkStmt->fetch(PDO::FETCH_ASSOC);

        if (!$request) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Solicitud no encontrada"]);
            return;
        }

        $newStatus = $data['status'];
        $allowedStatuses = ['accepted', 'in_progress', 'completed', 'cancelled'];
        
        if (!in_array($newStatus, $allowedStatuses)) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Estado inválido"]);
            return;
        }

        // Provider can accept/complete, client can cancel
        $isProvider = $request['provider_id'] == $user['id'];
        $isClient = $request['client_id'] == $user['id'];

        if ($newStatus === 'cancelled' && !$isClient) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "Solo el cliente puede cancelar"]);
            return;
        }

        if (in_array($newStatus, ['accepted', 'in_progress', 'completed']) && !$isProvider) {
            http_response_code(403);
            echo json_encode(["success" => false, "message" => "Solo el proveedor puede cambiar este estado"]);
            return;
        }

        try {
            $this->conn->beginTransaction();

            $updateQuery = "UPDATE toolbox_service_requests SET status = ?";
            $params = [$newStatus];

            if ($newStatus === 'completed') {
                $updateQuery .= ", completed_at = NOW()";
                
                // Update provider stats
                $providerUpdateQuery = "UPDATE toolbox_providers SET total_services = total_services + 1 WHERE user_id = ?";
                $providerUpdateStmt = $this->conn->prepare($providerUpdateQuery);
                $providerUpdateStmt->execute([$request['provider_id']]);
            }

            if ($newStatus === 'cancelled' && $request['points_used'] > 0) {
                // Refund points
                $refundQuery = "UPDATE users SET points = points + ? WHERE id = ?";
                $refundStmt = $this->conn->prepare($refundQuery);
                $refundStmt->execute([$request['points_used'], $request['client_id']]);

                // Get new balance
                $balanceQuery = "SELECT points FROM users WHERE id = ?";
                $balanceStmt = $this->conn->prepare($balanceQuery);
                $balanceStmt->execute([$request['client_id']]);
                $newBalance = $balanceStmt->fetch(PDO::FETCH_ASSOC)['points'];

                // Record refund transaction
                $transQuery = "INSERT INTO points_transactions (user_id, amount, type, source, reference_id, reference_type, description, balance_after) 
                               VALUES (?, ?, 'earned', 'toolbox', ?, 'service_request', 'Reembolso por cancelación', ?)";
                $transStmt = $this->conn->prepare($transQuery);
                $transStmt->execute([$request['client_id'], $request['points_used'], $requestId, $newBalance]);
            }

            $updateQuery .= " WHERE id = ?";
            $params[] = $requestId;
            
            $stmt = $this->conn->prepare($updateQuery);
            $stmt->execute($params);

            // Notify the other party
            $notifyUserId = $isProvider ? $request['client_id'] : $request['provider_id'];
            $statusLabels = [
                'accepted' => 'aceptada',
                'in_progress' => 'en progreso',
                'completed' => 'completada',
                'cancelled' => 'cancelada'
            ];
            
            $notifQuery = "INSERT INTO notifications (user_id, type, title, message, link) VALUES (?, 'service_update', 'Actualización de servicio', ?, ?)";
            $notifStmt = $this->conn->prepare($notifQuery);
            $notifStmt->execute([
                $notifyUserId,
                "Tu solicitud de servicio ha sido {$statusLabels[$newStatus]}",
                "/toolbox/requests/$requestId"
            ]);

            $this->conn->commit();

            echo json_encode(["success" => true, "message" => "Estado actualizado"]);

        } catch (Exception $e) {
            $this->conn->rollBack();
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Error al actualizar"]);
        }
    }

    public function rateService($requestId, $data) {
        $user = $this->getUserFromToken();
        if (!$user) {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "No autorizado"]);
            return;
        }

        // Check client owns this request and it's completed
        $checkQuery = "SELECT * FROM toolbox_service_requests WHERE id = ? AND client_id = ? AND status = 'completed'";
        $checkStmt = $this->conn->prepare($checkQuery);
        $checkStmt->execute([$requestId, $user['id']]);
        $request = $checkStmt->fetch(PDO::FETCH_ASSOC);

        if (!$request) {
            http_response_code(404);
            echo json_encode(["success" => false, "message" => "Solicitud no encontrada o no completada"]);
            return;
        }

        if ($request['rating']) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Ya calificaste este servicio"]);
            return;
        }

        $rating = max(1, min(5, (int)$data['rating']));
        
        // Update request with rating
        $updateQuery = "UPDATE toolbox_service_requests SET rating = ?, review = ? WHERE id = ?";
        $updateStmt = $this->conn->prepare($updateQuery);
        $updateStmt->execute([$rating, $data['review'] ?? null, $requestId]);

        // Update provider average rating
        $avgQuery = "SELECT AVG(rating) as avg_rating FROM toolbox_service_requests WHERE provider_id = ? AND rating IS NOT NULL";
        $avgStmt = $this->conn->prepare($avgQuery);
        $avgStmt->execute([$request['provider_id']]);
        $avgRating = $avgStmt->fetch(PDO::FETCH_ASSOC)['avg_rating'];

        $providerUpdateQuery = "UPDATE toolbox_providers SET rating = ? WHERE user_id = ?";
        $providerUpdateStmt = $this->conn->prepare($providerUpdateQuery);
        $providerUpdateStmt->execute([$avgRating, $request['provider_id']]);

        echo json_encode(["success" => true, "message" => "Calificación guardada"]);
    }

    // Admin functions
    public function verifyProvider($userId, $data) {
        $admin = $this->getUserFromToken();
        // TODO: Check admin role
        
        $query = "INSERT INTO toolbox_providers (user_id, service_category, service_description, discount_percentage, verified_by, status, verified_at) 
                  VALUES (?, ?, ?, ?, ?, 'active', NOW())
                  ON DUPLICATE KEY UPDATE 
                  service_category = VALUES(service_category),
                  service_description = VALUES(service_description),
                  discount_percentage = VALUES(discount_percentage),
                  verified_by = VALUES(verified_by),
                  status = 'active',
                  verified_at = NOW()";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute([
            $userId,
            $data['service_category'],
            $data['service_description'] ?? '',
            $data['discount_percentage'] ?? 10,
            $admin['id']
        ]);

        // Update user flag
        $userUpdateQuery = "UPDATE users SET is_toolbox_provider = TRUE, toolbox_verified_at = NOW(), toolbox_service_category = ? WHERE id = ?";
        $userUpdateStmt = $this->conn->prepare($userUpdateQuery);
        $userUpdateStmt->execute([$data['service_category'], $userId]);

        // Award badge
        $badgeQuery = "INSERT IGNORE INTO user_badges (user_id, badge_type, badge_name, description, icon) 
                       VALUES (?, 'toolbox_provider', 'Proveedor Verificado', 'Miembro verificado de la Caja de Herramientas', 'BadgeCheck')";
        $badgeStmt = $this->conn->prepare($badgeQuery);
        $badgeStmt->execute([$userId]);

        // Notify user
        $notifQuery = "INSERT INTO notifications (user_id, type, title, message) VALUES (?, 'verification', '¡Felicidades!', 'Has sido verificado como proveedor de la Caja de Herramientas')";
        $notifStmt = $this->conn->prepare($notifQuery);
        $notifStmt->execute([$userId]);

        echo json_encode(["success" => true, "message" => "Proveedor verificado"]);
    }
}
?>
