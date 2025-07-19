import type { RouteObject } from "react-router";
import Layout from "../utils/layout";
import Home from "@/pages/home";
import Applications from "@/pages/admin/applications";
import Employees from "@/pages/admin/employees";
import Performance from "@/pages/admin/performance";
import Leave from "@/pages/admin/leave";
import Exits from "@/pages/admin/exits";
import Reports from "@/pages/admin/reports";

const routes: RouteObject[]=[
    {
        path:'/',
        element: <Layout />,
        children:[
            { index: true, element: <Home /> },
            { 
                path: 'admin', 
                children: [
                    { path: 'job-applications', element: <Applications/> },
                    { path: 'employees', element: <Employees/>},
                    { path: 'performance', element: <Performance/>},
                    { path: 'leave', element: <Leave/>},
                    { path: 'exits', element: <Exits/>},
                    { path: 'reports', element: <Reports/>},
                ]
            }
        ]
    }
]

export default routes;