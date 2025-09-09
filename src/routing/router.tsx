import type { RouteObject } from "react-router"
import Layout from "../pages/layout"
import Applications from "@/pages/admin/applications"
import Employees from "@/pages/admin/employees"
import Performance from "@/pages/admin/performance"
import Leave from "@/pages/admin/leave"
import Exits from "@/pages/admin/exits"
import Reports from "@/pages/admin/reports"
import { NotFound } from "@/pages/not-found"
import { Login } from "@/pages/auth/login"
import Home from "@/pages/home"

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Login /> },
      {
        path: "admin",
        children: [
          { path: "dashboard", element: <Home /> },
          { path: "job-applications", element: <Applications /> },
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
]

export default routes
