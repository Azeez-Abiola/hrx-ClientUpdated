const endpoints = {
  // ***ADMIN***
  getUsersMetrics: '/users/dashboard',
  getAllUsers: '/users',
  disableUser: (id: string) => `/users/${id}/disable`,
  userSessions: (id: string) => `/users/${id}/sessions`,
  getDepartments: '/department',
  createDepartment: '/department',
  getPerformanceMetrics: '/performance/dashboard',

  // ***EMPLOYEE***


  // ***ONBOARDING/GUEST***
  uploadBiodata: '/users/biodata',
  signDataConsent: '/users/data-consent',
  uploadBankingInfo: '/users/banking-information',
  uploadEmergencyContact: '/users/emergency-contact',
  signMedicalConsent: '/users/medical-consent',
  uploadInsuranceData: '/users/insurance-data',
};

export default endpoints;