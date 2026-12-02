import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../../Root.css";
import "../Styles/FeaturedProduct.css";
function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState(null);
  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const closePupUpMessage = () => {
    setTimeout(() => {
      setPupUpMessage("");
    }, 4000);
  };

  const getProducts = async () => {
    try {
      setLoading(true);
      setMessages("");
      const response = await fetch("http://localhost:5182/api/products");
      const data = await response.json();

      if (!response.ok) {
        setMessages(data.message || "Something went wrong");
        setLoading(false);
        return;
      }
      setProducts(data);
      setLoading(false);
      setMessages("");
    } catch {
      setMessages("Unable to connect to the server.");
      setLoading(false);
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getProducts();
  }, []);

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
    } catch {
      setPupUpMessage("Unable to connect to the server.");
      setMessageType("error");
      closePupUpMessage();
    }
  };

  const addToWishlist = async (id) => {
    setMessageType("success");
    setPupUpMessage("Adding to the wishlist");
    const response = await fetch(
      `http://localhost:5182/api/wishlistItems?productId=${id}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      },
    );
    const data = await response.json();
    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      closePupUpMessage();
      return;
    }
    setMessageType(data.type);
    setPupUpMessage(data.message);
    closePupUpMessage();
  };

  return (
    <section className="featured-products">
      <div
        className={`pup-up-message ${pupUpMessage ? "active" : ""} ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>
      <div className="section-badge-right">
        <h2>Feature Products</h2>
      </div>
      <div className="section-heading">
        <h2>Best Picks for You</h2>
        <p>
          Discover our handpicked products, chosen to bring the best of
          technology to your setup.
        </p>
        <hr className="line" />
      </div>
      <div className="products-grid">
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

        {messages && (
          <div className="error-box">
            <h2>{messages}</h2>
            <button onClick={getProducts}>Try Again</button>
          </div>
        )}

        {products.slice(0, 4).map((product) => (
          <div className="product" key={product.id}>
            <img src={product.imageUrl} alt={product.name} />
            <h3>{product.name}</h3>
            <h4>Category: {product.categoryName}</h4>
            <span>$ {product.price}</span>
            <p>Only {product.stock} left</p>
            <p>Rating: {product.rating} ★</p>
            <Link to={`/product/details/${product.id}`}>View Details</Link>
            <button onClick={() => addToCart(product.id)}>Add To Cart</button>
            <button onClick={() => addToWishlist(product.id)}>
              Add To Wishlist
            </button>
          </div>
        ))}
      </div>
      <div className="view-more-btn">
        {products.length > 0 && <Link to="/products">View More</Link>}
      </div>
    </section>
  );
}

export default FeaturedProducts;
