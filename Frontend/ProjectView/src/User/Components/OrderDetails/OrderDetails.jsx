import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { formatDate } from "../../../FormatDate/formatDate";
import "../../../Root.css";
import "../Styles/OrderDetails.css";
import { Link } from "react-router-dom";
function OrderDetails() {
  const [orderDetails, setOrderDetails] = useState(null);
  const { id } = useParams();

  const getOrderDetails = async () => {
    const response = await fetch(
      ` http://localhost:5182/api/orders/details/${id}`,
      {
        credentials: "include",
      },
    );
    const data = await response.json();
    if (!response.ok) {
      return;
    }
    setOrderDetails(data);
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getOrderDetails();
  }, [id]);
  return (
    <section className="order-details">
      <div className="section-heading">
        <h2>Order Details</h2>
        <p>
          Order #{orderDetails?.id} - Created At :{" "}
          {formatDate(orderDetails?.createdAt)}
        </p>
      </div>

      <div className="order-items-container">
        <div className="order-details-status">
          <h2>
            <span className="dot"> </span>Processing
          </h2>
          <p>Your order is being processed.</p>
        </div>
        <hr className="line" />
        <div className="order-items">
          <h3 className="title">Order Items</h3>
          {orderDetails?.items.map((item, i) => (
            <div className="order-item" key={item.productId}>
              <div className="item-header">
                <div className="item-number">
                  <span>Order Item {i + 1}</span>
                </div>
                <div className="item-quantity">
                  <span>Quantity: {item.quantity}</span>
                </div>
              </div>
              <div className="item-content">
                <div className="item-image">
                  <img src={item.imageUrl} alt="Product Image" width="150" />
                </div>
                <div className="item-info">
                  <h3>{item.productName}</h3>
                  <p>Total Price: ${item.price * item.quantity}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
 <div className="shipping-container">
  <h2>Shipping Information</h2>
  <div className="info-grid">
    <div className="info-item">
      <label>Full Name</label>
      <span>{orderDetails?.firstName} {orderDetails?.lastName}</span>
    </div>
    <div className="info-item">
      <label>Phone Number</label>
      <span>{orderDetails?.phone}</span>
    </div>
    <div className="info-item">
      <label>Email</label>
      <span>{orderDetails?.email}</span>
    </div>
    <div className="info-item">
      <label>Address</label>
      <span>{orderDetails?.address}</span>
    </div>
    <div className="info-item">
      <label>City / Postal Code</label>
      <span>{orderDetails?.city}, {orderDetails?.postalCode}</span>
    </div>
  </div>
</div>

<div className="total">
    <span>Order Total: ${orderDetails?.totalPrice}</span>
</div>
<div className="back-to-prev">
    <Link to="/orders">Back to Orders</Link>
</div>
      </div>
    </section>
  );
}
export default OrderDetails;
