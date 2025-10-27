export interface UserLogin {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string
}

export interface UsersMetricsResponse {
  userCount: number;
  genderRatio: {
    ratio: string | number;
    model: string;
  }
  employeeOfTheMonth: number;
}

export interface UsersListResponse {
  total: number;
  limit: number;
  offset: number;
  pageCount: number;
  results: UsersList[]
}

export interface UsersList {
  _id: string;
  firstName: string;
  lastName: string;
  role: string;
  email: string;
  phone: string;
  isActive: boolean;
  employeeId: string;
  userStatus: string;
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
  phoneNumber: string;
  department: string;
  position: string;
  joined: string;
  workStatus: string;
};

export interface Card {
  icon: string;
  title: string;
  number: string;
  images: string;
}
