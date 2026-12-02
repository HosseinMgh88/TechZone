import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiEye, FiMail, FiUser } from "react-icons/fi";

import "../../Styles/AdminUserDetails.css";

function AdminUserDetails() {
  const { id } = useParams();

  const [userDetails, setUserDetails] = useState(null);

  const getUserDetails = async () => {
    const response = await fetch(
      `http://localhost:5182/api/users/admin-user-details/${id}`,
    );

    const data = await response.json();

    setUserDetails(data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getUserDetails();
  }, []);

  if (!userDetails) {
    return (
      <section className="admin-user-details">
          <div className="loading-box">
            <div className="loading-circle">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <h2>Loading User Details...</h2>
          </div>
      </section>
    );
  }

  return (
    <section className="admin-user-details">
      <div className="section-heading">
        <h2>User Details</h2>
        <p>View customer information and order history</p>
        <hr className="line" />
      </div>

      <div className="user-details-top">
        <Link to="/admin/users" className="back-button">
          <FiArrowLeft />
          <span>Back to Users</span>
        </Link>

        <div className="user-profile-card">
          <div className="user-avatar">
            <FiUser />
          </div>

          <div className="user-main-info">
            <h3>{userDetails.name}</h3>
            <p>
              <FiMail />
              {userDetails.email}
            </p>
          </div>

          <div className="user-id">
            <span>User ID</span>
            <strong>#{userDetails.id}</strong>
          </div>
        </div>
      </div>

      <div className="user-orders-section">
        <div className="orders-section-heading">
          <div>
            <h3>Order History</h3>
            <p>All orders placed by this customer</p>
          </div>

          <span>{userDetails.ordersCount} Orders</span>
        </div>

        <div className="user-orders-table">
          <div className="user-orders-header">
            <span>Order</span>
            <span>Date</span>
            <span>Total</span>
            <span>Status</span>
            <span>Action</span>
          </div>

          <div className="user-orders-content">
            {userDetails.orders.length === 0 ? (
              <div className="no-orders">
                <p>This user has no orders yet.</p>
              </div>
            ) : (
              userDetails.orders.map((order) => (
                <div className="user-order" key={order.id}>
                  <span>#{order.id}</span>

                  <span>{new Date(order.createdAt).toLocaleDateString()}</span>

                  <span>${order.totalPrice}</span>

                  <span
                    className={`status-badge ${order.status.toLowerCase()}`}
                  >
                    {order.status}
                  </span>

                  <Link
                    to={`/admin/order/details/${order.id}`}
                    className="order-action"
                  >
                    <FiEye />
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AdminUserDetails;
