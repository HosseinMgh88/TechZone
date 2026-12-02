import { useEffect, useState } from "react";
import "../../Styles/RecentOrders.css";
import { Link } from "react-router-dom";
function RecentOrders() {
  const [recentOrders, setRecentOrders] = useState([]);

  const getRecentOrders = async () => {
    const response = await fetch(
      "http://localhost:5182/api/admin/dashboard/recent-orders",{
        credentials: "include"
      }
    );
    if (!response.ok) {
      throw new Error(`Request failed with status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data)
    setRecentOrders(data);
    
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getRecentOrders();
  }, []);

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
        if (hours === 1) 
            return `${hours} hour ago`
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
    <section className="recent-orders">
      <div className="recent-orders-header">
        <div>
          <h2>Recent Orders</h2>
          <p>Latest customer orders and activity</p>
        </div>

        <Link to="/admin/orders">View All →</Link>
      </div>

      <div className="orders-table">
        <div className="recent-orders-table-header">
          <span>Order</span>
          <span>Customer</span>
          <span>Total</span>
          <span>Status</span>
          <span>Time</span>
        </div>

        {recentOrders.map((order) => (
          <div className="order-row" key={order.orderId}>
            <span>#{order.orderId}</span>
            <span>{order.customerName}</span>
            <span>${order.totalPrice.toLocaleString()}</span>
            <span className={`status-badge ${order.status.toLowerCase()}`}>
              {order.status}
            </span>
            <span>{formatRelativeTime(order.createdAt)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
export default RecentOrders;
