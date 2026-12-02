/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { FiEye } from "react-icons/fi";
import "../../Styles/AdminOrders.css";
import { Link } from "react-router-dom";
function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [search2, setSearch2] = useState(null);
  const [loading, setLoading] = useState(true);

  const [filterOrders, setFilterOrders] = useState("All");
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch2(search);
    }, 500);
    return () => {
      clearTimeout(timer);
    };
  }, [search]);
  const getOrders = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    let url = "http://localhost:5182/api/orders/admin-orders";

    if (search2) {
      params.append("search", search2);
    }
    if (filterOrders !== "All") {
      params.append("status", filterOrders);
    }
    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    const response = await fetch(url);
    const data = await response.json();
    setOrders(data);
    setLoading(false);
  };
  useEffect(() => {
    getOrders();
  }, [search2, filterOrders]);

  function formatRelativeTime(createdAt) {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const date = new Date(createdAt);
    const now = new Date();

    const diff = now - date;

    const minutes = Math.floor(diff / 1000 / 60);

    if (minutes < 1) return "Just now";

    if (minutes < 60) {
      if (minutes === 1) return `${minutes} minute ago`;
      return `${minutes} minutes ago`;
    }

    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
      if (hours === 1) return `${hours} hour ago`;
      return `${hours} hours ago`;
    }

    const days = Math.floor(hours / 24);

    if (days === 1) return "Yesterday";
    if (days < 30) return `${days} days ago`;

    const month = months[date.getMonth()];
    const dayOfMonth = date.getDate();

    return `${month}  ${dayOfMonth}`;
  }

  return (
    <section className="admin-orders">
      <div className="section-heading">
        <h2>Orders</h2>
        <p>Manage and track customer orders</p>
        <hr className="line" />
      </div>
      {loading && (
        <div className="loading-box">
          <div className="loading-circle">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <h2>Loading Orders...</h2>
        </div>
      )}

      <div className="orders-toolbar">
        <div className="search-container">
          <input
            type="search"
            placeholder="Search orders..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="status-filter-container">
          <div className="status-dropdown">
            <span>All Status</span>
            <div className="status-menu">
              <span
                className={`${filterOrders === "All" ? "active" : ""}`}
                onClick={() => setFilterOrders("All")}
              >
                All
              </span>
              <span
                className={`${filterOrders === "Pending" ? "active" : ""}`}
                onClick={() => setFilterOrders("Pending")}
              >
                Pending
              </span>
              <span
                className={`${filterOrders === "Paid" ? "active" : ""}`}
                onClick={() => setFilterOrders("Paid")}
              >
                Paid
              </span>
              <span
                className={`${filterOrders === "Shipped" ? "active" : ""}`}
                onClick={() => setFilterOrders("Shipped")}
              >
                Shipped
              </span>
              <span
                className={`${filterOrders === "Delivered" ? "active" : ""}`}
                onClick={() => setFilterOrders("Delivered")}
              >
                Delivered
              </span>
              <span
                className={`${filterOrders === "Cncelled" ? "active" : ""}`}
                onClick={() => setFilterOrders("Cancelled")}
              >
                Cancelled
              </span>
            </div>
          </div>
        </div>
      </div>
      {orders.length === 0 && <h3>No order found!</h3>}

      {orders.length > 0 && (
        <>
          <div className="orders-table">
            <div className="orders-table-header">
              <span>Order</span>
              <span>Customer</span>
              <span>Email</span>
              <span>Date</span>
              <span>Total</span>
              <span>Status</span>
              <span>Action</span>
            </div>
            <div className="orders-table-content">
              {orders.map((order) => (
                <div className="admin-order" key={order.id}>
                  <span>#{order.id}</span>
                  <span>{order.customerName}</span>
                  <span>{order.email}</span>
                  <span>{formatRelativeTime(order.createdAt)}</span>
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
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
export default AdminOrders;
