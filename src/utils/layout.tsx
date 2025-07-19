import { Outlet,useLocation } from "react-router"
import { useEffect } from "react";
import Navbar from "@/components/common/navbar";
import { Footer } from "@/components/common/footer";

function Layout (){
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [pathname]);
    return(
        <>
        <Navbar/>
            <Outlet />
        <Footer/>
        </>
    )

}

export default Layout