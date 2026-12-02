import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../Styles/AdminOrderDetails.css";
function AdminOrderDetails() {
  const { id } = useParams();

  const [orderDetails, setOrderDetails] = useState([]);

  const [status, setStatus] = useState("Pending");
  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const closeMessage = () => {
    setTimeout(() => {
      setMessageType("");
      setPupUpMessage("");
    }, 4000);
    return () => {
      clearTimeout();
    };
  };

  const getOrderDetails = async () => {
    const response = await fetch(
      `http://localhost:5182/api/orders/admin-order-details/${id}`,
    );
    const data = await response.json();
    setOrderDetails(data);
  };

  const changeOrderStatus = async () => {
    setMessageType("success");
    setPupUpMessage("Changing order status...");
    const response = await fetch(
      `http://localhost:5182/api/orders/change-status/${id}?status=${status}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      },
    );
    const data = await response.json();
    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      closeMessage();
      return;
    }
    setMessageType(data.type);
    setPupUpMessage(data.message);
    closeMessage();
    await getOrderDetails();
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getOrderDetails();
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
    <section className="admin-order-details">
      <div className="section-heading">
        <h2>Order {id} Details</h2>
        <p> View customer, shipping and order information</p>
        <hr className="line" />
      </div>

      <div
        className={`pup-up-message ${
          pupUpMessage ? "active" : ""
        } ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>
      <div className="order-details-layout">
        <main className="order-details-main">
          <section className="details-card customer-card">
            <div className="details-card-header">
              <h3>Customer Information</h3>
            </div>

            <div className="details-info-grid">
              <div className="detail-field">
                <span className="detail-label">First Name</span>
                <span className="detail-value">{orderDetails.firstName}</span>
              </div>

              <div className="detail-field">
                <span className="detail-label">Last Name</span>
                <span className="detail-value">{orderDetails.lastName}</span>
              </div>

              <div className="detail-field">
                <span className="detail-label">Email</span>
                <span className="detail-value">{orderDetails.email}</span>
              </div>

              <div className="detail-field">
                <span className="detail-label">Phone</span>
                <span className="detail-value">{orderDetails.phone}</span>
              </div>
            </div>
          </section>

          <section className="details-card shipping-card">
            <div className="details-card-header">
              <h3>Shipping Information</h3>
            </div>

            <div className="details-info-grid">
              <div className="detail-field">
                <span className="detail-label">City</span>
                <span className="detail-value">{orderDetails.city}</span>
              </div>

              <div className="detail-field">
                <span className="detail-label">Postal Code</span>
                <span className="detail-value">{orderDetails.postalCode}</span>
              </div>

              <div className="detail-field full-width">
                <span className="detail-label">Address</span>
                <span className="detail-value">{orderDetails.address}</span>
              </div>
            </div>
          </section>

          <section className="details-card items-card">
            <div className="details-card-header">
              <h3>Order Items</h3>
              <span>{orderDetails.orderItems?.length || 0} Items</span>
            </div>

            <div className="order-items-list">
              {orderDetails.orderItems?.map((item) => (
                <div className="order-detail-item" key={item.productId}>
                  <div className="order-item-image">
                    <img src={item.productImageUrl} alt={item.productName} />
                  </div>

                  <div className="order-item-info">
                    <h4>{item.productName}</h4>
                    <span>Quantity: {item.quantity}</span>
                  </div>

                  <div className="order-item-price">
                    <span>${item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <aside className="order-details-sidebar">
          <section className="details-card status-card">
            <div className="details-card-header">
              <h3>Order Status</h3>
            </div>

            <span
              className={`status-badge ${orderDetails.status?.toLowerCase()}`}
            >
              {orderDetails.status}
            </span>

            <select
              className="status-select"
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <button className="status-update-btn" onClick={changeOrderStatus}>
              Update Status
            </button>
          </section>

          <section className="details-card summary-card">
            <div className="details-card-header">
              <h3>Order Summary</h3>
            </div>

            <div className="summary-row">
              <span>Items</span>
              <span>{orderDetails.orderItems?.length || 0}</span>
            </div>

            <div className="summary-row total-row">
              <span>Total</span>
              <strong>${orderDetails.totalPrice}</strong>
            </div>
          </section>

          <section className="details-card date-card">
            <div className="details-card-header">
              <h3>Order Date</h3>
            </div>

            <span className="order-date">
              {formatRelativeTime(orderDetails.createdAt)}
            </span>
          </section>
        </aside>
      </div>
    </section>
  );
}
export default AdminOrderDetails;
