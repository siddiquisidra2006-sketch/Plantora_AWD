import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./supplierproducts.css";

function SupplierStock() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/products"
      );

      const data = await response.json();

      if (response.ok && Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Error loading stock:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (id, value) => {
    setProducts((previousProducts) =>
      previousProducts.map((product) =>
        product._id === id
          ? {
              ...product,
              quantity: value,
            }
          : product
      )
    );
  };

  const updateStock = async (product) => {
    const quantity = Number(product.quantity);

    if (isNaN(quantity) || quantity < 0) {
      alert("Please enter a valid stock quantity.");
      return;
    }

    try {
      setUpdatingId(product._id);

      const response = await fetch(
        `http://localhost:5000/api/products/${product._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: product.name,
            category: product.category,
            price: Number(product.price || 0),
            quantity: quantity,
            image: product.image || "",
            description: product.description || "",
            status: product.status || "Active",
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Stock updated successfully.");

        setProducts((previousProducts) =>
          previousProducts.map((item) =>
            item._id === product._id
              ? {
                  ...item,
                  quantity: quantity,
                }
              : item
          )
        );
      } else {
        alert(data.message || "Unable to update stock.");
      }
    } catch (error) {
      console.error("Stock update error:", error);
      alert("Server error while updating stock.");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStockStatus = (quantity) => {
    const stock = Number(quantity || 0);

    if (stock === 0) {
      return {
        text: "OUT OF STOCK",
        className: "stock-out",
      };
    }

    if (stock <= 5) {
      return {
        text: "LOW STOCK",
        className: "stock-low",
      };
    }

    return {
      text: "IN STOCK",
      className: "stock-good",
    };
  };

  const totalStock = products.reduce(
    (total, product) =>
      total + Number(product.quantity || 0),
    0
  );

  return (
    <div className="supplier-products-page">

      {/* HEADER */}

      <div className="supplier-products-top">

        <div>
          <span>PLANTORA SUPPLIER</span>

          <h1>Stock Management</h1>

          <p>
            Check available stock and update product quantities.
          </p>
        </div>

        <div className="supplier-products-actions">

          <button
            className="back-btn"
            onClick={() => navigate("/supplier")}
          >
            ← DASHBOARD
          </button>

        </div>

      </div>


      {/* STOCK SUMMARY */}

      <div className="supplier-info-box">

        <div>
          <span>TOTAL PRODUCTS</span>

          <strong>
            {products.length}
          </strong>
        </div>

        <div>
          <span>AVAILABLE STOCK</span>

          <strong>
            {totalStock}
          </strong>
        </div>

      </div>


      {/* STOCK TABLE */}

      <div className="products-section">

        <div className="section-heading">

          <div>
            <span>INVENTORY</span>

            <h2>Product Stock</h2>
          </div>

        </div>


        {loading ? (

          <div className="supplier-loading">
            Loading stock...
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
              Add products first to manage their stock.
            </p>

            <button
              onClick={() =>
                navigate("/supplier/products/add")
              }
            >
              ADD PRODUCT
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
                  <th>CURRENT STOCK</th>
                  <th>STOCK STATUS</th>
                  <th>UPDATE STOCK</th>
                </tr>

              </thead>

              <tbody>

                {products.map((product) => {

                  const stockStatus =
                    getStockStatus(product.quantity);

                  return (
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

                        <strong>
                          {Number(product.quantity || 0)}
                        </strong>

                      </td>

                      <td>

                        <span
                          className={stockStatus.className}
                        >
                          {stockStatus.text}
                        </span>

                      </td>

                      <td>

                        <div className="stock-update-box">

                          <input
                            type="number"
                            min="0"
                            value={product.quantity ?? 0}
                            onChange={(e) =>
                              handleQuantityChange(
                                product._id,
                                e.target.value
                              )
                            }
                          />

                          <button
                            onClick={() =>
                              updateStock(product)
                            }
                            disabled={
                              updatingId === product._id
                            }
                          >
                            {updatingId === product._id
                              ? "SAVING..."
                              : "UPDATE"}
                          </button>

                        </div>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default SupplierStock;