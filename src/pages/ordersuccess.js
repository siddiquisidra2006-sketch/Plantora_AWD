import React from "react";
import { Link } from "react-router-dom";
import "./ordersuccess.css";

function OrderSuccess() {

  const savedOrder =
    JSON.parse(localStorage.getItem("plantoraOrder")) || null;

  const orderNumber =
    savedOrder?.orderNumber || "N/A";

  const total =
    savedOrder?.total || 0;

  const paymentMethod =
    savedOrder?.paymentMethod || "cod";

  const orderDate =
    savedOrder?.createdAt
      ? new Date(savedOrder.createdAt).toLocaleDateString("en-IN")
      : "Today";

  return (

    <div className="success-page">

      <div className="success-card">

        {/* SUCCESS ICON */}

        <div className="success-icon">
          ✓
        </div>


        <p className="success-small-title">
          PLANTORA
        </p>


        <h1>
          Order Placed Successfully!
        </h1>


        <p className="success-message">
          Thank you for choosing Plantora. Your plants and
          gardening essentials are on their way to you.
        </p>


        {/* ORDER NUMBER */}

        <div className="order-number-box">

          <span>
            ORDER NUMBER
          </span>

          <strong>
            {orderNumber}
          </strong>

        </div>


        {/* ORDER DETAILS */}

        <div className="success-details">

          <div>

            <span>
              ORDER DATE
            </span>

            <strong>
              {orderDate}
            </strong>

          </div>


          <div>

            <span>
              PAYMENT
            </span>

            <strong>
              {paymentMethod === "upi"
                ? "UPI / Online Payment"
                : "Cash on Delivery"}
            </strong>

          </div>


          <div>

            <span>
              ORDER TOTAL
            </span>

            <strong>
              ₹{Number(total).toFixed(2)}
            </strong>

          </div>

        </div>


        {/* ACTIONS */}

        <div className="success-actions">

          <Link
            to="/products"
            className="success-shop-btn"
          >
            CONTINUE SHOPPING →
          </Link>


          <Link
            to="/profile"
            className="success-home-btn"
          >
            VIEW MY ORDERS
          </Link>

        </div>


        <p className="success-footer">
          🌱 Thank you for growing with Plantora.
        </p>

      </div>

    </div>

  );
}

export default OrderSuccess;