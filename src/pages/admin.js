import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

function Admin() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    customers: 0,
    suppliers: 0,
  });

  const user = JSON.parse(
    localStorage.getItem("plantoraUser")
  );

  /* =====================================================
     GET ADMIN STATISTICS
     ===================================================== */

  useEffect(() => {

    const fetchStats = async () => {

      try {

        const response = await fetch(
          "http://localhost:5000/api/admin/stats"
        );

        const data = await response.json();

        if (response.ok) {

          setStats({
            products: data.products || 0,
            orders: data.orders || 0,
            customers: data.customers || 0,
            suppliers: data.suppliers || 0,
          });

        }

      } catch (error) {

        console.error(
          "Error loading admin statistics:",
          error
        );

      }

    };

    fetchStats();

  }, []);


  /* =====================================================
     LOGOUT
     ===================================================== */

  const handleLogout = () => {

    localStorage.removeItem("plantoraUser");

    window.dispatchEvent(
      new Event("plantoraLogout")
    );

    navigate("/login");

  };


  return (

    <div className="admin-page">

      <div className="admin-top">

        <div>

          <span>
            PLANTORA ADMIN
          </span>

          <h1>
            Admin Dashboard
          </h1>

          <p>
            Manage your Plantora nursery store.
          </p>

        </div>


        <div className="admin-user">

          <span>
            LOGGED IN AS
          </span>

          <strong>
            {user?.name || "Admin"}
          </strong>

          <button onClick={handleLogout}>
            LOGOUT
          </button>

        </div>

      </div>


      {/* ================= ADMIN CARDS ================= */}

      <div className="admin-cards">

        {/* PRODUCTS */}

        <div className="admin-card">

          <div className="admin-card-icon">
            ♧
          </div>

          <span>
            PRODUCTS
          </span>

          <h2>
            Manage Products
          </h2>

          <p>
            Add, edit and remove plants and gardening products.
          </p>

          <button
            onClick={() =>
              navigate("/admin/products")
            }
          >
            MANAGE PRODUCTS →
          </button>

        </div>


        {/* ORDERS */}

        <div className="admin-card">

          <div className="admin-card-icon">
            ♧
          </div>

          <span>
            ORDERS
          </span>

          <h2>
            Manage Orders
          </h2>

          <p>
            View customer orders and update order status.
          </p>

          <button
            onClick={() =>
              navigate("/admin/orders")
            }
          >
            VIEW ORDERS →
          </button>

        </div>


        {/* CUSTOMERS */}

        <div className="admin-card">

          <div className="admin-card-icon">
            ♡
          </div>

          <span>
            CUSTOMERS
          </span>

          <h2>
            Manage Customers
          </h2>

          <p>
            View and manage registered customer accounts.
          </p>

          <button
            onClick={() =>
              navigate("/admin/customers")
            }
          >
            VIEW CUSTOMERS →
          </button>

        </div>


        {/* SUPPLIERS */}

        <div className="admin-card">

          <div className="admin-card-icon">
            ✦
          </div>

          <span>
            SUPPLIERS
          </span>

          <h2>
            Manage Suppliers
          </h2>

          <p>
            Manage suppliers and their product information.
          </p>

          <button
            onClick={() =>
              navigate("/admin/suppliers")
            }
          >
            VIEW SUPPLIERS →
          </button>

        </div>

      </div>


      {/* ================= REAL DATABASE SUMMARY ================= */}

      <div className="admin-summary">

        <div>

          <span>
            TOTAL PRODUCTS
          </span>

          <strong>
            {stats.products}
          </strong>

        </div>


        <div>

          <span>
            TOTAL ORDERS
          </span>

          <strong>
            {stats.orders}
          </strong>

        </div>


        <div>

          <span>
            CUSTOMERS
          </span>

          <strong>
            {stats.customers}
          </strong>

        </div>


        <div>

          <span>
            SUPPLIERS
          </span>

          <strong>
            {stats.suppliers}
          </strong>

        </div>

      </div>

    </div>

  );
}

export default Admin;