import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage
  const loadCart = () => {
    try {
      const savedCart = localStorage.getItem("plantoraCart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
            setCartItems(parsedCart);
        if (Array.isArray(parsedCart)) {
          setCartItems(parsedCart);
        } else {
          setCartItems([]);
        }
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error("Error loading cart:", error);
      setCartItems([]);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  // Update localStorage
  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem(
      "plantoraCart",
      JSON.stringify(updatedCart)
    );
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) => {
      if (String(item.id) === String(id)) {
        return {
          ...item,
          quantity: Number(item.quantity) + 1,
        };
      }

      return item;
    });

    updateCart(updatedCart);
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    const updatedCart = cartItems
      .map((item) => {
        if (String(item.id) === String(id)) {
          return {
            ...item,
            quantity: Number(item.quantity) - 1,
          };
        }

        return item;
      })
      .filter((item) => Number(item.quantity) > 0);

    updateCart(updatedCart);
  };

  // Remove item
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(
      (item) => String(item.id) !== String(id)
    );

    updateCart(updatedCart);
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("plantoraCart");
  };

  // Subtotal
  const subtotal = cartItems.reduce((total, item) => {
    return (
      total +
      Number(item.price) * Number(item.quantity)
    );
  }, 0);

  // Delivery
  const deliveryCharge =
    subtotal === 0 || subtotal >= 999 ? 0 : 49;

  // Final total
  const total = subtotal + deliveryCharge;

  return (
    <div className="cart-page">

      {/* =========================
          CART HERO
      ========================= */}

      <section className="cart-hero">

        <div>

          <p className="cart-small-title">
            PLANTORA SHOPPING
          </p>

          <h1>
            Your Cart
          </h1>

          <p>
            Review your selected plants and gardening
            essentials before placing your order.
          </p>

        </div>

      </section>


      {/* =========================
          CART SECTION
      ========================= */}

      <section className="cart-section">

        {cartItems.length === 0 ? (

          /* =========================
             EMPTY CART
          ========================= */

          <div className="empty-cart">

            <div className="empty-cart-icon">
              🛒
            </div>

            <h2>
              Your Cart is Empty
            </h2>

            <p>
              Looks like you haven't added anything
              to your cart yet.
            </p>

            <Link
              to="/products"
              className="continue-shopping"
            >
              CONTINUE SHOPPING →
            </Link>

          </div>

        ) : (

          /* =========================
             CART WITH PRODUCTS
          ========================= */

          <div className="cart-layout">

            {/* LEFT SIDE */}

            <div className="cart-items-container">

              <div className="cart-items-header">

                <div>

                  <p>
                    YOUR SELECTION
                  </p>

                  <h2>
                    Shopping Cart
                  </h2>

                </div>

                <button
                  className="clear-cart-btn"
                  onClick={clearCart}
                >
                  CLEAR CART
                </button>

              </div>


              {/* CART PRODUCTS */}

              <div className="cart-items">

                {cartItems.map((item) => (

                  <div
                    className="cart-item"
                    key={item.id}
                  >

                    {/* IMAGE */}

                    <div className="cart-item-image">
<img
  src={`http://localhost:3000${item.image}`}
  alt={item.name}
/>

                    </div>


                    {/* PRODUCT INFO */}

                    <div className="cart-item-info">

                      <p className="cart-item-category">
                        {item.category}
                      </p>

                      <h3>
                        {item.name}
                      </h3>

                      <p className="cart-item-price">
                        ₹{Number(item.price).toFixed(2)}
                      </p>

                    </div>


                    {/* QUANTITY */}

                    <div className="cart-quantity">

                      <span>
                        Quantity
                      </span>

                      <div className="cart-quantity-control">

                        <button
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                        >
                          −
                        </button>

                        <strong>
                          {item.quantity}
                        </strong>

                        <button
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                        >
                          +
                        </button>

                      </div>

                    </div>


                    {/* TOTAL */}

                    <div className="cart-item-total">

                      <span>
                        Total
                      </span>

                      <strong>
                        ₹
                        {(
                          Number(item.price) *
                          Number(item.quantity)
                        ).toFixed(2)}
                      </strong>

                    </div>


                    {/* REMOVE */}

                    <button
                      className="remove-cart-item"
                      onClick={() =>
                        removeItem(item.id)
                      }
                      title="Remove item"
                    >
                      ×
                    </button>

                  </div>

                ))}

              </div>


              {/* CONTINUE SHOPPING */}

              <Link
                to="/products"
                className="continue-shopping-link"
              >
                ← CONTINUE SHOPPING
              </Link>

            </div>


            {/* =========================
                ORDER SUMMARY
            ========================= */}

            <div className="cart-summary">

              <p className="summary-small-title">
                ORDER SUMMARY
              </p>

              <h2>
                Cart Total
              </h2>


              <div className="summary-line">

                <span>
                  Subtotal
                </span>

                <strong>
                  ₹{subtotal.toFixed(2)}
                </strong>

              </div>


              <div className="summary-line">

                <span>
                  Delivery
                </span>

                <strong>
                  {deliveryCharge === 0
                    ? "FREE"
                    : `₹${deliveryCharge.toFixed(2)}`}
                </strong>

              </div>


              <div className="summary-divider"></div>


              <div className="summary-total">

                <span>
                  Total
                </span>

                <strong>
                  ₹{total.toFixed(2)}
                </strong>

              </div>


              <Link
                to="/checkout"
                className="checkout-btn"
              >
                PROCEED TO CHECKOUT →
              </Link>


              <div className="secure-shopping">

                <span>
                  🔒
                </span>

                <div>

                  <strong>
                    Secure Shopping
                  </strong>

                  <p>
                    Your order information is protected.
                  </p>

                </div>

              </div>

            </div>

          </div>

        )}

      </section>

    </div>
  );
}

export default Cart;