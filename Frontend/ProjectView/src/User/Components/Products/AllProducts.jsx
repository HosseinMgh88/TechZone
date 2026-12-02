import { useState, useEffect, useRef,  useContext } from "react";
import { Link } from "react-router-dom";
import { FiFilter, FiSliders } from "react-icons/fi";
import "../Styles/AllProducts.css";
import { CartContext } from "../../../Context/CartContext";
import { WishlistContext } from "../../../Context/WishlistContext";

function AllProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState(null);

  const [openFilters, setOpenFilters] = useState(false);
  const [openSortMenu, setOpenSortMenu] = useState(false);

  const [filters, setFilters] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const filterRef = useRef(null);
  const sortRef = useRef(null);

  const {getCart} = useContext(CartContext)

  const {getWishlist} = useContext(WishlistContext)

  const closePupUpMessage = () => {
    setTimeout(() => {
      setMessageType("");
      setPupUpMessage("");
    }, 4000);
  };

  const getProducts = async () => {
    setMessages("");
    setLoading(true);

    const param = new URLSearchParams();
    let url = "http://localhost:5182/api/products";

    if (filters) {
      param.append("categoryId", filters);
    }
    if (search) {
      param.append("search", search);
    }
    if (sort !== "default") {
      param.append("sortBy", sort);
    }

    if (param.toString()) {
      url += `?${param.toString()}`;
    }

    try {
      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) {
        setMessages(data.message || "Something went wrong");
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
    getProducts();
  }, [filters, sort, debouncedSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  useEffect(() => {
    const closeFilterMenu = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setOpenFilters(false);
      }
    };
    document.addEventListener("mousedown", closeFilterMenu);

    return () => {
      document.removeEventListener("mousedown", closeFilterMenu);
    };
  }, []);

  useEffect(() => {
    const closeSortMenu = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setOpenSortMenu(false);
      }
    };
    document.addEventListener("mousedown", closeSortMenu);

    return () => {
      document.removeEventListener("mousedown", closeSortMenu);
    };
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
     await getCart()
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
    await getWishlist()
    closePupUpMessage();
  };

  return (
    <section className="featured-products">
      <div className="section-heading">
        <h2>Best Picks for You</h2>
        <p>
          Discover our handpicked products, chosen to bring the best of
          technology to your setup.
        </p>
        <hr className="line" />
      </div>

      <div className="products-toolbar">
        <div className="filter-dropdown" ref={filterRef}>
          <div
            className="filter-btn"
            onClick={() => setOpenFilters(!openFilters)}
          >
            <span>Filters</span>
            <span>
              <FiFilter />
            </span>
          </div>
          <div className={openFilters ? "filter-menu active" : "filter-menu"}>
            <span
              className={filters === null ? "active" : ""}
              onClick={() => setFilters(null)}
            >
              All
            </span>

            <span
              className={filters === 1 ? "active" : ""}
              onClick={() => setFilters(1)}
            >
              Laptops
            </span>
            <span
              className={filters === 2 ? "active" : ""}
              onClick={() => setFilters(2)}
            >
              Phones
            </span>
            <span
              className={filters === 3 ? "active" : ""}
              onClick={() => setFilters(3)}
            >
              Audio
            </span>
            <span
              className={filters === 4 ? "active" : ""}
              onClick={() => setFilters(4)}
            >
              Accessories
            </span>
            <span
              className={filters === 5 ? "active" : ""}
              onClick={() => setFilters(5)}
            >
              Monitors
            </span>
          </div>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search your products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="sort-dropdown" ref={sortRef}>
          <div
            className="sort-btn"
            onClick={() => setOpenSortMenu(!openSortMenu)}
          >
            <span>Sort By</span>
            <span>
              <FiSliders />
            </span>
          </div>
          <div className={openSortMenu ? "sort-menu active" : "sort-menu"}>
            <span
              className={sort === "default" ? "active" : ""}
              onClick={() => setSort("default")}
            >
              Default
            </span>
            <span
              className={sort === "price-low" ? "active" : ""}
              onClick={() => setSort("price-low")}
            >
              Price: Low to High
            </span>
            <span
              className={sort === "price-high" ? "active" : ""}
              onClick={() => setSort("price-high")}
            >
              Price: High to Low
            </span>
          </div>
        </div>
      </div>

      <div
        className={`pup-up-message ${pupUpMessage ? "active" : ""} ${messageType}`}
      >
        <p>{pupUpMessage}</p>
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

      {messages && (
        <div className="error-box">
          <h2>{messages}</h2>
          <button onClick={getProducts}>Try Again</button>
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
export default AllProducts;
