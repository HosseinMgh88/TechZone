import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/ProductsCategory.css";

function ProductsCategory() {
  const [products, setProducts] = useState([]);
  const [messages, setMessages] = useState("");
  const [loading, setLoading] = useState(false);

  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const { id } = useParams();

  const closePupUpMessage = () => {
    setTimeout(() => {
      setMessageType("");
      setPupUpMessage("");
    }, 4000);
  };

  const getProductsCategory = async () => {
    try {
      setLoading(true);
      setMessages("");
      const response = await fetch(
        `http://localhost:5182/api/products/productsCategory?categoryId=${id}`,
      );
      const data = await response.json();
      if (!response.ok) {
        setMessages(data.message || "Something went wrong!");
        setLoading(false);
        return;
      }
      setProducts(data);
      setLoading(false);
    } catch {
      setMessages("Unable to connect to the server.");
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getProductsCategory();
  }, [id]);

  const categoryInfo = {
    1: {
      name: "Laptops",
      title: "Find Your Next Upgrade",
      description:
        "Powerful laptops built for work, gaming, creativity, and everything in between.",
    },
    2: {
      name: "Phones",
      title: "Stay Ahead of the Curve",
      description:
        "Powerful smartphones designed to keep you connected, productive, and entertained.",
    },
    3: {
      name: "Audio",
      title: "Hear Every Detail",
      description:
        "Immersive sound for music, gaming, and every moment that matters.",
    },
    4: {
      name: "Accessories",
      title: "Complete Your Setup",
      description:
        "Essential gear designed to upgrade your setup and improve your everyday experience.",
    },
    5: {
      name: "Monitors",
      title: "Upgrade Your View",
      description:
        "High-quality displays for sharper visuals, smoother performance, and better experiences.",
    },
  };

  const category = categoryInfo[id];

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
    <section className="products-category">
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

      {messages && (
        <div className="error-box">
          <h1>404</h1>
          <h2>{messages}</h2>
        </div>
      )}

      {products.length > 0 && (
        <div className="category-heading">
          <h1>{category?.name}</h1>
          <h2>{category?.title}</h2>
          <p>{category?.description}</p>
        </div>
      )}

      <div className="products-grid">
        {products.map((product) => (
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
    </section>
  );
}

export default ProductsCategory;
