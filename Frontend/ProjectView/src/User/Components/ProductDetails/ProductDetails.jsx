/* eslint-disable react-hooks/set-state-in-effect */
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const [messages, setMessages] = useState("");
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const getProductDetails = async () => {
    try {
      setLoading(true);
      setMessages("");
      const response = await fetch(
        `http://localhost:5182/api/products/details/${id}`,
      );
      const data = await response.json();
      if (!response.ok) {
        setMessages(data.message || "Something went wrong");
        setLoading(false);
        return;
      }
      setProduct(data);
      setMessages("");
      setLoading(false);
    } catch {
      setMessages("Unable to connect to the server.");
      setLoading(false);
    }
  };

  const getRelatedProduct = async () => {
    try {
      const response = await fetch(
        `http://localhost:5182/api/products/related/${id}`,
      );
      const data = await response.json();
      if (!response.ok) {
        setMessages(data.message);
        setLoading(false);
      }
      setRelatedProducts(data);
      setMessages("");
      setLoading(false);
    } catch {
      setMessages("Unable to connect to the server.");
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductDetails();
    getRelatedProduct();
  }, [id]);
  return (
    <div>
      <section className="product-details">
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
            <h1>404</h1>
            <h2>{messages}</h2>
          </div>
        )}

        {!loading && !messages && product && (
          <>
            <div className="section-content">
              <div className="product-image-details">
                <img src={product.imageUrl} alt={product.name} />
              </div>

              <div className="product-info-details">
                <h1>{product.name}</h1>
                <h2>Brand: {product.brand}</h2>
                <h2>Category: {product.categoryName}</h2>
                <h3>Old Price: ${product.oldPrice}</h3>
                <h3>Current Price: ${product.price}</h3>
                <h3>Stock: {product.stock}</h3>
                <h3>Reviews: {product.reviewsCount}</h3>
                <h3>Rating: {product.rating}</h3>
                <article>{product.description}</article>
              </div>
            </div>
          </>
        )}
      </section>

      <section className="related-products">
        <div className="section-badge">
          <h3> Related Products</h3>
        </div>
        <h2 className="related-title">You May Also Like</h2>
        <hr className="line"/>

    {messages && (
          <div className="error-box">
            <h2>{messages}</h2>
            <button onClick={getRelatedProduct}>Try Again</button>
          </div>
        )}

 <div className="products-grid">
        {relatedProducts.map((product) => (
          <div className="product" key={product.id}>
            <img src={product.imageUrl} alt={product.name} />
            <h3>{product.name}</h3>
            <h4>Category: {product.categoryName}</h4>
            <span>$ {product.price}</span>
            <p>Only {product.stock} left</p>
            <p>Rating: {product.rating} ★</p>
            <Link to={`/product/details/${product.id}`}>View Details</Link>
          </div>
        ))}
      </div>

      </section>
    </div>
  );
}
export default ProductDetails;
