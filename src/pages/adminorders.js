import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./adminorders.css";

function AdminOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/orders"
      );

      const data = await response.json();

      if (response.ok) {
        setOrders(data);
      } else {
        alert(data.message || "Unable to load orders.");
      }
    } catch (error) {
      console.error("Error loading orders:", error);
      alert("Backend is not running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/orders/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to update order.");
        return;
      }

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === id ? data : order
        )
      );

      alert("Order status updated successfully.");
    } catch (error) {
      console.error("Status update error:", error);
      alert("Unable to update order.");
    }
  };

  const filteredOrders = orders.filter((order) => {
    const searchText = search.toLowerCase();

    return (
      order.orderNumber
        ?.toLowerCase()
        .includes(searchText) ||
      order.customer?.name
        ?.toLowerCase()
        .includes(searchText) ||
      order.customer?.email
        ?.toLowerCase()
        .includes(searchText)
    );
  });

  return (
    <div className="admin-orders-page">

      {/* HEADER */}

      <div className="admin-orders-top">

        <div>
          <span>PLANTORA ADMIN</span>

          <h1>Manage Orders</h1>

          <p>
            View customer orders and manage order status.
          </p>
        </div>

        <button
          className="admin-back-btn"
          onClick={() => navigate("/admin")}
        >
          ← ADMIN DASHBOARD
        </button>

      </div>


      {/* SEARCH */}

      <div className="orders-toolbar">

        <div>
          <span>TOTAL ORDERS</span>
          <strong>{orders.length}</strong>
        </div>

        <input
          type="text"
          placeholder="Search order number, customer or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="refresh-orders-btn"
          onClick={fetchOrders}
        >
          ↻ REFRESH
        </button>

      </div>


      {/* ORDERS */}

      {loading ? (

        <div className="orders-loading">
          <h2>Loading orders...</h2>
          <p>Please wait while we load the orders.</p>
        </div>

      ) : filteredOrders.length === 0 ? (

        <div className="orders-empty">

          <div className="orders-empty-icon">
            ♧
          </div>

          <h2>No Orders Found</h2>

          <p>
            Customer orders will appear here after
            an order is placed.
          </p>

        </div>

      ) : (

        <div className="admin-orders-list">

          {filteredOrders.map((order) => (

            <div
              className="admin-order-card"
              key={order._id}
            >

              {/* ORDER HEADER */}

              <div className="admin-order-header">

                <div>

                  <span>ORDER NUMBER</span>

                  <h2>
                    {order.orderNumber}
                  </h2>

                </div>

                <div className="admin-order-date">

                  <span>ORDER DATE</span>

                  <strong>
                    {order.createdAt
                      ? new Date(
                          order.createdAt
                        ).toLocaleDateString("en-IN")
                      : "N/A"}
                  </strong>

                </div>

              </div>


              {/* CUSTOMER */}

              <div className="admin-order-customer">

                <div>

                  <span>CUSTOMER</span>

                  <strong>
                    {order.customer?.name || "N/A"}
                  </strong>

                </div>

                <div>

                  <span>EMAIL</span>

                  <strong>
                    {order.customer?.email || "N/A"}
                  </strong>

                </div>

                <div>

                  <span>PHONE</span>

                  <strong>
                    {order.customer?.phone || "N/A"}
                  </strong>

                </div>

              </div>


              {/* PRODUCTS */}

              <div className="admin-order-products">

                <span>ORDER ITEMS</span>

                {order.items?.map((item, index) => (

                  <div
                    className="admin-order-product"
                    key={index}
                  >

                    <img
                      src={
                        item.image
                          ? `http://localhost:3000${item.image}`
                          : "/logo192.png"
                      }
                      alt={item.name}
                    />

                    <div>

                      <strong>
                        {item.name}
                      </strong>

                      <small>
                        Qty: {item.quantity}
                      </small>

                    </div>

                    <b>
                      ₹
                      {(
                        Number(item.price) *
                        Number(item.quantity)
                      ).toFixed(2)}
                    </b>

                  </div>

                ))}

              </div>


              {/* BOTTOM */}

              <div className="admin-order-bottom">

                <div className="admin-order-payment">

                  <span>PAYMENT</span>

                  <strong>
                    {order.paymentMethod === "upi"
                      ? "UPI / Online Payment"
                      : "Cash on Delivery"}
                  </strong>

                </div>


                <div className="admin-order-total">

                  <span>TOTAL</span>

                  <strong>
                    ₹{Number(order.total).toFixed(2)}
                  </strong>

                </div>


                <div className="admin-status">

                  <span>ORDER STATUS</span>

                  <select
                    value={order.status || "Placed"}
                    onChange={(e) =>
                      updateStatus(
                        order._id,
                        e.target.value
                      )
                    }
                  >

                    <option value="Placed">
                      Placed
                    </option>

                    <option value="Confirmed">
                      Confirmed
                    </option>

                    <option value="Processing">
                      Processing
                    </option>

                    <option value="Shipped">
                      Shipped
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>

                  </select>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default AdminOrders;