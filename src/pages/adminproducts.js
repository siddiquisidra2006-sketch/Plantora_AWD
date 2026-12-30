import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./adminproducts.css";

function AdminProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    category: "Plants",
    price: "",
    stock: "",
    image: "",
    description: "",
  });

  // GET PRODUCTS FROM MONGODB

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/products"
      );

      const data = await response.json();

      if (response.ok) {
        setProducts(data);
      } else {
        alert(data.message || "Unable to load products.");
      }
    } catch (error) {
      console.error("Error loading products:", error);
      alert("Backend is not running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // FORM CHANGE

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // OPEN ADD FORM

  const openAddForm = () => {
    setEditingId(null);

    setFormData({
      name: "",
      category: "Plants",
      price: "",
      stock: "",
      image: "",
      description: "",
    });

    setShowForm(true);
  };

  // EDIT PRODUCT

  const editProduct = (product) => {
    setEditingId(product._id);

    setFormData({
      name: product.name || "",
      category: product.category || "Plants",
      price: product.price || "",
      stock: product.stock || "",
      image: product.image || "",
      description: product.description || "",
    });

    setShowForm(true);
  };

  // DELETE PRODUCT

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to delete product.");
        return;
      }

      setProducts((previousProducts) =>
        previousProducts.filter(
          (product) => product._id !== id
        )
      );

      alert("Product deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete product.");
    }
  };

  // ADD / UPDATE PRODUCT

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.price ||
      formData.stock === ""
    ) {
      alert("Please fill all product details.");
      return;
    }

    const productData = {
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      stock: Number(formData.stock),
      image: formData.image,
      description: formData.description,
    };

    try {
      let response;

      if (editingId) {
        // UPDATE

        response = await fetch(
          `http://localhost:5000/api/products/${editingId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(productData),
          }
        );
      } else {
        // ADD

        response = await fetch(
          "http://localhost:5000/api/products",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(productData),
          }
        );
      }

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to save product.");
        return;
      }

      if (editingId) {
        setProducts((previousProducts) =>
          previousProducts.map((product) =>
            product._id === editingId ? data : product
          )
        );

        alert("Product updated successfully!");
      } else {
        setProducts((previousProducts) => [
          data,
          ...previousProducts,
        ]);

        alert("Product added successfully!");
      }

      setShowForm(false);

      setFormData({
        name: "",
        category: "Plants",
        price: "",
        stock: "",
        image: "",
        description: "",
      });

      setEditingId(null);

    } catch (error) {
      console.error("Save product error:", error);
      alert("Unable to save product.");
    }
  };

  // FILTER PRODUCTS

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category?.toLowerCase() ===
        category.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="admin-products-page">

      {/* HEADER */}

      <div className="admin-products-header">

        <div>
          <span>ADMINISTRATION</span>

          <h1>Manage Products</h1>

          <p>
            Add, edit and manage your Plantora products.
          </p>
        </div>

        <button
          className="add-product-btn"
          onClick={openAddForm}
        >
          + ADD PRODUCT
        </button>

      </div>


      {/* SEARCH */}

      <div className="product-tools">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="All">
            All Categories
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

          <option value="Tools">
            Tools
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

        <div className="product-count">
          {filteredProducts.length} PRODUCTS
        </div>

      </div>


      {/* FORM */}

      {showForm && (

        <div className="product-form-card">

          <div className="form-card-heading">

            <div>

              <span>
                {editingId
                  ? "EDIT PRODUCT"
                  : "NEW PRODUCT"}
              </span>

              <h2>
                {editingId
                  ? "Update Product"
                  : "Add New Product"}
              </h2>

            </div>

            <button
              className="close-form"
              onClick={() =>
                setShowForm(false)
              }
            >
              ×
            </button>

          </div>


          <form onSubmit={handleSubmit}>

            <div className="admin-form-grid">

              {/* NAME */}

              <div>

                <label>PRODUCT NAME</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter product name"
                  value={formData.name}
                  onChange={handleChange}
                />

              </div>


              {/* CATEGORY */}

              <div>

                <label>CATEGORY</label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >

                  <option>Plants</option>
                  <option>Seeds</option>
                  <option>Pots & Planters</option>
                  <option>Soil</option>
                  <option>Fertilizers</option>
                  <option>Tools</option>
                  <option>Watering</option>
                  <option>Pest Control</option>
                  <option>Gardening Decor</option>

                </select>

              </div>


              {/* PRICE */}

              <div>

                <label>PRICE (₹)</label>

                <input
                  type="number"
                  name="price"
                  placeholder="Enter price"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                />

              </div>


              {/* STOCK */}

              <div>

                <label>STOCK</label>

                <input
                  type="number"
                  name="stock"
                  placeholder="Enter stock quantity"
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                />

              </div>


              {/* IMAGE */}

              <div>

                <label>IMAGE PATH</label>

                <input
                  type="text"
                  name="image"
                  placeholder="/images/p1.jpg"
                  value={formData.image}
                  onChange={handleChange}
                />

              </div>


              {/* DESCRIPTION */}

              <div className="description-field">

                <label>DESCRIPTION</label>

                <textarea
                  name="description"
                  placeholder="Enter product description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                />

              </div>

            </div>


            <div className="form-buttons">

              <button
                type="button"
                className="cancel-btn"
                onClick={() =>
                  setShowForm(false)
                }
              >
                CANCEL
              </button>

              <button
                type="submit"
                className="save-product-btn"
              >
                {editingId
                  ? "UPDATE PRODUCT"
                  : "SAVE PRODUCT"}
              </button>

            </div>

          </form>

        </div>

      )}


      {/* PRODUCT TABLE */}

      <div className="products-table-card">

        <div className="table-heading">

          <div>

            <span>CATALOG</span>

            <h2>All Products</h2>

          </div>

          <button
            className="refresh-product-btn"
            onClick={fetchProducts}
          >
            ↻ REFRESH
          </button>

        </div>


        {loading ? (

          <div className="no-products">

            <h3>Loading products...</h3>

            <p>
              Please wait while products are loaded
              from MongoDB.
            </p>

          </div>

        ) : filteredProducts.length === 0 ? (

          <div className="no-products">

            <h3>No products found</h3>

            <p>
              Try another search or add a new product.
            </p>

          </div>

        ) : (

          <div className="table-wrapper">

            <table>

              <thead>

                <tr>

                  <th>PRODUCT</th>
                  <th>CATEGORY</th>
                  <th>PRICE</th>
                  <th>STOCK</th>
                  <th>ACTION</th>

                </tr>

              </thead>


              <tbody>

                {filteredProducts.map(
                  (product) => (

                    <tr key={product._id}>

                      <td>

                        <strong>
                          {product.name}
                        </strong>

                      </td>


                      <td>

                        <span className="category-badge">
                          {product.category}
                        </span>

                      </td>


                      <td>
                        ₹{Number(product.price).toFixed(2)}
                      </td>


                      <td>

                        <span
                          className={
                            product.stock === 0
                              ? "stock-out"
                              : product.stock < 10
                              ? "stock-low"
                              : "stock-good"
                          }
                        >
                          {product.stock}
                        </span>

                      </td>


                      <td>

                        <button
                          className="edit-btn"
                          onClick={() =>
                            editProduct(product)
                          }
                        >
                          EDIT
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            deleteProduct(
                              product._id
                            )
                          }
                        >
                          DELETE
                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>


      {/* BACK BUTTON */}

      <button
        className="admin-products-back"
        onClick={() => navigate("/admin")}
      >
        ← BACK TO ADMIN DASHBOARD
      </button>

    </div>
  );
}

export default AdminProducts;