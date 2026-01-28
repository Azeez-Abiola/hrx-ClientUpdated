export interface UserLoginResponse {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  homeAddress?: string;
  sex?: string;
  age?: number | string;
  dateOfBirth?: string;
  nationality?: string;
  stateOfOrigin?: string;
  phone?: string;
  height?: number;
  weight?: number;
}

export interface UsersMetricsResponse {
  userCount: number;
  genderRatio: {
    ratio: string | number;
    model: string;
  };
  employeeOfTheMonth: number;
}

export interface UsersListResponse {
  total: number;
  limit: number;
  offset: number;
  pageCount: number;
  results: User[];
}

export interface User {
  _id: string;
  profilePhotoUrl: string;
  firstName: string;
  lastName: string;
  department: Department;
  role: string;
  email: string;
  phone: string;
  isActive: boolean;
  employeeId: string;
  userStatus: string;
  homeAddress: string;
  sex: string;
  age: number | string;
  dateOfBirth: string;
  nationality: string;
  stateOfOrigin: string;
  socialLinks: string[];
  createdAt: string;
}

export interface UserSessionsResponse {
  total: number;
  limit: number;
  offset: number;
  pageCount: number;
  results: UserSession[];
}

export interface UserSession {
  _id: string;
  user: User;
  ipAddress: string;
  location: string;
  deviceName: string;
  userAgent: string;
  isActive: boolean;
  loginAt: string;
  createdAt: string;
}

export interface PerformanceMetrics {
  okrCompletionRate: number;
}

export interface Departments {
  total: number;
  limit: number;
  offset: number;
  pageCount: number;
  results: Department[];
}

export interface Department {
  _id: string;
  name: string;
  description: string;
}

export interface Handover {
  checklist: string;
  timeline: string;
  department: string;
  assignee: Applicant | Employee;
  status: 'in-progress' | 'done';
}

export interface Staff {
  avatar: string;
  label: string;
  value: string;
  email: string;
  phone: string;
}

export interface Card {
  icon: string;
  title: string;
  number: string;
  images: string;
}

export type Column<T = any> = {
  header: string | (() => React.ReactNode);
  accessorKey?: keyof T;
  cell?: (row: T) => React.ReactNode;
};

export type Columns = Column[];

export type Applicant = {
  id: number;
  image: string;
  name: string;
  value: string;
  email: string;
  role: string;
  recruiter: string;
  duration: string;
  startDate: string;
  dueDate: string;
  caseStudy: string;
  phoneNumber: string;
  status: string;
  gender: string;
  age: number;
  qualification: string;
  resume: string;
  experience: string;
  position: string;
  requiredSkills: string;
  rating: number;
  comments: string;
  sum: number;
};

export type Employee = {
  id: number;
  image: string;
  name: string;
  email: string;
  role: string;
  phoneNumber: string;
  department: string;
  position: string;
  joined: string;
  exited: string;
  workStatus: string;
};

export type Leave = {
  employee: Applicant | Employee;
  handover: Applicant | Employee;
  leaveType: string;
  duration: string;
  startDate: string;
  returnDate: string;
  hrApproval: string;
};

export type LeaveType = {
  id: number;
  label: string;
  description: string;
  accrual: string;
  splitable: string;
  visibleToEmployees: string;
  hasAnyAllowance: string;
};

export interface Card {
  icon: string;
  title: string;
  number: string;
  images: string;
}

export interface FileTypes {
  name: string;
  type: string;
  size: string;
  dateCreated: string;
  lastUpdated: string;
  createdBy: Applicant | Employee;
}

export type StepProps = {
  goNext?: () => void;
  goBack?: () => void;
};

export interface LeaveHistories {
  id: number;
  reliefOfficer: Applicant | Employee;
  leaveType: string;
  daysOff: number;
  startDate: string;
  endDate: string;
}

export interface PaySlipFiles {
  name: string;
  description: string;
  billingDate: string;
  status: 'pending' | 'paid';
  amount: string;
}

export interface Roles {
  position: string;
  description: string;
  experienceLevel: string;
  qualifications: string;
  vacancies: number;
  budget: string;
  duration: string;
}

export interface KeyResults {
  keyResults: string;
  description: string;
  weight: number;
  status?: 'done' | 'on-going' | 'not-started';
}

export interface EmployeePerformace {
  employee: Applicant | Employee;
  objectives: number;
  opened: number;
  closed: number;
  slaBreach: number;
  progressRate: number;
}
