
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CategoryForm from "../Form/CategoryForm";
const API_URL = "http://localhost:5182/api/categories";

function CategoryFormPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // هنگام ویرایش، دسته‌بندی از طریق navigation state دریافت می‌شود.
  const category = location.state?.category ?? null;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async (name) => {
    setLoading(true);
    setError("");

    try {
      const isEditing = Boolean(category);

      const response = await fetch(
        isEditing
          ? `${API_URL}/${category.id}`
          : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save category."
        );
      }

      navigate("/admin/categories", {
        state: {
          message: data.message || "Category saved successfully.",
        },
      });
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <p role="alert" className="category-page-error">
          {error}
        </p>
      )}

      {loading && <p>Saving category...</p>}

      <CategoryForm
        key={category?.id ?? "new-category"}
        category={category}
        onSave={handleSave}
        onCancel={() => navigate("/admin/categories")}
      />
    </div>
  );
}

export default CategoryFormPage;
