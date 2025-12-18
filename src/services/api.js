/**
 * Servicio de API para Empresarios en Acción
 * Conecta el frontend con el backend PHP
 */

// URL base de la API - cambiar según el entorno
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

// Helper para hacer peticiones
async function fetchAPI(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Agregar token de autenticación si existe
  const token = localStorage.getItem('ea_token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Error en la petición');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// ==================== AUTH ====================
export const authAPI = {
  login: async (email, password) => {
    return fetchAPI('/auth/login.php', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
};

// ==================== ADMIN STATS ====================
export const statsAPI = {
  getDashboardStats: async () => {
    return fetchAPI('/admin/stats.php');
  },
};

// ==================== MEMBERS ====================
export const membersAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/admin/members.php${queryString ? `?${queryString}` : ''}`);
  },
  
  getStats: async () => {
    return fetchAPI('/admin/stats.php?type=members');
  },
  
  updateStatus: async (id, status) => {
    return fetchAPI('/admin/members.php', {
      method: 'PUT',
      body: JSON.stringify({ id, status }),
    });
  },
  
  approve: async (id) => {
    return fetchAPI('/admin/members.php', {
      method: 'PUT',
      body: JSON.stringify({ id, action: 'approve' }),
    });
  },
  
  reject: async (id) => {
    return fetchAPI('/admin/members.php', {
      method: 'PUT',
      body: JSON.stringify({ id, action: 'reject' }),
    });
  },
};

// ==================== EVENTS ====================
export const eventsAPI = {
  getUpcoming: async () => {
    return fetchAPI('/admin/events.php?upcoming=true');
  },
  
  getAll: async () => {
    return fetchAPI('/admin/events.php');
  },
  
  getById: async (id) => {
    return fetchAPI(`/admin/events.php?id=${id}`);
  },
  
  create: async (eventData) => {
    return fetchAPI('/admin/events.php', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  },
  
  update: async (id, eventData) => {
    return fetchAPI('/admin/events.php', {
      method: 'PUT',
      body: JSON.stringify({ ...eventData, id }),
    });
  },
  
  delete: async (id) => {
    return fetchAPI(`/admin/events.php?id=${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== NEWS ====================
export const newsAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/admin/news.php${queryString ? `?${queryString}` : ''}`);
  },
  
  getPublished: async () => {
    return fetchAPI('/admin/news.php?status=published');
  },
  
  getDrafts: async () => {
    return fetchAPI('/admin/news.php?status=draft');
  },
  
  getById: async (id) => {
    return fetchAPI(`/admin/news.php?id=${id}`);
  },
  
  create: async (newsData) => {
    return fetchAPI('/admin/news.php', {
      method: 'POST',
      body: JSON.stringify(newsData),
    });
  },
  
  update: async (id, newsData) => {
    return fetchAPI('/admin/news.php', {
      method: 'PUT',
      body: JSON.stringify({ id, ...newsData }),
    });
  },
  
  toggleStatus: async (id) => {
    return fetchAPI('/admin/news.php', {
      method: 'PUT',
      body: JSON.stringify({ id, action: 'toggle_status' }),
    });
  },
  
  delete: async (id) => {
    return fetchAPI(`/admin/news.php?id=${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== TOOLBOX REQUESTS ====================
export const requestsAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/admin/requests.php${queryString ? `?${queryString}` : ''}`);
  },
  
  getPending: async () => {
    return fetchAPI('/admin/requests.php?status=pending');
  },
  
  updateStatus: async (id, status, priority) => {
    return fetchAPI('/admin/requests.php', {
      method: 'PUT',
      body: JSON.stringify({ id, status, priority }),
    });
  },
};

// ==================== FEED ====================
export const feedAPI = {
  getPosts: async () => {
    return fetchAPI('/posts.php');
  },
  
  createPost: async (postData) => {
    return fetchAPI('/posts.php', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  },
  
  likePost: async (postId) => {
    return fetchAPI('/posts.php', {
      method: 'PUT',
      body: JSON.stringify({ action: 'like', post_id: postId }),
    });
  },
};

// ==================== POINTS ====================
export const pointsAPI = {
  getBalance: async () => {
    return fetchAPI('/points.php?action=balance');
  },
  
  getHistory: async () => {
    return fetchAPI('/points.php?action=history');
  },
};

// ==================== TOOLBOX ====================
export const toolboxAPI = {
  getServices: async () => {
    return fetchAPI('/member-toolbox.php');
  },
  
  applyAsProvider: async (data) => {
    return fetchAPI('/providers.php?action=apply', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  
  requestService: async (data) => {
    return fetchAPI('/providers.php', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// ==================== MESSAGES ====================
export const messagesAPI = {
  getInbox: async () => {
    return fetchAPI('/messages.php?type=inbox');
  },
  
  getSent: async () => {
    return fetchAPI('/messages.php?type=sent');
  },
  
  sendMessage: async (data) => {
    return fetchAPI('/messages.php', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// ==================== FILES ====================
export const filesAPI = {
  upload: async (file, options = {}) => {
    const { category = 'general', subfolder = '', userId = '' } = options;
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);
    formData.append('subfolder', subfolder);
    formData.append('user_id', userId);
    
    const token = localStorage.getItem('ea_token');
    const headers = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${API_BASE_URL}/upload.php`, {
      method: 'POST',
      headers,
      body: formData,
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Error uploading file');
    
    return data;
  },

  uploadMultiple: async (files, options = {}) => {
    const { category = 'general', subfolder = '', userId = '' } = options;
    
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('files[]', files[i]);
    }
    formData.append('category', category);
    formData.append('subfolder', subfolder);
    formData.append('user_id', userId);
    
    const token = localStorage.getItem('ea_token');
    const headers = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${API_BASE_URL}/upload.php`, {
      method: 'POST',
      headers,
      body: formData,
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Error uploading files');
    
    return data;
  },

  delete: async (path) => {
    return fetchAPI('/upload.php', {
      method: 'DELETE',
      body: JSON.stringify({ path }),
    });
  }
};

// ==================== ADMIN ====================
export const adminAPI = {
  getStats: async () => {
    return fetchAPI('/admin/stats.php');
  },
  
  getRecentMembers: async () => {
    return fetchAPI('/admin/members.php?recent=true');
  },
  
  getRecentRequests: async () => {
    return fetchAPI('/admin/requests.php?recent=true');
  },
};

// ==================== MEMBER ====================
export const memberAPI = {
  getDashboardStats: async () => {
    return fetchAPI('/profile.php?action=stats');
  },
};

// ==================== POSTS (New Feed System) ====================
export const postsAPI = {
  getFeed: async (page = 1, limit = 10) => {
    return fetchAPI(`/posts.php?page=${page}&limit=${limit}`);
  },
  
  getPost: async (postId) => {
    return fetchAPI(`/posts.php?id=${postId}`);
  },
  
  createPost: async (data) => {
    return fetchAPI('/posts.php', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  
  deletePost: async (postId) => {
    return fetchAPI(`/posts.php?id=${postId}`, {
      method: 'DELETE',
    });
  },
  
  likePost: async (postId) => {
    return fetchAPI('/posts.php', {
      method: 'PUT',
      body: JSON.stringify({ action: 'like', post_id: postId }),
    });
  },
  
  getComments: async (postId) => {
    return fetchAPI(`/posts.php?action=comments&id=${postId}`);
  },
  
  addComment: async (postId, content, parentId = null) => {
    return fetchAPI('/posts.php?action=comment', {
      method: 'POST',
      body: JSON.stringify({ post_id: postId, content, parent_id: parentId }),
    });
  },
};

// ==================== PROFILE ====================
export const profileAPI = {
  getMyProfile: async () => {
    return fetchAPI('/profile.php?action=me');
  },
  
  getProfile: async (userId) => {
    return fetchAPI(`/profile.php?id=${userId}`);
  },
  
  updateProfile: async (data) => {
    return fetchAPI('/profile.php', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  
  updateAvatar: async (url) => {
    return fetchAPI('/profile.php?action=avatar', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  },
  
  updateCover: async (url) => {
    return fetchAPI('/profile.php?action=cover', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  },
  
  updateSkills: async (skills) => {
    return fetchAPI('/profile.php?action=skills', {
      method: 'POST',
      body: JSON.stringify({ skills }),
    });
  },
  
  getUserPosts: async (userId, page = 1) => {
    return fetchAPI(`/profile.php?action=user_posts&id=${userId}&page=${page}`);
  },
};

// ==================== REFERRALS ====================
export const referralsAPI = {
  getMyReferrals: async () => {
    return fetchAPI('/referrals.php');
  },
  
  getReferralNetwork: async () => {
    return fetchAPI('/referrals.php?action=network');
  },
  
  sendReferral: async (data) => {
    return fetchAPI('/referrals.php', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

// ==================== CONNECTIONS ====================
export const connectionsAPI = {
  getConnections: async (userId = null) => {
    return fetchAPI(userId ? `/connections.php?user_id=${userId}` : '/connections.php');
  },
  
  getPendingRequests: async () => {
    return fetchAPI('/connections.php?status=pending');
  },
  
  getSuggestions: async () => {
    return fetchAPI('/connections.php?action=suggestions');
  },
  
  sendRequest: async (userId) => {
    return fetchAPI('/connections.php', {
      method: 'POST',
      body: JSON.stringify({ user_id: userId }),
    });
  },
  
  respondToRequest: async (connectionId, action) => {
    return fetchAPI('/connections.php', {
      method: 'PUT',
      body: JSON.stringify({ connection_id: connectionId, action }),
    });
  },
  
  removeConnection: async (userId) => {
    return fetchAPI('/connections.php', {
      method: 'DELETE',
      body: JSON.stringify({ user_id: userId }),
    });
  },
};

// ==================== NOTIFICATIONS ====================
export const notificationsAPI = {
  getNotifications: async (page = 1) => {
    return fetchAPI(`/notifications/unread.php?page=${page}`);
  },
  
  getUnreadCount: async () => {
    return fetchAPI('/notifications/unread.php');
  },
  
  markAsRead: async (notificationId = null) => {
    return fetchAPI('/notifications/unread.php', {
      method: 'PUT',
      body: JSON.stringify({ id: notificationId }),
    });
  },
  
  deleteNotification: async (notificationId) => {
    return fetchAPI(`/notifications/unread.php?id=${notificationId}`, {
      method: 'DELETE',
    });
  },
};

// ==================== TOOLBOX PROVIDERS ====================
export const providersAPI = {
  getProviders: async (category = null) => {
    return fetchAPI(category ? `/providers.php?category=${category}` : '/providers.php');
  },
  
  getProviderDetails: async (providerId) => {
    return fetchAPI(`/providers.php?id=${providerId}`);
  },
  
  getMyRequests: async () => {
    return fetchAPI('/providers.php?action=requests');
  },
  
  requestService: async (data) => {
    return fetchAPI('/providers.php', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  
  updateRequestStatus: async (requestId, status) => {
    return fetchAPI('/providers.php?action=status', {
      method: 'PUT',
      body: JSON.stringify({ id: requestId, status }),
    });
  },
  
  rateService: async (requestId, rating, review) => {
    return fetchAPI('/providers.php?action=rate', {
      method: 'POST',
      body: JSON.stringify({ id: requestId, rating, review }),
    });
  },
  
  verifyProvider: async (userId, data) => {
    return fetchAPI('/providers.php?action=verify', {
      method: 'POST',
      body: JSON.stringify({ user_id: userId, ...data }),
    });
  },
};

export default {
  auth: authAPI,
  stats: statsAPI,
  admin: adminAPI,
  member: memberAPI,
  members: membersAPI,
  events: eventsAPI,
  news: newsAPI,
  requests: requestsAPI,
  feed: feedAPI,
  posts: postsAPI,
  profile: profileAPI,
  referrals: referralsAPI,
  connections: connectionsAPI,
  notifications: notificationsAPI,
  providers: providersAPI,
  points: pointsAPI,
  toolbox: toolboxAPI,
  messages: messagesAPI,
  files: filesAPI,
};
