import type { RouteObject } from "react-router";
import Layout from "./layout";
import Home from "@/pages/home";
import PaginationList from "@/components/common/pagination-list";

const routes: RouteObject[]=[
    {
        path:'/',
        element: <Layout />,
        children:[
            {index:true, element:<Home />},
            {path: 'pagination-list', element:<PaginationList />}
        ]
    }
]

export default routes;