import { Outlet,useLocation } from "react-router"
import { useEffect } from "react";

function Layout (){
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [pathname]);
    return(
        <>
        <Outlet />
        </>
    )

}

export default Layout