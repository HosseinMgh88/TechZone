/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { FiEye } from "react-icons/fi";
import { Link } from "react-router-dom";
import "../../Styles/AdminUsers.css";

const API_URL = "http://localhost:5182/api/users";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [search2, setSearch2] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatingUserId, setUpdatingUserId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch2(search.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Get users from backend
  const getUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams();

      if (search2) {
        params.append("search", search2);
      }

      const query = params.toString();
      const url = `${API_URL}/admin-users${query ? `?${query}` : ""}`;

      const response = await fetch(url, {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to load users.");
      }

      const data = await response.json();
      setUsers(data);
    } catch (err) {
      console.error("Get users error:", err);
      setError("Could not load users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, [search2]);

  // Update a user's role
  const handleRoleChange = async (userId, newRole) => {
    const user = users.find((item) => item.id === userId);
    const currentRole = user?.roles?.[0];

    if (!user || !newRole || newRole === currentRole) {
      return;
    }

    setUpdatingUserId(userId);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/admin-user-role/${userId}`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          role: newRole,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || "Failed to update user role.");
      }

      // Update the table only after backend confirms success
      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item.id === userId ? { ...item, roles: [newRole] } : item,
        ),
      );

      setSuccess(
        data?.message || `Role updated successfully for ${user.name}.`,
      );
    } catch (err) {
      console.error("Update role error:", err);
      setError(err.message || "Could not update the user's role.");
    } finally {
      setUpdatingUserId(null);
    }
  };

  return (
    <section className="admin-users">
      <div className="section-heading">
        <h2>Users</h2>
        <p>Manage and view registered users</p>
        <hr className="line" />
      </div>

      <div className="users-search">
        <input
          type="search"
          value={search}
          placeholder="Search users..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && (
        <p className="users-message users-error" role="alert">
          {error}
        </p>
      )}

      {success && (
        <p className="users-message users-success" role="status">
          {success}
        </p>
      )}

      {loading && (
        <div className="loading-box">
          <div className="loading-circle">
            <span />
            <span />
            <span />
          </div>
          <h2>Loading Users...</h2>
        </div>
      )}

      {!loading && users.length > 0 && (
        <div className="users-table">
          <div className="users-table-header">
            <span>Id</span>
            <span>Name</span>
            <span>Email</span>
            <span>Orders</span>
            <span>Current Role</span>
            <span>Change Role</span>
            <span>Action</span>
          </div>
          <div className="users-table-content">
            {users.map((user) => {
              const currentRole = user.roles?.[0] || "User";
              const isUpdating = updatingUserId === user.id;

              return (
                <div className="admin-user" key={user.id}>
                  <span>#{user.id}</span>
                  <span>{user.name}</span>
                  <span>{user.email}</span>
                  <span>{user.ordersCount}</span>

                  <span className="user-current-role">{currentRole}</span>

                  <select
                    className="user-role-select"
                    value={currentRole}
                    disabled={isUpdating}
                    aria-label={`Change role for ${user.name}`}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                  >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                  </select>

                  <Link
                    to={`/admin/user/details/${user.id}`}
                    className="user-action"
                    aria-label={`View ${user.name}`}
                  >
                    <FiEye />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!loading && users.length === 0 && !error && (
        <p className="users-empty">No users found.</p>
      )}
    </section>
  );
}

export default AdminUsers;
