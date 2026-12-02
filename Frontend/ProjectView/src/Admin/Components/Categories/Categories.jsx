import { useEffect, useState } from "react";
import "../../Styles/AdminCategories.css";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
function Categories() {
  const [categories, setCategories] = useState([]);
  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [modalData, setModalData] = useState({
    isOpen: false,
    categoryId: null,
  });

  const closeMessage = () => {
    setTimeout(() => {
      setMessageType("");
      setPupUpMessage("");
    }, 4000);
  };

  const getCategories = async () => {
    const response = await fetch("http://localhost:5182/api/categories", {
      credentials: "include",
    });
    const data = await response.json();
    setCategories(data);
  };

  const deleteCategory = async () => {
    setPupUpMessage("Deleting the category...");
    setMessageType("success");
    setModalData({ ...modalData, isOpen: false });
    const response = await fetch(
      `http://localhost:5182/api/categories/${modalData.categoryId}`,
      {
        credentials: "include",
        method: "DELETE",
      },
    );
    const data = await response.json();
    if (!response.ok) {
      setMessageType(data.type);
      setPupUpMessage(data.message);
      closeMessage();
      setModalData({ isOpen: false, categoryId: null });
      return;
    }
    setMessageType(data.type);
    setPupUpMessage(data.message);
    closeMessage();
    setModalData({ isOpen: false, categoryId: null });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getCategories();
  }, []);

  return (
    <section className="admin-categories">
      <div
        className={`pup-up-message ${pupUpMessage ? "active" : ""} ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>
      <div className="section-heading">
        <h2>Categories</h2>
        <p>Manage and view your product categories</p>
        <hr className="line" />
      </div>
      <div className="categories-heading-actions">
        <Link to="/admin/categories/add" className="add-category-btn">
          + Add Category
        </Link>
      </div>
      {categories.length > 0 && (
        <div className="category-table">
          <div className="category-header">
            <span>Name</span>
            <span>Products</span>
            <span>Actions</span>
          </div>
          {categories.map((category) => (
            <div className="admin-category" key={category.id}>
              <span>{category.name}</span>
              <span>{category.productsCount}</span>
              <div className="actions">
                <span
                  onClick={() =>
                    setModalData({ isOpen: true, categoryId: category.id })
                  }
                >
                  <FiTrash2 />
                </span>
                <Link
                  to={`/admin/categories/edit/${category.id}`}
                  state={{ category }}
                  title="Edit category"
                >
                  <FiEdit />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className={`modal ${modalData.isOpen ? "active" : ""}`}>
        <div className="modal-body">
          <h3>Are you sure you want to delete this category?</h3>

          <button onClick={deleteCategory}>Delete</button>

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
export default Categories;
