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
  profilePicture: string;
  name: string;
  email: string;
  phoneNumber: string;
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
  image: string;
  name: string;
  email: string;
  role: string;
  recruiter: string;
  duration: string;
  dueDate: string;
  caseStudy: string;
  phoneNumber: string;
  status: string;
  gender: string;
  age: number;
  qualification: string;
  resume: string;
};

export type Employee = {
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
