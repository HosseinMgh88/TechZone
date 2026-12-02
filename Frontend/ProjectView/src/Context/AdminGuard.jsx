import { Navigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../Context/AuthContext";

function AdminGuard({ children }) {
    const { user } = useContext(AuthContext);

    if (user === null) {
        return <div>Loading...</div>;
    }

    const isAdmin = user.roles?.includes("Admin");

    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default AdminGuard;