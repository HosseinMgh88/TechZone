import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../Styles/ProductForm.css";

function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    categoryId: "",
    price: "",
    oldPrice: "",
    description: "",
    stock: "",
    isFeatured: false,
  });

  const [pupUpMessage, setPupUpMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [image, setImage] = useState(null);

  const { id } = useParams();

  // Get product data when editing
  useEffect(() => {
    if (id === undefined) {
      return;
    }

    const getProduct = async () => {
      try {
        const response = await fetch(
          `http://localhost:5182/api/products/details/${id}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to get product.");
        }

        setFormData({
          name: result.name,
          brand: result.brand,
          categoryId: result.categoryId,
          price: result.price,
          oldPrice: result.oldPrice ?? "",
          description: result.description ?? "",
          stock: result.stock,
          isFeatured: result.isFeatured,
        });
      } catch (error) {
        console.error(error);
        setMessageType("error");
        setPupUpMessage("Failed to load product.");
        // eslint-disable-next-line react-hooks/immutability
        closeMessage();
      }
    };

    getProduct();
  }, [id]);

  const closeMessage = () => {
    setTimeout(() => {
      setMessageType("");
      setPupUpMessage("");
    }, 4000);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessageType("success");
    setPupUpMessage(
      id === undefined
        ? "Creating new product..."
        : "Updating product..."
    );

    const data = new FormData();

    data.append("Name", formData.name);
    data.append("Brand", formData.brand);
    data.append("CategoryId", formData.categoryId);
    data.append("Price", formData.price);
    data.append("OldPrice", formData.oldPrice);
    data.append("Description", formData.description);
    data.append("Stock", formData.stock);
    data.append("IsFeatured", formData.isFeatured);

    if (image) {
      data.append("Image", image);
    }

    try {
      const url =
        id === undefined
          ? "http://localhost:5182/api/products"
          : `http://localhost:5182/api/products/edit/${id}`;

      const response = await fetch(url, {
        method: id === undefined ? "POST" : "PUT",
        body: data,
      });


      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to save product.");
      }

      setMessageType(result.type);
      setPupUpMessage(result.message);
      closeMessage();

      if (id === undefined) {
        setFormData({
          name: "",
          brand: "",
          categoryId: "",
          price: "",
          oldPrice: "",
          description: "",
          stock: "",
          isFeatured: false,
        });

        setImage(null);
      }
    } catch (error) {
      console.error(error);

      setMessageType("error");
      setPupUpMessage(error.message || "Failed to save product.");
      closeMessage();
    }
  };

  return (
    <section className="product-form">
      <div className="section-heading">
        <h2>{id === undefined ? "Add Product" : "Edit Product"}</h2>

        <p>
          {id === undefined
            ? "Create a new product."
            : "Update product information."}
        </p>

        <hr className="line" />
      </div>

      <div
        className={`pup-up-message ${
          pupUpMessage ? "active" : ""
        } ${messageType}`}
      >
        <p>{pupUpMessage}</p>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-grid">

          <div className="product-form-group">
            <label htmlFor="name">Product Name</label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter product name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="product-form-group">
            <label htmlFor="brand">Brand</label>

            <input
              id="brand"
              name="brand"
              type="text"
              placeholder="Enter brand"
              value={formData.brand}
              onChange={handleChange}
            />
          </div>

          <div className="product-form-group">
            <label htmlFor="categoryId">Category</label>

            <select
              id="categoryId"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
            >
              <option value="" disabled>
                Select category
              </option>

              <option value="1">Laptops</option>
              <option value="2">Phones</option>
              <option value="3">Audio</option>
              <option value="4">Accessories</option>
              <option value="5">Monitors</option>
            </select>
          </div>

          <div className="product-form-group">
            <label htmlFor="price">Price</label>

            <input
              id="price"
              name="price"
              type="number"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          <div className="product-form-group">
            <label htmlFor="oldPrice">Old Price</label>

            <input
              id="oldPrice"
              name="oldPrice"
              type="number"
              placeholder="Enter old price"
              value={formData.oldPrice}
              onChange={handleChange}
            />
          </div>

          <div className="product-form-group">
            <label htmlFor="stock">Stock</label>

            <input
              id="stock"
              name="stock"
              type="number"
              placeholder="Enter stock quantity"
              value={formData.stock}
              onChange={handleChange}
            />
          </div>

          <div className="product-form-group full">
            <label htmlFor="description">Description</label>

            <textarea
              id="description"
              name="description"
              placeholder="Enter product description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="product-form-group full">
            <label htmlFor="image">Product Image</label>

            <input
              id="image"
              name="image"
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleImageChange}
              className="file-input"
            />
          </div>

          <label className="featured-checkbox">
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
            />

            <span>Featured Product</span>
          </label>
        </div>

        <button type="submit" className="form-submit">
          {id === undefined ? "Create Product" : "Update Product"}
        </button>
      </form>
    </section>
  );
}

export default ProductForm;