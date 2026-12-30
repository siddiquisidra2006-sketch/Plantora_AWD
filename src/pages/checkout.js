import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const cartItems =
    JSON.parse(localStorage.getItem("plantoraCart")) || [];

  const savedUser =
    JSON.parse(localStorage.getItem("plantoraUser")) || null;

  const [formData, setFormData] = useState({
    name: savedUser?.name || "",
    email: savedUser?.email || "",
    phone: savedUser?.phone || "",
    address: savedUser?.address || "",
    city: savedUser?.city || "",
    state: savedUser?.state || "",
    pincode: savedUser?.pincode || "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placingOrder, setPlacingOrder] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  const deliveryCharge =
    subtotal === 0 || subtotal >= 999 ? 0 : 49;

  const total = subtotal + deliveryCharge;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      navigate("/products");
      return;
    }

    setPlacingOrder(true);

    const order = {
      orderNumber:
        "PLT" + Date.now().toString().slice(-6),

      customer: formData,

      items: cartItems.map((item) => ({
        productId: item.id || item._id,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        image: item.image,
      })),

      subtotal: subtotal,

      delivery: deliveryCharge,

      total: total,

      paymentMethod: paymentMethod,

      status: "Placed",
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(order),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to place order"
        );
      }

      // Save latest order for Profile page
      localStorage.setItem(
        "plantoraOrder",
        JSON.stringify(data)
      );

      // Empty cart
      localStorage.removeItem("plantoraCart");

      alert("Order placed successfully! 🌱");

      navigate("/order-success");
    } catch (error) {
      console.error("Order error:", error);

      alert(
        "Unable to place order. Please make sure the backend is running."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="checkout-page">

      {/* HEADER */}
      <section className="checkout-hero">
        <p>PLANTORA SHOPPING</p>

        <h1>Checkout</h1>

        <span>
          Complete your details and place your order.
        </span>
      </section>


      {/* EMPTY CART */}
      {cartItems.length === 0 ? (

        <div className="checkout-empty">

          <h2>Your Cart is Empty</h2>

          <p>
            Please add products to your cart before
            proceeding to checkout.
          </p>

          <button
            onClick={() => navigate("/products")}
          >
            CONTINUE SHOPPING →
          </button>

        </div>

      ) : (

        <form
          className="checkout-container"
          onSubmit={placeOrder}
        >

          {/* LEFT SIDE */}
          <div className="checkout-left">

            {/* CUSTOMER DETAILS */}
            <div className="checkout-card">

              <div className="checkout-heading">

                <span>01</span>

                <div>
                  <p>CUSTOMER INFORMATION</p>
                  <h2>Delivery Details</h2>
                </div>

              </div>


              <div className="form-grid">

                <div className="form-group">

                  <label>FULL NAME</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group">

                  <label>EMAIL ADDRESS</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group">

                  <label>PHONE NUMBER</label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group">

                  <label>PINCODE</label>

                  <input
                    type="text"
                    name="pincode"
                    placeholder="Enter pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group full-width">

                  <label>ADDRESS</label>

                  <textarea
                    name="address"
                    placeholder="House no., street, area..."
                    value={formData.address}
                    onChange={handleChange}
                    required
                  ></textarea>

                </div>


                <div className="form-group">

                  <label>CITY</label>

                  <input
                    type="text"
                    name="city"
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group">

                  <label>STATE</label>

                  <input
                    type="text"
                    name="state"
                    placeholder="Enter state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

            </div>


            {/* PAYMENT */}
            <div className="checkout-card">

              <div className="checkout-heading">

                <span>02</span>

                <div>
                  <p>PAYMENT</p>
                  <h2>Payment Method</h2>
                </div>

              </div>


              <div className="payment-options">

                <label
                  className={
                    paymentMethod === "cod"
                      ? "payment-option selected"
                      : "payment-option"
                  }
                >

                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                  />

                  <div>

                    <strong>
                      Cash on Delivery
                    </strong>

                    <small>
                      Pay when your order arrives.
                    </small>

                  </div>

                </label>


                <label
                  className={
                    paymentMethod === "upi"
                      ? "payment-option selected"
                      : "payment-option"
                  }
                >

                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                  />

                  <div>

                    <strong>
                      UPI / Online Payment
                    </strong>

                    <small>
                      Pay securely using UPI.
                    </small>

                  </div>

                </label>

              </div>

            </div>

          </div>


          {/* RIGHT SIDE */}
          <div className="checkout-right">

            <div className="checkout-summary">

              <p className="summary-label">
                YOUR ORDER
              </p>

              <h2>Order Summary</h2>


              {/* PRODUCTS */}
              <div className="checkout-products">

                {cartItems.map((item) => (

                  <div
                    className="checkout-product"
                    key={item.id}
                  >

                    <img
                      src={`http://localhost:3000${item.image}`}
                      alt={item.name}
                    />


                    <div className="checkout-product-info">

                      <h3>{item.name}</h3>

                      <span>
                        Qty: {item.quantity}
                      </span>

                      <strong>
                        ₹
                        {(
                          Number(item.price) *
                          Number(item.quantity)
                        ).toFixed(2)}
                      </strong>

                    </div>

                  </div>

                ))}

              </div>


              {/* SUBTOTAL */}
              <div className="checkout-line">

                <span>Subtotal</span>

                <strong>
                  ₹{subtotal.toFixed(2)}
                </strong>

              </div>


              {/* DELIVERY */}
              <div className="checkout-line">

                <span>Delivery</span>

                <strong>
                  {deliveryCharge === 0
                    ? "FREE"
                    : `₹${deliveryCharge.toFixed(2)}`}
                </strong>

              </div>


              <div className="checkout-divider"></div>


              {/* TOTAL */}
              <div className="checkout-total">

                <span>Total</span>

                <strong>
                  ₹{total.toFixed(2)}
                </strong>

              </div>


              {/* PLACE ORDER */}
              <button
                type="submit"
                className="place-order-btn"
                disabled={placingOrder}
              >

                {placingOrder
                  ? "PLACING ORDER..."
                  : "PLACE ORDER →"}

              </button>


              <button
                type="button"
                className="back-cart-btn"
                onClick={() => navigate("/cart")}
              >
                ← BACK TO CART
              </button>


              <div className="checkout-security">
                🔒 Secure Checkout
              </div>

            </div>

          </div>

        </form>

      )}

    </div>
  );
}

export default Checkout;