import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./supplierproducts.css";

function SupplierProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("plantoraUser"));

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
        const user = JSON.parse(
  localStorage.getItem("plantoraUser")
);
      const response = await fetch(
  `http://localhost:5000/api/products/supplier/${user._id}`
);

      const data = await response.json();

      if (response.ok && Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Error loading products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Product deleted successfully.");
        fetchProducts();
      } else {
        alert(data.message || "Unable to delete product.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Server error while deleting product.");
    }
  };

  return (
    <div className="supplier-products-page">

      {/* TOP */}
      <div className="supplier-products-top">

        <div>
          <span>PLANTORA SUPPLIER</span>

          <h1>My Products</h1>

          <p>
            Manage the nursery products supplied by your business.
          </p>
        </div>

        <div className="supplier-products-actions">

          <button
            className="back-btn"
            onClick={() => navigate("/supplier")}
          >
            ← DASHBOARD
          </button>

          <button
            className="add-product-btn"
            onClick={() => navigate("/supplier/products/add")}
          >
            + ADD PRODUCT
          </button>

        </div>

      </div>


      {/* SUPPLIER INFORMATION */}
      <div className="supplier-info-box">

        <div>
          <span>SUPPLIER</span>

          <strong>
            {user?.businessName || user?.name || "Supplier"}
          </strong>
        </div>

        <div>
          <span>PRODUCTS</span>

          <strong>
            {products.length}
          </strong>
        </div>

      </div>


      {/* PRODUCTS */}
      <div className="products-section">

        <div className="section-heading">

          <div>
            <span>PRODUCT MANAGEMENT</span>

            <h2>My Nursery Products</h2>
          </div>

          <button
            onClick={() => navigate("/supplier/products/add")}
          >
            + ADD PRODUCT
          </button>

        </div>


        {loading ? (

          <div className="supplier-loading">
            Loading products...
          </div>

        ) : products.length === 0 ? (

          <div className="supplier-empty">

            <div className="empty-icon">
              ♧
            </div>

            <h3>
              No products found
            </h3>

            <p>
              Start adding products to your Plantora supplier account.
            </p>

            <button
              onClick={() => navigate("/supplier/products/add")}
            >
              ADD YOUR FIRST PRODUCT
            </button>

          </div>

        ) : (

          <div className="supplier-products-table-wrapper">

            <table className="supplier-products-table">

              <thead>

                <tr>
                  <th>IMAGE</th>
                  <th>PRODUCT</th>
                  <th>CATEGORY</th>
                  <th>PRICE</th>
                  <th>STOCK</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>

              </thead>

              <tbody>

                {products.map((product) => (

                  <tr key={product._id}>

                    <td>

                      <img
                        src={
                          product.image?.startsWith("/")
                            ? product.image
                            : `/images/${product.image}`
                        }
                        alt={product.name}
                        className="supplier-product-image"
                      />

                    </td>

                    <td>
                      <strong>
                        {product.name}
                      </strong>
                    </td>

                    <td>
                      {product.category || "—"}
                    </td>

                    <td>
                      ₹{Number(product.price || 0).toFixed(2)}
                    </td>

                    <td>
                      {product.quantity ?? 0}
                    </td>

                    <td>

                      <span
                        className={
                          product.status === "Active" ||
                          product.status === 1
                            ? "status-active"
                            : "status-inactive"
                        }
                      >
                        {product.status === "Active" ||
                        product.status === 1
                          ? "Active"
                          : "Inactive"}
                      </span>

                    </td>

                    <td>

                      <div className="product-actions">

                        <button
                          className="edit-btn"
                          onClick={() =>
                            navigate(
                              `/supplier/products/edit/${product._id}`
                            )
                          }
                        >
                          EDIT
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            handleDelete(product._id)
                          }
                        >
                          DELETE
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default SupplierProducts;