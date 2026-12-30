import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./supplierproducts.css";

function SupplierEditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    image: "",
    description: "",
    status: "Active",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
useEffect(() => {
  const fetchProduct = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:5000/api/products/${id}`
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Product not found.");
        navigate("/supplier/products");
        return;
      }

      setFormData({
        name: data.name || "",
        category: data.category || "",
        price: data.price ?? "",
        quantity: data.quantity ?? 0,
        image: data.image || "",
        description: data.description || "",
        status:
          data.status === 1 || data.status === "1"
            ? "Active"
            : data.status || "Active",
      });
    } catch (error) {
      console.error("Error loading product:", error);
      alert("Unable to load product.");
      navigate("/supplier/products");
    } finally {
      setLoading(false);
    }
  };

  if (id) {
    fetchProduct();
  }
}, [id, navigate]);
  

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.category || !formData.price) {
      alert("Please fill Product Name, Category and Price.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            category: formData.category,
            price: Number(formData.price),
            quantity: Number(formData.quantity || 0),
            image: formData.image,
            description: formData.description,
            status: formData.status,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Product updated successfully!");
        navigate("/supplier/products");
      } else {
        alert(data.message || "Unable to update product.");
      }
    } catch (error) {
      console.error("Update product error:", error);
      alert("Server error while updating product.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="supplier-products-page">
        <div className="supplier-loading">
          Loading product...
        </div>
      </div>
    );
  }

  return (
    <div className="supplier-products-page">

      {/* TOP */}

      <div className="supplier-products-top">

        <div>
          <span>PLANTORA SUPPLIER</span>

          <h1>Edit Product</h1>

          <p>
            Update the information of your nursery product.
          </p>
        </div>

        <div className="supplier-products-actions">

          <button
            className="back-btn"
            onClick={() => navigate("/supplier/products")}
          >
            ← BACK
          </button>

        </div>

      </div>


      {/* FORM */}

      <div className="supplier-form-card">

        <form onSubmit={handleSubmit}>

          {/* PRODUCT NAME */}

          <div className="form-group">

            <label>PRODUCT NAME</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
            />

          </div>


          {/* CATEGORY + PRICE */}

          <div className="form-row">

            <div className="form-group">

              <label>CATEGORY</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >

                <option value="">
                  Select Category
                </option>

                <option value="Plants">
                  Plants
                </option>

                <option value="Seeds">
                  Seeds
                </option>

                <option value="Pots & Planters">
                  Pots & Planters
                </option>

                <option value="Soil">
                  Soil
                </option>

                <option value="Fertilizers">
                  Fertilizers
                </option>

                <option value="Garden Tools">
                  Garden Tools
                </option>

                <option value="Watering">
                  Watering
                </option>

                <option value="Pest Control">
                  Pest Control
                </option>

                <option value="Gardening Decor">
                  Gardening Decor
                </option>

              </select>

            </div>


            <div className="form-group">

              <label>PRICE (₹)</label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                min="0"
              />

            </div>

          </div>


          {/* QUANTITY + STATUS */}

          <div className="form-row">

            <div className="form-group">

              <label>QUANTITY</label>

              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Enter stock quantity"
                min="0"
              />

            </div>


            <div className="form-group">

              <label>STATUS</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>

              </select>

            </div>

          </div>


          {/* IMAGE */}

          <div className="form-group">

            <label>IMAGE PATH</label>

            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="/images/product.jpg"
            />

            <small>
              Example: /images/f1.jpg
            </small>

          </div>


          {/* DESCRIPTION */}

          <div className="form-group">

            <label>DESCRIPTION</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="5"
            />

          </div>


          {/* BUTTONS */}

          <div className="form-buttons">

            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/supplier/products")}
            >
              CANCEL
            </button>

            <button
              type="submit"
              className="save-btn"
              disabled={saving}
            >
              {saving ? "SAVING..." : "SAVE CHANGES"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default SupplierEditProduct;