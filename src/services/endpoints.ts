const endpoints = {
  getUsersMetrics: '/users/dashboard',
  getAllUsers: '/users',
  disableUser: (id: string) => `/users/${id}/disable`,
  userSessions: (id: string) => `/users/${id}/sessions`,
};

export default endpoints;