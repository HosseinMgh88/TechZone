import { NavLink } from "react-router-dom";
import { FiGrid,
    FiBox,
    FiLayers,
    FiShoppingBag,
    FiUsers,
    FiSettings,
    FiX
 } from "react-icons/fi";

 import "../Styles/AdminSidebar.css"

 function AdminSideBar({opensSidebar, closeMenu}) {

const logo = "TechZone Admin"

const links = [
    {
        name: "Dashboard",
        linkTo: "/admin/",
        icon: <FiGrid/>
    },
    {
        name :"Products",
        linkTo: "/admin/products",
        icon : <FiBox/>
    },
    {
        name: "Categories",
        linkTo: "/admin/categories",
        icon: <FiLayers/>
    },
    {
        name: "Orders",
        linkTo: "/admin/orders",
        icon: <FiShoppingBag/>
    },
    {
        name: "Users",
        linkTo: "/admin/users",
        icon: <FiUsers/>
    },
    {
        name : "Settings",
        linkTo: "/admin/settings",
        icon : <FiSettings/>
    }
]

return (
    <aside className={`admin-sidebar ${opensSidebar ? "active" : ""}`}>
        <span className="close-menu" onClick={closeMenu}><FiX/></span>
        <div className="admin-logo">
            <span>{logo}</span>
        </div>
        <ul className="links">
            {links.map((link, i) => (
                <li key={i}>
                    <span>{link.icon}</span>
                    <NavLink to={link.linkTo}>{link.name}</NavLink>
                </li>
            ))}
        </ul>
    </aside>
)

}
export default AdminSideBar