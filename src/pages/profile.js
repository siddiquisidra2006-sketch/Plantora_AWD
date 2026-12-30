import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./profile.css";

function Profile() {
  const navigate = useNavigate();

  const savedUser = localStorage.getItem("plantoraUser");
  const user = savedUser ? JSON.parse(savedUser) : null;

  const role = (user?.role || "customer").toLowerCase();

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const isCustomer = role === "customer";
  const isAdmin = role === "admin";
  const isSupplier = role === "supplier";

  useEffect(() => {
    if (!isCustomer || !user?.email) {
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoadingOrders(true);

        const response = await fetch(
          `http://localhost:5000/api/orders/customer/${encodeURIComponent(
            user.email
          )}`
        );

        const data = await response.json();

        if (response.ok && Array.isArray(data)) {
          setOrders(data);
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.error("Error loading orders:", error);
        setOrders([]);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchOrders();
  }, [isCustomer, user?.email]);

  const handleLogout = () => {
    localStorage.removeItem("plantoraUser");
    localStorage.removeItem("plantoraOrder");

    window.dispatchEvent(new Event("plantoraLogout"));

    navigate("/");
  };

  if (!user) {
    return (
      <div className="profile-login-page">
        <div className="profile-login-box">
          <div className="profile-symbol">♡</div>

          <h2>LOGIN REQUIRED</h2>

          <p>
            Please login to view your profile.
          </p>

          <button onClick={() => navigate("/login")}>
            LOGIN
          </button>
        </div>
      </div>
    );
  }

  const formattedRole =
    role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <div className="profile-page">

      {/* PAGE HEADING */}
      <div className="profile-heading">

        <span>
          {isAdmin
            ? "PLANTORA ADMIN"
            : isSupplier
            ? "PLANTORA SUPPLIER"
            : "MY ACCOUNT"}
        </span>

        <h1>
          Welcome, {user.name || formattedRole}
        </h1>

        <p>
          {isAdmin
            ? "Manage your Plantora administrator account."
            : isSupplier
            ? "Manage your Plantora supplier account."
            : "Manage your account and view your Plantora orders."}
        </p>

      </div>

      <div className="profile-layout">

        {/* ACCOUNT DETAILS */}
        <section className="profile-card">

          <div className="card-heading">

            <div className="card-icon">
              {isAdmin ? "✦" : isSupplier ? "♧" : "♡"}
            </div>

            <div>
              <span>ACCOUNT</span>

              <h2>
                {isAdmin
                  ? "Admin Details"
                  : isSupplier
                  ? "Supplier Details"
                  : "Customer Details"}
              </h2>
            </div>

          </div>

          <div className="details-list">

            <div className="detail-row">
              <span>Name</span>
              <strong>
                {user.name || "Not available"}
              </strong>
            </div>

            <div className="detail-row">
              <span>Email</span>
              <strong>
                {user.email || "Not available"}
              </strong>
            </div>

            <div className="detail-row">
              <span>Account Type</span>
              <strong>
                {formattedRole}
              </strong>
            </div>

            <div className="detail-row">
              <span>Phone</span>
              <strong>
                {user.phone || "Not added"}
              </strong>
            </div>

            <div className="detail-row">
              <span>Address</span>
              <strong>
                {user.address || "Not added"}
              </strong>
            </div>

          </div>

        </section>


        {/* ADMIN PROFILE */}
        {isAdmin && (
          <section className="profile-card orders-card">

            <div className="card-heading">

              <div className="card-icon">
                ✦
              </div>

              <div>
                <span>ADMINISTRATION</span>
                <h2>Admin Dashboard</h2>
              </div>

            </div>

            <div className="no-orders">

              <div className="empty-order-icon">
                ✦
              </div>

              <h3>
                Manage Plantora
              </h3>

              <p>
                Manage products, orders, customers and suppliers.
              </p>

              <button
                onClick={() => navigate("/admin")}
              >
                ADMIN DASHBOARD
              </button>

            </div>

          </section>
        )}


        {/* SUPPLIER PROFILE */}
        {isSupplier && (
          <section className="profile-card orders-card">

            <div className="card-heading">

              <div className="card-icon">
                ♧
              </div>

              <div>
                <span>SUPPLIER</span>
                <h2>Supplier Dashboard</h2>
              </div>

            </div>

            <div className="no-orders">

              <div className="empty-order-icon">
                ♧
              </div>

              <h3>
                Manage Your Products
              </h3>

              <p>
                Manage supplier products and stock information.
              </p>

              <button
                onClick={() => navigate("/supplier")}
              >
                SUPPLIER DASHBOARD
              </button>

            </div>

          </section>
        )}


        {/* CUSTOMER ORDERS */}
        {isCustomer && (
          <section className="profile-card orders-card">

            <div className="card-heading">

              <div className="card-icon">
                ♧
              </div>

              <div>
                <span>SHOPPING</span>
                <h2>My Orders</h2>
              </div>

            </div>

            {loadingOrders ? (

              <div className="no-orders">

                <div className="empty-order-icon">
                  ⟳
                </div>

                <h3>
                  Loading orders...
                </h3>

                <p>
                  Please wait while we load your orders.
                </p>

              </div>

            ) : orders.length === 0 ? (

              <div className="no-orders">

                <div className="empty-order-icon">
                  ♧
                </div>

                <h3>
                  No orders yet
                </h3>

                <p>
                  Your Plantora orders will appear here.
                </p>

                <button
                  onClick={() => navigate("/products")}
                >
                  START SHOPPING
                </button>

              </div>

            ) : (

              <div className="orders-list">

                {orders.map((order) => (

                  <div
                    className="order-box"
                    key={order._id}
                  >

                    <div className="order-top">

                      <div>
                        <span>ORDER NUMBER</span>

                        <strong>
                          {order.orderNumber}
                        </strong>
                      </div>

                      <span className="order-status">
                        {order.status || "Placed"}
                      </span>

                    </div>

                    <div className="order-info">

                      <div>
                        <span>ORDER DATE</span>

                        <strong>
                          {order.createdAt
                            ? new Date(
                                order.createdAt
                              ).toLocaleDateString("en-IN")
                            : "Not available"}
                        </strong>
                      </div>

                      <div>
                        <span>ITEMS</span>

                        <strong>
                          {order.items
                            ? order.items.reduce(
                                (total, item) =>
                                  total +
                                  Number(item.quantity || 0),
                                0
                              )
                            : 0}
                        </strong>
                      </div>

                      <div>
                        <span>TOTAL</span>

                        <strong>
                          ₹
                          {Number(
                            order.total || 0
                          ).toFixed(2)}
                        </strong>
                      </div>

                    </div>

                    <button
                      className="view-order-btn"
                      onClick={() => {
                        localStorage.setItem(
                          "plantoraOrder",
                          JSON.stringify(order)
                        );

                        navigate("/order-success");
                      }}
                    >
                      VIEW ORDER
                    </button>

                  </div>

                ))}

              </div>

            )}

          </section>
        )}


        {/* LOGOUT */}
        <section className="logout-card">

          <div>

            <span>ACCOUNT SETTINGS</span>

            <h2>
              Ready to leave?
            </h2>

            <p>
              You can log out of your Plantora account here.
            </p>

          </div>

          <button onClick={handleLogout}>
            LOGOUT
          </button>

        </section>

      </div>

    </div>
  );
}

export default Profile;