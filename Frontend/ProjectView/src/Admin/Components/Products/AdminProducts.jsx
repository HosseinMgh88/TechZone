/* eslint-disable react-hooks/set-state-in-effect */
import { FiEdit, FiFilter, FiSliders, FiTrash2 } from "react-icons/fi";
import "../../Styles/AdminProducts.css";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
function AdminProducts() {
  const [openFilters, setOpenFilters] = useState(false);
  const [openSortMenu, setOpenSortMenu] = useState(false);
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState(null);
  const [search, setSearch] = useState("");
  const [search2, setSearch2] = useState(null);
  const [sort, setSort] = useState("default");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const filterRef = useRef(null);
  const sortRef = useRef(null);

  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");

    const [modalData, setModalData] = useState({
    isOpen: false,
    productId: null,
  });

  useEffect(() => {
    setTimeout(() => {
      setSearch2(search);
    }, 500);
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

  const closeMessage = () => {
    setTimeout(() => {
      setMessageType("");
      setPupUpMessage("");
    }, 4000);
  };

  const getProducts = async () => {
    setLoading(true);
    setMessage("");
    const params = new URLSearchParams();
    let url = "http://localhost:5182/api/products";

    if (filters) {
      params.append("categoryId", filters);
    }
    if (search2) {
      params.append("search", search2);
    }
    if (sort !== "default") {
      params.append("sortBy", sort);
    }
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message);
        return;
      }
      setProducts(data);
    } catch {
      setMessage("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async () => {
    setModalData({...modalData, isOpen: false})
    const response = await fetch(
      `http://localhost:5182/api/products/delete/${modalData.productId}`,
      {
        method: "DELETE",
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
    await getProducts();
        setModalData({ isOpen: false, productId: null });

  };

  useEffect(() => {
    getProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search2, filters, sort]);

  return (
    <section className="admin-products">
      <div className="section-heading">
        <h2>Products</h2>
        <p>Manage and organize your products.</p>
        <hr className="line" />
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

      {message && (
        <div className="error-box">
          <h2>{message}</h2>
          <button onClick={getProducts}>Try Again</button>
        </div>
      )}

      <div
        className={`pup-up-message ${pupUpMessage ? "active" : ""} ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>

      <div className="products-controls">
        <div className="products-search">
          <input
            type="text"
            placeholder="Search your products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="products-filter" ref={filterRef}>
          <div
            className="products-filter-btn"
            onClick={() => setOpenFilters(!openFilters)}
          >
            <span>Filters</span>
            <span>
              <FiFilter />
            </span>
          </div>

          <div
            className={
              openFilters
                ? "products-filter-menu active"
                : "products-filter-menu"
            }
          >
            <span
              className={`products-filter-item ${
                filters === null ? "active" : ""
              }`}
              onClick={() => setFilters(null)}
            >
              All
            </span>

            <span
              className={`products-filter-item ${
                filters === 1 ? "active" : ""
              }`}
              onClick={() => setFilters(1)}
            >
              Laptops
            </span>

            <span
              className={`products-filter-item ${
                filters === 2 ? "active" : ""
              }`}
              onClick={() => setFilters(2)}
            >
              Phones
            </span>

            <span
              className={`products-filter-item ${
                filters === 3 ? "active" : ""
              }`}
              onClick={() => setFilters(3)}
            >
              Audio
            </span>

            <span
              className={`products-filter-item ${
                filters === 4 ? "active" : ""
              }`}
              onClick={() => setFilters(4)}
            >
              Accessories
            </span>

            <span
              className={`products-filter-item ${
                filters === 5 ? "active" : ""
              }`}
              onClick={() => setFilters(5)}
            >
              Monitors
            </span>
          </div>
        </div>

        <div className="products-sort" ref={sortRef}>
          <div
            className="products-sort-btn"
            onClick={() => setOpenSortMenu(!openSortMenu)}
          >
            <span>Sort By</span>
            <span>
              <FiSliders />
            </span>
          </div>

          <div
            className={
              openSortMenu ? "products-sort-menu active" : "products-sort-menu"
            }
          >
            <span
              className={`products-sort-item ${
                sort === "default" ? "active" : ""
              }`}
              onClick={() => setSort("default")}
            >
              Default
            </span>

            <span
              className={`products-sort-item ${
                sort === "price-low" ? "active" : ""
              }`}
              onClick={() => setSort("price-low")}
            >
              Price: Low to High
            </span>

            <span
              className={`products-sort-item ${
                sort === "price-high" ? "active" : ""
              }`}
              onClick={() => setSort("price-high")}
            >
              Price: High to Low
            </span>
          </div>
        </div>

        <Link to="/admin/products/new" className="products-add-btn">
          + Add Product
        </Link>
      </div>
      <div className="admin-products">
        <div className="products-header">
          <span>Products</span>
          <span>Category</span>
          <span>Price</span>
          <span>Stock</span>
          <span>Rating</span>
          <span>Actions</span>
        </div>
        <div className="products-col">
          {products.map((product) => (
            <div className="product-row" key={product.id}>
              <div className="product-img-name">
                <img src={product.imageUrl} alt={product.name} width="120" />
                <span>{product.name}</span>
              </div>
              <div className="product-info">
                <span>{product.categoryName}</span>
                <span>${product.price}</span>
                <span>{product.stock}</span>
                <span>{product.rating}</span>
              </div>
              <div className="product-actions">
                <Link to={`/admin/products/${product.id}/edit`}>
                  <FiEdit />
                </Link>
                <span onClick={() => setModalData({isOpen: true, productId: product.id})}>
                  <FiTrash2 />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
       <div className={`modal ${modalData.isOpen ? "active" : ""}`}>
        <div className="modal-body">
          <h3>Are you sure you want to delete this product?</h3>

          <button onClick={deleteProduct}>Delete</button>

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
export default AdminProducts;
