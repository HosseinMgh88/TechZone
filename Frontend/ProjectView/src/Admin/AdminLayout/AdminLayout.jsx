import { useState } from "react";
import AdminHeader from "./AdminHeader";
import AdminSideBar from "./AdminSidebar";
import { Outlet } from "react-router-dom";
function AdminLayout() {
    const [opensSidebar, setOpensSidebar] = useState(false)

    const openMenu = () => {
        setOpensSidebar(true)
    }
    const closeMenu = () => {
        setOpensSidebar(false)
    }
    return (
        <>
        <AdminHeader openMenu={openMenu}/>
        <AdminSideBar opensSidebar={opensSidebar} closeMenu={closeMenu}/>
        <Outlet/>
        </>
    )
}
export default AdminLayout