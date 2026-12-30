import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./supplierorders.css";

function SupplierOrders() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("plantoraUser")
  );

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSupplierOrders = async () => {
      try {
        if (!user?._id) {
          setLoading(false);
          return;
        }

        const response = await fetch(
          `http://localhost:5000/api/orders/supplier/${user._id}`
        );

        const data = await response.json();

        if (response.ok) {
          setOrders(data);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching supplier orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSupplierOrders();
  }, [user?._id]);

  return (
    <div className="supplier-orders-page">

      <div className="supplier-orders-header">
        <div>
          <span>PLANTORA SUPPLIER</span>
          <h1>Product Orders</h1>
          <p>
            View customer orders containing your products.
          </p>
        </div>

        <button
          className="supplier-back-btn"
          onClick={() => navigate("/supplier")}
        >
          ← BACK TO DASHBOARD
        </button>
      </div>

      <div className="supplier-order-summary">

        <div className="supplier-order-summary-card">
          <span>TOTAL ORDERS</span>
          <strong>{orders.length}</strong>
        </div>

        <div className="supplier-order-summary-card">
          <span>PENDING</span>
          <strong>
            {
              orders.filter(
                (order) =>
                  !order.status ||
                  order.status.toLowerCase() === "pending"
              ).length
            }
          </strong>
        </div>

        <div className="supplier-order-summary-card">
          <span>COMPLETED</span>
          <strong>
            {
              orders.filter(
                (order) =>
                  order.status &&
                  order.status.toLowerCase() === "delivered"
              ).length
            }
          </strong>
        </div>

      </div>

      <div className="supplier-orders-container">

        {loading ? (
          <div className="supplier-empty">
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="supplier-empty">
            <div className="supplier-empty-icon">📦</div>

            <h2>No Product Orders</h2>

            <p>
              No customer orders containing your products
              have been placed yet.
            </p>
          </div>
        ) : (
          orders.map((order) => (
            <div
              className="supplier-order-card"
              key={order._id}
            >

              <div className="supplier-order-top">

                <div>
                  <span>ORDER ID</span>
                  <h2>
                    #{order._id.slice(-8).toUpperCase()}
                  </h2>
                </div>

                <div className="supplier-order-status">
                  <span>STATUS</span>
                  <strong>
                    {order.status || "Pending"}
                  </strong>
                </div>

              </div>

              <div className="supplier-customer-info">

                <div>
                  <span>CUSTOMER</span>
                  <strong>
                    {order.customerName ||
                      order.name ||
                      order.customer?.name ||
                      "Customer"}
                  </strong>
                </div>

                <div>
                  <span>EMAIL</span>
                  <strong>
                    {order.email ||
                      order.customerEmail ||
                      order.customer?.email ||
                      "-"}
                  </strong>
                </div>

                <div>
                  <span>ORDER DATE</span>
                  <strong>
                    {order.createdAt
                      ? new Date(
                          order.createdAt
                        ).toLocaleDateString()
                      : "-"}
                  </strong>
                </div>

              </div>

              <div className="supplier-order-products">

                <h3>ORDER PRODUCTS</h3>

                {order.items?.map((item, index) => (
                  <div
                    className="supplier-order-product"
                    key={index}
                  >

                    <div className="supplier-product-info">

                      {item.image && (
                        <img
                          src={
                            item.image.startsWith("/")
                              ? item.image
                              : `/images/${item.image}`
                          }
                          alt={item.name}
                        />
                      )}

                      <div>
                        <strong>
                          {item.name ||
                            item.productName ||
                            "Product"}
                        </strong>

                        <span>
                          Quantity: {item.quantity || 1}
                        </span>
                      </div>

                    </div>

                    <strong>
                      ₹
                      {(
                        Number(item.price || 0) *
                        Number(item.quantity || 1)
                      ).toFixed(2)}
                    </strong>

                  </div>
                ))}

              </div>

              <div className="supplier-order-bottom">

                <span>ORDER TOTAL</span>

                <strong>
                  ₹
                  {Number(
                    order.total ||
                      order.totalAmount ||
                      order.amount ||
                      0
                  ).toFixed(2)}
                </strong>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default SupplierOrders;