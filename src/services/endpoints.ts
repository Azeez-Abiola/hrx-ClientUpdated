const endpoints = {
  getUsersMetrics: '/users/dashboard',
  getAllUsers: '/users',
  disableUser: (id: string) => `/users/${id}/disable`
};

export default endpoints;