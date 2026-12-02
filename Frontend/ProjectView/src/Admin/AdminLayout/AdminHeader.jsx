import { FiMenu, FiBell, FiUser } from "react-icons/fi";
import "../Styles/AdminHeader.css"
function AdminHeader({openMenu}) {
    return (
        <header className="admin-header">
            <div className="sidebar-icon">
                <span onClick={openMenu}><FiMenu/></span>
                <span>Admin Panel</span>
            </div>
            <div className="user-notif-icons">
                <span><FiBell/></span>
                <span><FiUser/></span>
                <span>Admin</span>
            </div>
        </header>
    )
}
export default AdminHeader
