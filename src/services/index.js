import api from './api';

export const authService = {
  /** Login with email and password */
  login: (credentials) => api.post('/auth/login', credentials),

  /** Register new user */
  register: (data) => api.post('/auth/register', data),

  /** Request password reset email */
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),

  /** Reset password using token */
  resetPassword: (data) => api.post('/auth/reset-password', data),

  /** Get current authenticated user profile */
  getMe: () => api.get('/auth/me'),

  /** Refresh access token */
  refresh: (refreshToken) => api.post('/auth/refresh', { refreshToken }),

  /** Logout (invalidate server session if needed) */
  logout: () => api.post('/auth/logout'),
};

export const postService = {
  getPosts:   (params) => api.get('/posts', { params }),
  getPost:    (id)     => api.get(`/posts/${id}`),
  createPost: (data)   => api.post('/posts', data),
  updatePost: (id, data) => api.put(`/posts/${id}`, data),
  deletePost: (id)     => api.delete(`/posts/${id}`),
  likePost:   (id)     => api.post(`/posts/${id}/like`),
  bookmarkPost: (id)   => api.post(`/posts/${id}/bookmark`),
  getComments: (id)    => api.get(`/posts/${id}/comments`),
  addComment: (id, data) => api.post(`/posts/${id}/comments`, data),
};

export const userService = {
  getProfile:     (id)   => api.get(`/users/${id}`),
  updateProfile:  (data) => api.put('/users/me', data),
  uploadAvatar:   (formData) => api.post('/users/me/avatar', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  followUser:     (id)   => api.post(`/users/${id}/follow`),
  unfollowUser:   (id)   => api.delete(`/users/${id}/follow`),
  getSavedPosts:  ()     => api.get('/users/me/saved'),
};

export const communityService = {
  getCommunities: (params) => api.get('/communities', { params }),
  getCommunity:   (id)     => api.get(`/communities/${id}`),
  createCommunity: (data)  => api.post('/communities', data),
  updateCommunity: (id, data) => api.put(`/communities/${id}`, data),
  joinCommunity:  (id)     => api.post(`/communities/${id}/join`),
  leaveCommunity: (id)     => api.delete(`/communities/${id}/join`),
  getMembers:     (id)     => api.get(`/communities/${id}/members`),
  approveMember:  (cid, uid) => api.post(`/communities/${cid}/members/${uid}/approve`),
  removeMember:   (cid, uid) => api.delete(`/communities/${cid}/members/${uid}`),
};

export const notificationService = {
  getNotifications: () => api.get('/notifications'),
  markRead:         (id) => api.patch(`/notifications/${id}/read`),
  markAllRead:      () => api.patch('/notifications/read-all'),
};

export const chatService = {
  getConversations: () => api.get('/messages/conversations'),
  getMessages:      (convId) => api.get(`/messages/${convId}`),
  sendMessage:      (data) => api.post('/messages', data),
};

export const adminService = {
  getStats:       () => api.get('/admin/stats'),
  getUsers:       (params) => api.get('/admin/users', { params }),
  banUser:        (id) => api.patch(`/admin/users/${id}/ban`),
  getReports:     (params) => api.get('/admin/reports', { params }),
  resolveReport:  (id, data) => api.patch(`/admin/reports/${id}`, data),
  getAnalytics:   () => api.get('/admin/analytics'),
};

export const aiService = {
  summarizePost:  (postId) => api.get(`/ai/summarize/${postId}`),
  getSuggestions: () => api.get('/ai/suggestions'),
  chatAssist:     (message) => api.post('/ai/chat', { message }),
};
