import { Navigate, Outlet, type RouteObject } from "react-router"
import Layout from "@/pages/shared/layout"
import { NotFound } from "@/pages/shared/not-found"
import { Unauthorized } from "@/pages/shared/unauthorized"
import { ProtectedRoute } from "./protected-route"
import ProfileSettings from "@/pages/shared/profile-settings"

// ***AUTH***
import Login from "@/pages/auth/login"
import ForgotPassword from "@/pages/auth/forgot-password"

// ***ADMIN***
import AdminDashboard from "@/pages/admin/admin-dashboard"
import Reports from "@/pages/admin/reports"
import Exits from "@/pages/admin/exits"
import ExitHistory from "@/pages/admin/exits/exit-history"
import PolicyDocuments from "@/pages/admin/exits/policies-documents"
import JobApplications from "@/pages/admin/applications/job-applications"
import NewApplications from "@/pages/admin/applications/job-applications/new-application"
import Dashboard from "@/pages/admin/applications/dashboard"
import Documents from "@/pages/admin/applications/documents"
import CaseStudy from "@/pages/admin/applications/case-study"
import Assessments from "@/pages/admin/applications/assessments"
import Settings from "@/pages/admin/applications/settings"
import NewInterviews from "@/pages/admin/applications/interviews/new-interviews"
import Interviews from "@/pages/admin/applications/interviews"
import CompletedInterviews from "@/pages/admin/applications/interviews/completed-interviews"
import JobOpening from "@/pages/admin/applications/job-applications/job-opening"
import NewCaseStudy from "@/pages/admin/applications/case-study/new-case-study"
import NewDocument from "@/pages/admin/applications/documents/create-documents/index"
import NewAssessment from "@/pages/admin/applications/assessments/new-assessment"
import PerformanceManagement from "@/pages/admin/performance"
import EmployeePerformance from '@/pages/admin/performance/employee-performance'
import DepartmentDetails from "@/pages/admin/performance/department"
import EmployeesDB from "@/pages/admin/employees/all-employees"
import EmployeeDetails from "@/pages/admin/employees/details"
import PendingOnboarding from "@/pages/admin/employees/pending-onboarding"
import OngoingOnboarding from "@/pages/admin/employees/ongoing-onboarding"
import Leave from "@/pages/admin/leave"
import LeavePolicies from "@/pages/admin/leave/leave-policies"
import LeavePolicyForm from "@/pages/admin/leave/leave-policies/leave-policy-form"

// ***USER***
import UserDashboard from "@/pages/user/user-dashboard"
import LeaveManagement from "@/pages/user/my-hr/leave-management"
import OKR from "@/pages/user/performance/okr"
import DepartmentPerformance from "@/pages/user/performance/dept-performance/dept-performance"
import Appraisal from "@/pages/user/performance/appraisal"
import CreateOkr from "@/pages/user/performance/okr/create-okr"
import Objective from "@/pages/user/performance/okr/objective"
import DepartmentDocuments from "@/pages/user/documents/company-docs"
import CompanyPolicies from "@/pages/user/documents/company-policies"
import PersonalDocuments from "@/pages/user/documents/personal-docs"
import SOPLibrary from "@/pages/user/documents/sop-library"
import Payslips from "@/pages/user/my-hr/payslips"
import Benefits from "@/pages/user/my-hr/benefits"
import Holidays from "@/pages/user/my-hr/holidays"
import ATS from "@/pages/user/my-hr/ats"
import RequestHire from "@/pages/user/my-hr/ats/request-hire"
import Approvals from "@/pages/user/my-hr/approvals"
import CompanyDetails from "@/pages/user/company/details"
import CompanyComms from "@/pages/user/company/comms"
import CompanyEmployees from "@/pages/user/company/employees"

// ***GUEST***
import Onboarding from "@/pages/onboarding"
import EmployeePerformanceDetails from "@/pages/user/performance/dept-performance/employee-performance"


const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to='/auth/login' replace /> },
      { path: 'profile-settings', element: <ProfileSettings /> },
      {
        path: 'admin',
        element: <ProtectedRoute allowedRoles={['admin']} />,
        children: [
          { path: "dashboard", element: <AdminDashboard /> },
          {
            path: "applications",
            children: [
              { index: true, element: <Dashboard /> },
              { path: 'new', element: <NewApplications /> },
              {
                path: 'jobs', children: [
                  { index: true, element: <JobApplications /> },
                  { path: 'openings', element: <JobOpening /> }
                ]
              },
              {
                path: 'interviews',
                children:
                  [
                    { index: true, element: <Interviews /> },
                    { path: "new", element: <NewInterviews /> },
                    { path: 'completed', element: <CompletedInterviews /> }
                  ]
              },
              {
                path: 'documents', children: [
                  { index: true, element: <Documents /> },
                  { path: 'new', element: <NewDocument /> }]
              },
              {
                path: 'case-study', children:
                  [
                    { index: true, element: <CaseStudy /> },
                    { path: 'new', element: <NewCaseStudy /> }
                  ]
              },
              {
                path: 'assessments', children: [
                  { index: true, element: <Assessments /> },
                  { path: 'new', element: <NewAssessment /> },]
              },
              { path: 'settings', element: <Settings /> },
            ],
          },
          {
            path: "employees",
            children: [
              { index: true, element: <Navigate to='/admin/employees/all' replace /> },
              { path: "all", element: <EmployeesDB /> },
              { path: ":id", element: <EmployeeDetails /> },
              { path: "pending-onboarding", element: <PendingOnboarding /> },
              { path: "ongoing-onboarding", element: <OngoingOnboarding /> },
            ]
          },
          {
            path: 'performance',
            children: [
              { index: true, element: <PerformanceManagement /> },
              { path: 'department/:id', element: <DepartmentDetails /> },
              { path: 'department/employee', element: <EmployeePerformance /> },
            ]
          },
          {
            path: 'leave', children:
              [
                { index: true, element: <Leave /> },
                {
                  path: 'leave-policies',
                  children: [
                    { index: true, element: <LeavePolicies /> },
                    { path: ':id', element: <LeavePolicyForm /> }
                  ]
                },
              ]
          },
          {
            path: 'exits',
            children: [
              { index: true, element: <Exits /> },
              { path: 'exit-history', element: <ExitHistory /> },
              { path: 'policies-and-documents', element: <PolicyDocuments /> }
            ]
          },
          { path: 'reports', element: <Reports /> },
        ],
      },

      {
        path: 'user',
        // element: <ProtectedRoute allowedRoles={['user']} />,
        children: [
          { path: 'dashboard', element: <UserDashboard /> },
          {
            path: 'my-hr',
            children: [
              { index: true, element: <Navigate to='leave-management' replace /> },
              { path: 'leave-management', element: <LeaveManagement /> },
              { path: 'payslips', element: <Payslips /> },
              { path: 'benefits', element: <Benefits /> },
              { path: 'holidays', element: <Holidays /> },
              {
                path: 'ats',
                children: [
                  { index: true, element: <ATS /> },
                  { path: 'request-hire', element: <RequestHire /> }
                ]
              },
              { path: 'approvals', element: <Approvals /> },
            ]
          },
          {
            path: 'performance',
            children: [
              { index: true, element: <Navigate to='/user/performance/okr' replace /> },
              {
                path: 'okr',
                children: [
                  { index: true, element: <OKR /> },
                  { path: 'new', element: <CreateOkr /> },
                  { path: 'objective', element: <Objective /> },
                ]
              },
              {
                path: 'department',
                children: [
                  { index: true, element: <DepartmentPerformance /> },
                  { path: ':id', element: <EmployeePerformanceDetails /> },
                ]
              },
              { path: 'appraisal', element: <Appraisal /> },
            ]
          },
          {
            path: 'documents',
            children: [
              { index: true, element: <Navigate to='/user/documents/personal-documents' replace /> },
              { path: 'personal-documents', element: <PersonalDocuments /> },
              { path: 'company-documents', element: <DepartmentDocuments /> },
              { path: 'sop-library', element: <SOPLibrary /> },
              { path: 'company-policies', element: <CompanyPolicies /> },
            ]
          },
          {
            path: 'company',
            children: [
              { index: true, element: <Navigate to='/user/company/details' replace /> },
              { path: 'details', element: <CompanyDetails /> },
              { path: 'employees', element: <CompanyEmployees /> },
              { path: 'communications', element: <CompanyComms /> },
            ]
          }
        ]
      },
    ],
  },

  {
    path: '/auth',
    element: <Outlet />,
    children: [
      { index: true, element: <Navigate to='/auth/login' replace /> },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'forgot-password',
        element: <ForgotPassword />,
      },
    ],
  },
  {
    path: '/onboarding',
    // element: <ProtectedRoute allowedRoles={['guest']} />,
    children: [
      { index: true, element: <Navigate to='/onboarding/login' replace /> },
      { path: 'login', element: <Login /> },
      { path: 'start', element: <Onboarding /> },
    ],
  },
  { path: '*', element: <NotFound /> },
  { path: '/unauthorized', element: <Unauthorized /> },
];

export default routes;