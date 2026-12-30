import React from "react";
import { useNavigate } from "react-router-dom";
import "./supplier.css";

function Supplier() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("plantoraUser"));

  const [productCount, setProductCount] = React.useState(0);
  const [totalStock, setTotalStock] = React.useState(0);
  const [pendingOrders, setPendingOrders] = React.useState(0);

  React.useEffect(() => {
  const fetchSupplierStats = async () => {
    try {
      if (!user?._id) return;

      // Fetch supplier products
      const productResponse = await fetch(
        `http://localhost:5000/api/products/supplier/${user._id}`
      );

      const products = await productResponse.json();

      if (productResponse.ok) {
        setProductCount(products.length);

        const stock = products.reduce(
          (total, product) =>
            total + Number(product.quantity || 0),
          0
        );

        setTotalStock(stock);
      }

      // Fetch supplier orders
      const orderResponse = await fetch(
        `http://localhost:5000/api/orders/supplier/${user._id}`
      );

      const orders = await orderResponse.json();

      if (orderResponse.ok) {
        const pending = orders.filter(
          (order) =>
            !order.status ||
            order.status.toLowerCase() === "pending"
        ).length;

        setPendingOrders(pending);
      }

    } catch (error) {
      console.error("Error fetching supplier dashboard stats:", error);
    }
  };

  fetchSupplierStats();
}, [user?._id]);
  const handleLogout = () => {
    localStorage.removeItem("plantoraUser");
    window.dispatchEvent(new Event("plantoraLogout"));
    navigate("/login");
  };

  return (
    <div className="supplier-page">

      {/* TOP */}
      <div className="supplier-top">
        <div>
          <span>PLANTORA SUPPLIER</span>
          <h1>Supplier Dashboard</h1>
          <p>Manage your products and supplier activities.</p>
        </div>

        <div className="supplier-user">
          <span>LOGGED IN AS</span>

          <strong>
            {user?.name || "Supplier"}
          </strong>

          <button onClick={handleLogout}>
            LOGOUT
          </button>
        </div>
      </div>

      {/* WELCOME */}
      <div className="supplier-welcome">
        <div>
          <span>WELCOME</span>

          <h2>
            {user?.businessName || "Your Business"}
          </h2>

          <p>
            Keep your Plantora products updated and manage your
            supplier information from one place.
          </p>
        </div>
      </div>

      {/* CARDS */}
      <div className="supplier-cards">

        {/* PRODUCTS */}
        <div className="supplier-card">
          <div className="supplier-icon">♧</div>

          <span>PRODUCTS</span>

          <h2>My Products</h2>

          <p>
            Add new products and manage your existing nursery items.
          </p>

          <button
            onClick={() => navigate("/supplier/products")}
          >
            MANAGE PRODUCTS →
          </button>
        </div>

        {/* STOCK */}
        <div className="supplier-card">
          <div className="supplier-icon">♧</div>

          <span>STOCK</span>

          <h2>Stock Management</h2>

          <p>
            Check available stock and update product quantities.
          </p>

          <button
            onClick={() => navigate("/supplier/stock")}
          >
            MANAGE STOCK →
          </button>
        </div>

        {/* ORDERS */}
        <div className="supplier-card">
          <div className="supplier-icon">♡</div>

          <span>ORDERS</span>

          <h2>Product Orders</h2>

          <p>
            View orders containing your supplied products.
          </p>

          <button
            onClick={() => navigate("/supplier/orders")}
          >
            VIEW ORDERS →
          </button>
        </div>

      </div>

      {/* SUMMARY */}
      <div className="supplier-summary">

        <div>
          <span>MY PRODUCTS</span>
          <strong>{productCount}</strong>
        </div>

        <div>
          <span>AVAILABLE STOCK</span>
          <strong>{totalStock}</strong>
        </div>

        <div>
          <span>PENDING ORDERS</span>
          <strong>{pendingOrders}</strong>
        </div>

      </div>

    </div>
  );
}

export default Supplier;