/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import "../../../Root.css";
import "../Styles/Checkout.css";
function Checkout() {
  const [cart, setCart] = useState(null);
  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(true);
  const [orderReceipt, setOrderReceipt] = useState(null);
  const [orderId, setOrderId] = useState(null);
  const [openReceiptModal, setOpenReceiptModal] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    postalCode: "",
  });

  const closeMessage = () => {
    setTimeout(() => {
      setPupUpMessage("")
      setMessageType("")
    },4000)
  }

  const getCart = async () => {
    setLoading(true);
    const response = await fetch("http://localhost:5182/api/cartItems", {
      credentials: "include",
    });
    const data = await response.json();
    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      closeMessage()
      setLoading(false);
      return;
    }
    setCart(data);
    setLoading(false);
  };
  useEffect(() => {
    getCart();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const total = cart?.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const response = await fetch("http://localhost:5182/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        address: formData.address,
        postalCode: formData.postalCode,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      closeMessage()
      setLoading(false);

      return;
    }

    setMessageType(data.type);
    setPupUpMessage(data.message);
    closeMessage()
    setOrderId(data.orderId);

    const response2 = await fetch(
      `http://localhost:5182/api/orders/receipt/${data.orderId}`,
      {
        credentials: "include",
      },
    );
    const data2 = await response2.json();
    if (!response2.ok) {
      return;
    }
    setOrderReceipt(data2);
    setOpenReceiptModal(true);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      city: "",
      address: "",
      postalCode: "",
    });

    setLoading(false);
  };
  useEffect(() => {
    console.log(orderReceipt);
  }, [orderReceipt]);
  return (
    <section className="checkout">
      <div className="section-heading">
        <h2>Checkout</h2>
      </div>
      {loading && (
        <div className="loading-box">
          <div className="loading-circle">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <h2>Loading Products...</h2>
        </div>
      )}

      <div
        className={`pup-up-message ${pupUpMessage ? "active" : ""} ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>

      {cart !== null && (
        <div className="checkout-content">
          <div className="cart-items">
            <h2>Your Order</h2>
            {cart?.map((product) => (
              <div className="cart-item" key={product.productId}>
                <img src={product.imageUrl} alt={product.name} width="100" />
                <h3>{product.name}</h3>
                <span>Quantity: {product.quantity}</span>
                <span>Total Price: ${product.price * product.quantity}</span>
              </div>
            ))}
            <h2>Total: ${total}</h2>
          </div>
          <div className="checkout-form">
            <h2>Customer Information</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  placeholder=" "
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="firstName">First Name</label>
              </div>

              <div className="form-group">
                <input
                  placeholder=" "
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="lastName">Last Name</label>
              </div>

              <div className="form-group">
                <input
                  placeholder=" "
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="email">Email</label>
              </div>

              <div className="form-group">
                <input
                  placeholder=" "
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="phone">Phone</label>
              </div>

              <div className="form-group">
                <input
                  placeholder=" "
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="city">City</label>
              </div>

              <div className="form-group">
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="address">Address</label>
              </div>

              <div className="form-group">
                <input
                  placeholder=" "
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="postalCode">Postal Code</label>
              </div>
              <button type="submit">Confirm Order</button>
            </form>
          </div>
        </div>
      )}
      {orderReceipt !== null && (
        <div
          className={
            openReceiptModal ? "checkout-receipt active" : "checkout-receipt"
          }
        >
          <div className="success-header">
            <span>✔</span>
            <h3>Order Placed Successfully</h3>
            <article>
              Thank you for your purchase. Your order has been successfully
              placed.
            </article>
          </div>

          <div className="order-information">
            <h1>Order Information</h1>
            <h2>Order Id: #{orderId}</h2>
            <h3>Date: {orderReceipt.createdAt}</h3>
            <p>Status: {orderReceipt.status}</p>
          </div>
          <div className="customer-information">
            <h1>Customer Information</h1>
            <h4>
              Full Name: {orderReceipt.firstName} {orderReceipt.lastName}
            </h4>
            <h4>Email: {orderReceipt.email}</h4>
            <h4>Phone: {orderReceipt.phone}</h4>
            <h4>Shipping Address</h4>
            <ul>
              <li>City: {orderReceipt.city}</li>
              <li>Address: {orderReceipt.address}</li>
              <li>Postal Code: {orderReceipt.postalCode}</li>
            </ul>
          </div>
          <div className="order-items">
            {orderReceipt.orderItems.map((orderItem) => (
              <div className="order-item" key={orderItem.productId}>
                <h3>Name: {orderItem.productName}</h3>
                <span>Quantity: {orderItem.quantity}</span>
                <br />
                <span>Price: {orderItem.price}</span>
                <br />
                <span>Item Total: {orderItem.price * orderItem.quantity}</span>
              </div>
            ))}
          </div>
          <div className="order-total">
            <h4>{orderReceipt.totalPrice}</h4>
          </div>
          <button onClick={() => setOpenReceiptModal(false)}>Close</button>
        </div>
      )}
    </section>
  );
}
export default Checkout;
