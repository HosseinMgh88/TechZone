/* eslint-disable react-hooks/set-state-in-effect */

import { useState } from "react";
import { Link } from "react-router-dom";

import "../../../Root.css";
import "../Styles/Cart.css";

import { useContext } from "react";
import { CartContext } from "../../../Context/CartContext";

function Cart() {
  const { cart, getCart } = useContext(CartContext);

  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const [modalData, setModalData] = useState({
    isOpen: false,
    productId: null,
  });

  const closePupUpMessage = () => {
    setTimeout(() => {
      setMessageType("");
      setPupUpMessage("");
    }, 4000);
  };

  const increaseQuantity = async (productId) => {
    setLoading(true);

    const response = await fetch(
      `http://localhost:5182/api/cartItems/increaseQuantity/${productId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      closePupUpMessage();
      setLoading(false);
      return;
    }

    await getCart();

    setMessageType(data.type);
    setPupUpMessage(data.message);
    closePupUpMessage();

    setLoading(false);
  };

  const decreaseQuantity = async (productId) => {
    setLoading(true);

    const response = await fetch(
      `http://localhost:5182/api/cartItems/decreaseQuantity/${productId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      closePupUpMessage();
      setLoading(false);
      return;
    }

    await getCart();

    setMessageType(data.type);
    setPupUpMessage(data.message);
    closePupUpMessage();

    setLoading(false);
  };

  const deleteProductFromCart = async () => {
    setModalData({ ...modalData, isOpen: false });
    setLoading(true);

    const response = await fetch(
      `http://localhost:5182/api/cartItems/delete/${modalData.productId}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      closePupUpMessage();
      setModalData({ isOpen: false, productId: null });
      setLoading(false);
      return;
    }

    await getCart();

    setMessageType(data.type);
    setPupUpMessage(data.message);
    closePupUpMessage();

    setModalData({ isOpen: false, productId: null });
    setLoading(false);
  };

  const subtotal = cart?.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const productsQuantity = cart?.reduce(
    (total, product) => total + product.quantity,
    0
  );

  return (
    <section className="cart">
      <div
        className={`pup-up-message ${pupUpMessage ? "active" : ""} ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>

      <hr className="line" />

      <div className="section-heading">
        <h2>Shopping Cart</h2>
        <p>Review your selected products</p>
      </div>

      {cart?.length < 1 && (
        <div className="empty-cart">
          <span>🛒</span>
          <h2>Your Cart is empty</h2>
          <p>You haven't added any items to your cart yet.</p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      )}

      <hr className="line" />

      {loading && (
        <div className="loading-box">
          <div className="loading-circle">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <h2>Loading Cart Items...</h2>
        </div>
      )}

      {cart !== null && cart.length > 0 && (
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((cartItem, index) => (
              <div className="cart-item" key={index}>
                <img
                  src={cartItem.imageUrl}
                  alt={cartItem.name}
                  width="100"
                />

                <h3>{cartItem.name}</h3>

                <span>${cartItem.price}</span>

                <span>Quantity: {cartItem.quantity}</span>

                <button
                  onClick={() => increaseQuantity(cartItem.productId)}
                >
                  +
                </button>

                <button
                  onClick={() => decreaseQuantity(cartItem.productId)}
                >
                  -
                </button>

                <button
                  onClick={() =>
                    setModalData({
                      isOpen: true,
                      productId: cartItem.productId,
                    })
                  }
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          <div className="order-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal: </span>
              <span>${subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Shipping: </span>
              <span>Free</span>
            </div>

            <div className="summary-total">
              <span>Products Quantity: </span>
              <span>{productsQuantity}</span>
            </div>

            <hr className="line" />

            <div className="summary-total">
              <span>Total:</span>
              <span>${subtotal}</span>
            </div>

            <Link to="/checkout" className="checkout-button">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}

      <div className={`modal ${modalData.isOpen ? "active" : ""}`}>
        <div className="modal-body">
          <h3>Are you sure you want to delete this product?</h3>

          <button onClick={deleteProductFromCart}>Delete</button>

          <button
            onClick={() =>
              setModalData({
                isOpen: false,
                productId: null,
              })
            }
          >
            Cancel
          </button>
        </div>
      </div>
    </section>
  );
}

export default Cart;