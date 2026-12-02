import { useContext } from "react";
import AuthContext from "../../../Context/AuthContext";
import "../../../Root.css";
import "../Styles/UserMenu.css";
import { FiSettings, FiPackage, FiLogOut } from "react-icons/fi";
import {Link} from "react-router-dom"
function UserMenu() {
  const { user, setUser } = useContext(AuthContext);

  const logout = async () => {
    const response = await fetch("http://localhost:5182/api/auth/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });
    if (response.ok) {
      setUser(null);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="user-menu">
      <div className="user-menu-drap">
        <h3>{user.name}</h3>
        <p>{user.email}</p>
        <hr />
        <div className="buttons">
          <span>
            <FiSettings />
          </span>
          <Link to="/edit/profile"> Edit Profile</Link>
        </div>
        <div className="buttons">
          <span>
            <FiPackage />
          </span>
          <Link to="/orders"> My Orders</Link>
        </div>

        <div className="buttons">
          <span>
            <FiLogOut className="logout"/>
          </span>
          <span onClick={logout} className="logout"> Logout</span>
        </div>
      </div>
    </div>
  );
}

export default UserMenu;
