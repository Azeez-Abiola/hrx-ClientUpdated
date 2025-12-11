const endpoints = {
  // ***ADMIN***
  getUsersMetrics: '/users/dashboard',
  getAllUsers: '/users',
  disableUser: (id: string) => `/users/${id}/disable`,
  userSessions: (id: string) => `/users/${id}/sessions`,
  getDepartments: '/department',
  createDepartment: '/department',
  getPerformanceMetrics: '/performance/dashboard'

  // ***EMPLOYEE***


  // ***GUEST***

};

export default endpoints;