import { Navigate, Outlet, type RouteObject } from "react-router"
import Applications from "@/pages/admin/applications"
import Employees from "@/pages/admin/employees"
import Performance from "@/pages/admin/performance"
import Leave from "@/pages/admin/leave"
import Exits from "@/pages/admin/exits"
import Reports from "@/pages/admin/reports"
import { NotFound } from "@/pages/not-found"
import Login from "@/pages/auth/login"
import ForgotPassword from "@/pages/auth/forgot-password"
import AdminDashboard from "@/pages/admin/admin-dashboard"
import Layout from "@/pages/layout"
import NewApplications from "@/pages/admin/applications/new-applications"

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/auth/login" replace /> },
      {
        path: "admin",
        children: [
          { path: "dashboard", element: <AdminDashboard /> },
          {
            path: "job-applications", element: <Applications />, children: [
              { path: 'new-application', element: <NewApplications /> }
            ]
          },
          { path: "employees", element: <Employees /> },
          { path: "performance", element: <Performance /> },
          { path: "leave", element: <Leave /> },
          { path: "exits", element: <Exits /> },
          { path: "reports", element: <Reports /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "/auth",
    element: <Outlet />,
    children: [
      { index: true, element: <Navigate to="/auth/login" replace /> },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "forgot-password",
        element: <ForgotPassword />,
      },
    ]
  },
  { path: "*", element: <NotFound /> },
]

export default routes;