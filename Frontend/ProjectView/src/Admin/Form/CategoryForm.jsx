
import { useEffect, useState } from "react";
import "../Styles/CategoryForm.css"
function CategoryForm({ category, onSave, onCancel }) {
  const [name, setName] = useState(category?.name ?? "");
  const [error, setError] = useState("");

  const isEditing = Boolean(category);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setName(category?.name ?? "");
    setError("");
  }, [category]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Category name is required.");
      return;
    }

    try {
      setError("");
      await onSave(trimmedName);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    }
  };

  return (
    <section className="category-form-page">
      <div className="category-form-card">
        <div className="category-form-heading">
          <span className="category-form-eyebrow">
            CATEGORY MANAGEMENT
          </span>

          <h2>
            {isEditing ? "Edit Category" : "Add Category"}
          </h2>

          <p>
            {isEditing
              ? "Update your product category details."
              : "Create a new category for your products."}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="category-form-field">
            <label htmlFor="category-name">
              Category Name
            </label>

            <input
              id="category-name"
              type="text"
              placeholder="e.g. Smartphones"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
              required
            />

            <span className="category-form-hint">
              Choose a clear and recognizable name.
            </span>
          </div>

          {error && (
            <p className="category-form-error" role="alert">
              {error}
            </p>
          )}

          <div className="category-form-actions">
            <button
              type="button"
              className="category-cancel-btn"
              onClick={onCancel}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="category-save-btn"
            >
              {isEditing ? "Save Changes" : "Create Category"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default CategoryForm;
