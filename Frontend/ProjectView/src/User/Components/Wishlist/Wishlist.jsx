/* eslint-disable react-hooks/set-state-in-effect */
import "../Styles/Wishlist.css";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../../../Context/WishlistContext";
import { CartContext } from "../../../Context/CartContext";
function Wishlist() {
  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [modalData, setModalData] = useState({
    isOpen: false,
    productId: null,
  });

  const { wishlist, getWishlist } = useContext(WishlistContext);
  const { getCart } = useContext(CartContext);

  const closePupUpMessage = () => {
    setTimeout(() => {
      setPupUpMessage("");
    }, 4000);
  };

  const addToCart = async (id) => {
    setPupUpMessage("Adding to the cart...");
    setMessageType("success");
    try {
      const response = await fetch("http://localhost:5182/api/cartItems", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          productId: id,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setPupUpMessage(data.message);
        setMessageType(data.type);
        closePupUpMessage();
        return;
      }
      setPupUpMessage(data.message);
      setMessageType(data.type);
      closePupUpMessage();
      await getCart()
    } catch {
      setPupUpMessage("Unable to connect to the server.");
      setMessageType("error");
      closePupUpMessage();
    }
  };

  const deleteProductFromWishlist = async () => {
    setModalData({ ...modalData, isOpen: false });
    const response = await fetch(
      `http://localhost:5182/api/wishlistItems/delete/${modalData.productId}`,
      {
        method: "DELETE",
        credentials: "include",
      },
    );
    const data = await response.json();
    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      setModalData({ isOpen: false, productId: null });
      closePupUpMessage();
      return;
    }
    setMessageType(data.type);
    setPupUpMessage(data.message);
    closePupUpMessage();
    setModalData({ isOpen: false, productId: null });
    await getWishlist();
  };

  return (
    <section className="wishlist">
      <div className="section-heading">
        <hr className="line" />
        <h2>Wishlist</h2>
        <p>
          Save your favorite products and find them whenever you're ready to
          shop.
        </p>
        <hr className="line" />
      </div>
      <div
        className={`pup-up-message ${pupUpMessage ? "active" : ""} ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>

      {wishlist !== null && wishlist.length > 0 && (
        <div className="products-grid">
          {wishlist?.map((wishlistItem) => (
            <div className="product" key={wishlistItem.productId}>
              <img src={wishlistItem.imageUrl} alt={wishlist.name} />
              <h3>{wishlistItem.name}</h3>
              <h4>Category: {wishlistItem.categoryName}</h4>
              <span>$ {wishlistItem.price}</span>
              <p>Only {wishlistItem.stock} left</p>
              <p>Rating: {wishlistItem.rating} ★</p>
              <Link to={`/product/details/${wishlistItem.productId}`}>
                View Details
              </Link>
              <button onClick={() => addToCart(wishlistItem.productId)}>
                Add To Cart
              </button>
              <button
                onClick={() =>
                  setModalData({
                    isOpen: true,
                    productId: wishlistItem.productId,
                  })
                }
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
      <div className={`modal ${modalData.isOpen ? `active` : ""}`}>
        <div className="modal-body">
          <h3>Are you sure you want to delete this product?</h3>
          <button onClick={deleteProductFromWishlist}>Delete</button>
          <button
            onClick={() => setModalData({ isOpen: false, productId: null })}
          >
            Cancel
          </button>
        </div>
      </div>
    </section>
  );
}
export default Wishlist;
