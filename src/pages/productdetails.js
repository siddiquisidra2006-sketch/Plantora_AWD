import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./productdetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // GET PRODUCT FROM MONGODB
  // =====================================================

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`http://localhost:5000/api/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }

        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Product details error:", error);
        setError("Product not found");
        setLoading(false);
      });
  }, [id]);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="product-not-found">
          <h1>Loading Product...</h1>
          <p>
            Please wait while we load the product details.
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // PRODUCT NOT FOUND
  // =====================================================

  if (error || !product) {
    return (
      <div className="product-details-page">
        <div className="product-not-found">
          <h1>Product Not Found</h1>

          <p>
            Sorry, the product you are looking for does not exist.
          </p>

          <Link to="/products">
            ← BACK TO PRODUCTS
          </Link>
        </div>
      </div>
    );
  }

  // =====================================================
  // INCREASE QUANTITY
  // =====================================================

  const increaseQuantity = () => {
    if (product.stock && quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  // =====================================================
  // DECREASE QUANTITY
  // =====================================================

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const addToCart = () => {
    const cartItem = {
      id: product._id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      description: product.description,
      stock: product.stock,
      quantity: quantity,
    };

    const savedCart = localStorage.getItem("plantoraCart");

    let cart = [];

    if (savedCart) {
      try {
        cart = JSON.parse(savedCart);

        if (!Array.isArray(cart)) {
          cart = [];
        }
      } catch {
        cart = [];
      }
    }

    const existingIndex = cart.findIndex(
      (item) =>
        String(item.id) === String(product._id)
    );

    if (existingIndex !== -1) {
      const newQuantity =
        Number(cart[existingIndex].quantity) + quantity;

      if (product.stock && newQuantity > product.stock) {
        alert(
          `Only ${product.stock} items are available in stock.`
        );
        return;
      }

      cart[existingIndex].quantity = newQuantity;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem(
      "plantoraCart",
      JSON.stringify(cart)
    );

    navigate("/cart");
  };

  // =====================================================
  // BUY NOW
  // =====================================================

  const buyNow = () => {
    const cartItem = {
      id: product._id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      description: product.description,
      stock: product.stock,
      quantity: quantity,
    };

    localStorage.setItem(
      "plantoraBuyNow",
      JSON.stringify(cartItem)
    );

    navigate("/checkout");
  };

  // =====================================================
  // CATEGORY NAME
  // =====================================================

  const getCategoryName = () => {
    const categories = {
      plants: "Plants",
      seeds: "Seeds",
      pots: "Pots & Planters",
      soil: "Soil",
      fertilizers: "Fertilizers",
      tools: "Tools",
      watering: "Watering",
      "pest-control": "Pest Control",
      decor: "Gardening Decor",
    };

    return (
      categories[product.category?.toLowerCase()] ||
      product.category
    );
  };

  // =====================================================
  // JSX
  // =====================================================

  return (
    <div className="product-details-page">

      {/* =========================
          BACK LINK
      ========================= */}

      <div className="product-details-container">

        <Link
          to="/products"
          className="back-products"
        >
          ← BACK TO PRODUCTS
        </Link>

        {/* =========================
            PRODUCT DETAILS
        ========================= */}

        <div className="product-details-card">

          {/* IMAGE */}

          <div className="product-details-image">

            <img
              src={`http://localhost:3000${product.image}`}
              alt={product.name}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />

            <span className="details-badge">
              PLANTORA
            </span>

          </div>

          {/* INFORMATION */}

          <div className="product-details-info">

            <p className="details-category">
              {getCategoryName()}
            </p>

            <h1>
              {product.name}
            </h1>

            <div className="details-rating">
              <span>★★★★★</span>
              <small> 4.8 / 5</small>
            </div>

            <div className="details-price">
              ₹{product.price}
            </div>

            <p className="details-description">
              {product.description}
            </p>

            {/* STOCK */}

            <div className="details-stock">

              {product.stock > 0 ? (
                <>
                  <span className="stock-dot"></span>
                  {product.stock} items available
                </>
              ) : (
                <>
                  <span className="stock-dot"></span>
                  Out of stock
                </>
              )}

            </div>

            {/* QUANTITY */}

            <div className="quantity-section">

              <span>
                Quantity
              </span>

              <div className="quantity-control">

                <button
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                >
                  −
                </button>

                <span>
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  disabled={
                    product.stock > 0 &&
                    quantity >= product.stock
                  }
                >
                  +
                </button>

              </div>

            </div>

            {/* BUTTONS */}

            <div className="details-buttons">

              <button
                className="add-cart-btn"
                onClick={addToCart}
                disabled={!product.stock}
              >
                ADD TO CART
              </button>

              <button
                className="buy-now-btn"
                onClick={buyNow}
                disabled={!product.stock}
              >
                BUY NOW
              </button>

            </div>

            {/* FEATURES */}

            <div className="product-features">

              <div className="feature-item">

                <span>🌱</span>

                <div>
                  <strong>
                    Quality Products
                  </strong>

                  <p>
                    Carefully selected for your garden.
                  </p>
                </div>

              </div>

              <div className="feature-item">

                <span>🚚</span>

                <div>
                  <strong>
                    Safe Delivery
                  </strong>

                  <p>
                    Products packed carefully for delivery.
                  </p>
                </div>

              </div>

              <div className="feature-item">

                <span>💚</span>

                <div>
                  <strong>
                    Plantora Promise
                  </strong>

                  <p>
                    Made for happy and healthy gardens.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;