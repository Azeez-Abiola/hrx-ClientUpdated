export interface UserLogin {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string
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
