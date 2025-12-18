<?php
// api/index.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: OPTIONS,GET,POST,PUT,DELETE");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once 'config/database.php';
include_once 'controllers/AuthController.php';
include_once 'controllers/FeedController.php';
include_once 'controllers/ToolboxController.php';
include_once 'controllers/PointsController.php';
include_once 'controllers/MessageController.php';
include_once 'controllers/UploadController.php';
include_once 'controllers/AdminController.php';
include_once 'controllers/MemberController.php';
include_once 'controllers/EventsController.php';
include_once 'controllers/MembersController.php';
include_once 'controllers/PostController.php';
include_once 'controllers/ProfileController.php';
include_once 'controllers/ReferralController.php';
include_once 'controllers/ToolboxProviderController.php';
include_once 'controllers/ConnectionController.php';
include_once 'controllers/NotificationController.php';
include_once 'controllers/ToolboxAdminController.php';
include_once 'controllers/ToolboxMemberController.php';

$database = new Database();
$db = $database->getConnection();

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = explode('/', $uri);

// Remove empty elements
$uri = array_filter($uri);
$uri = array_values($uri);

// Find 'api' in the URI and get resource/action after it
$apiIndex = array_search('api', $uri);
$resource = isset($uri[$apiIndex + 1]) ? $uri[$apiIndex + 1] : null;
$action = isset($uri[$apiIndex + 2]) ? $uri[$apiIndex + 2] : null;

$input = json_decode(file_get_contents('php://input'), true);

switch ($resource) {
    case 'auth':
        $controller = new AuthController($db);
        if ($action === 'login') $controller->login($input);
        elseif ($action === 'register') $controller->register($input);
        elseif ($action === 'me') $controller->me();
        break;

    case 'admin':
        $controller = new AdminController($db);
        if ($action === 'stats') $controller->getStats();
        elseif ($action === 'recent-members') $controller->getRecentMembers();
        elseif ($action === 'recent-requests') $controller->getRecentRequests();
        break;

    case 'member':
        $controller = new MemberController($db);
        if ($action === 'dashboard-stats') $controller->getDashboardStats();
        break;

    case 'members':
        $controller = new MembersController($db);
        if ($action === 'all') $controller->getAll();
        elseif ($action === 'stats') $controller->getStats();
        elseif ($action === 'status') $controller->updateStatus($input);
        break;

    case 'upload':
        $controller = new UploadController();
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            if ($action === 'multiple') {
                $controller->uploadMultiple();
            } else {
                $controller->upload();
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
            $controller->deleteFile();
        }
        break;

    case 'feed':
        $controller = new FeedController($db);
        if ($_SERVER['REQUEST_METHOD'] === 'GET') $controller->getPosts();
        elseif ($_SERVER['REQUEST_METHOD'] === 'POST') $controller->createPost($input);
        elseif ($action === 'like') $controller->likePost($input);
        break;

    case 'events':
        $controller = new EventsController($db);
        if ($_SERVER['REQUEST_METHOD'] === 'GET') $controller->getEvents();
        break;

    case 'toolbox':
        $controller = new ToolboxController($db);
        if ($_SERVER['REQUEST_METHOD'] === 'GET') $controller->getServices();
        elseif ($action === 'apply') $controller->applyAsProvider($input);
        elseif ($action === 'request') $controller->requestService($input);
        break;

    case 'points':
        $controller = new PointsController($db);
        if ($action === 'balance') $controller->getBalance();
        elseif ($action === 'history') $controller->getHistory();
        break;
        
    case 'messages':
        $controller = new MessageController($db);
        if ($_SERVER['REQUEST_METHOD'] === 'GET') $controller->getMessages();
        elseif ($_SERVER['REQUEST_METHOD'] === 'POST') $controller->sendMessage($input);
        break;

    case 'posts':
        $controller = new PostController($db);
        $postId = isset($uri[$apiIndex + 2]) ? $uri[$apiIndex + 2] : null;
        $subAction = isset($uri[$apiIndex + 3]) ? $uri[$apiIndex + 3] : null;
        
        if ($_SERVER['REQUEST_METHOD'] === 'GET') {
            if ($postId && $subAction === 'comments') {
                $controller->getComments($postId);
            } elseif ($postId) {
                $controller->getPost($postId);
            } else {
                $controller->getFeed();
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
            if ($postId && $subAction === 'like') {
                $controller->likePost($postId);
            } elseif ($postId && $subAction === 'comments') {
                $controller->addComment($postId, $input);
            } else {
                $controller->createPost($input);
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE' && $postId) {
            $controller->deletePost($postId);
        }
        break;

    case 'profile':
        $controller = new ProfileController($db);
        $profileId = isset($uri[$apiIndex + 2]) ? $uri[$apiIndex + 2] : null;
        $subAction = isset($uri[$apiIndex + 3]) ? $uri[$apiIndex + 3] : null;
        
        if ($_SERVER['REQUEST_METHOD'] === 'GET') {
            if ($profileId === 'me') {
                $controller->getProfile();
            } elseif ($profileId && $subAction === 'posts') {
                $controller->getUserPosts($profileId);
            } elseif ($profileId) {
                $controller->getProfile($profileId);
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'PUT' || $_SERVER['REQUEST_METHOD'] === 'POST') {
            if ($profileId === 'avatar') {
                $controller->updateAvatar($input['url']);
            } elseif ($profileId === 'cover') {
                $controller->updateCover($input['url']);
            } elseif ($profileId === 'skills') {
                $controller->updateSkills($input);
            } else {
                $controller->updateProfile($input);
            }
        }
        break;

    case 'referrals':
        $controller = new ReferralController($db);
        if ($_SERVER['REQUEST_METHOD'] === 'GET') {
            if ($action === 'network') {
                $controller->getReferralNetwork();
            } else {
                $controller->getMyReferrals();
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $controller->sendReferral($input);
        }
        break;

    case 'connections':
        $controller = new ConnectionController($db);
        if ($_SERVER['REQUEST_METHOD'] === 'GET') {
            if ($action === 'pending') {
                $controller->getPendingRequests();
            } elseif ($action === 'suggestions') {
                $controller->getSuggestions();
            } elseif ($action) {
                $controller->getConnections($action);
            } else {
                $controller->getConnections();
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
            if ($action === 'respond') {
                $controller->respondToRequest($input);
            } else {
                $controller->sendRequest($input);
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
            $controller->removeConnection($input);
        }
        break;

    case 'notifications':
        $controller = new NotificationController($db);
        $notifId = isset($uri[$apiIndex + 2]) ? $uri[$apiIndex + 2] : null;
        
        if ($_SERVER['REQUEST_METHOD'] === 'GET') {
            if ($action === 'count') {
                $controller->getUnreadCount();
            } else {
                $controller->getNotifications();
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
            $controller->markAsRead($notifId);
        } elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE' && $notifId) {
            $controller->deleteNotification($notifId);
        }
        break;

    case 'providers':
        $controller = new ToolboxProviderController($db);
        $providerId = isset($uri[$apiIndex + 2]) ? $uri[$apiIndex + 2] : null;
        
        if ($_SERVER['REQUEST_METHOD'] === 'GET') {
            if ($action === 'requests') {
                $controller->getMyRequests();
            } elseif ($providerId) {
                $controller->getProviderDetails($providerId);
            } else {
                $controller->getProviders();
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
            if ($action === 'request') {
                $controller->requestService($input);
            } elseif ($action === 'verify') {
                $controller->verifyProvider($providerId, $input);
            } elseif ($action === 'rate') {
                $controller->rateService($providerId, $input);
            } elseif ($action === 'status') {
                $controller->updateRequestStatus($providerId, $input);
            }
        }
        break;

    // ==================== TOOLBOX ADMIN ====================
    case 'admin-toolbox':
        $controller = new ToolboxAdminController($db);
        $toolId = isset($uri[$apiIndex + 2]) ? $uri[$apiIndex + 2] : null;
        $subAction = isset($uri[$apiIndex + 3]) ? $uri[$apiIndex + 3] : null;
        
        if ($_SERVER['REQUEST_METHOD'] === 'GET') {
            if ($action === 'categories') {
                $controller->getCategories();
            } elseif ($action === 'stats') {
                $controller->getStats();
            } elseif ($action === 'contacts') {
                $controller->getContacts();
            } elseif ($toolId) {
                $controller->getTool($toolId);
            } else {
                $controller->getTools();
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
            if ($toolId && $subAction === 'portfolio') {
                $controller->addPortfolioItem($toolId, $input);
            } else {
                $controller->createTool($input);
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'PUT') {
            if ($toolId) {
                $controller->updateTool($toolId, $input);
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
            if ($subAction === 'portfolio') {
                $controller->deletePortfolioItem($toolId);
            } elseif ($toolId) {
                $controller->deleteTool($toolId);
            }
        }
        break;

    // ==================== TOOLBOX MEMBER ====================
    case 'member-toolbox':
        $controller = new ToolboxMemberController($db);
        $toolId = isset($uri[$apiIndex + 2]) ? $uri[$apiIndex + 2] : null;
        $subAction = isset($uri[$apiIndex + 3]) ? $uri[$apiIndex + 3] : null;
        
        if ($_SERVER['REQUEST_METHOD'] === 'GET') {
            if ($action === 'categories') {
                $controller->getCategories();
            } elseif ($action === 'my-contacts') {
                $controller->getMyContacts();
            } elseif ($toolId) {
                $controller->getTool($toolId);
            } else {
                $controller->getTools();
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
            if ($toolId && $subAction === 'contact') {
                $controller->contactTool($toolId, $input);
            } elseif ($toolId && $subAction === 'review') {
                $controller->addReview($toolId, $input);
            }
        }
        break;

    case null:
    case '':
        echo json_encode([
            "message" => "Empresarios en Acción API",
            "version" => "2.0",
            "status" => "active"
        ]);
        break;

    default:
        http_response_code(404);
        echo json_encode(["message" => "Resource not found"]);
        break;
}
?>
