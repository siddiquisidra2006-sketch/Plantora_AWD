import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./products.css";

function Product() {
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // GET PRODUCTS FROM MONGODB
  // =====================================================

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })
      .then((data) => {
        console.log("Products received from MongoDB:", data);
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Product fetch error:", error);
        setError("Unable to load products.");
        setLoading(false);
      });
  }, []);

  // =====================================================
  // FIND SELECTED CATEGORY
  // =====================================================

  let selectedCategory = "all";

  if (location.pathname === "/plants") {
    selectedCategory = "plants";
  } else if (location.pathname === "/seeds") {
    selectedCategory = "seeds";
  } else if (location.pathname === "/pots") {
    selectedCategory = "pots";
  } else if (location.pathname === "/soil") {
    selectedCategory = "soil";
  } else if (location.pathname === "/fertilizers") {
    selectedCategory = "fertilizers";
  } else if (location.pathname === "/tools") {
    selectedCategory = "tools";
  } else if (location.pathname === "/watering") {
    selectedCategory = "watering";
  } else if (location.pathname === "/pest-control") {
    selectedCategory = "pest-control";
  } else if (location.pathname === "/decor") {
    selectedCategory = "decor";
  }

  // =====================================================
  // NORMALIZE CATEGORY
  // =====================================================

  const normalizeCategory = (category) => {
    if (!category) return "";

    return category
      .toLowerCase()
      .trim()
      .replace(/&/g, "and")
      .replace(/[-_]/g, " ")
      .replace(/\s+/g, " ");
  };

  // =====================================================
  // FILTER BY CATEGORY
  // =====================================================

  const categoryProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => {
          const productCategory = normalizeCategory(product.category);
          const selected = normalizeCategory(selectedCategory);

          return productCategory === selected;
        });

  // =====================================================
  // FILTER BY SEARCH
  // =====================================================

  const displayedProducts = categoryProducts.filter((product) => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) {
      return true;
    }

    return (
      product.name?.toLowerCase().includes(search) ||
      product.category?.toLowerCase().includes(search) ||
      product.description?.toLowerCase().includes(search)
    );
  });

  // =====================================================
  // PAGE TITLE
  // =====================================================

  const getCategoryName = () => {
    const names = {
      all: "All Products",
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

    return names[selectedCategory] || "Products";
  };

  const title = getCategoryName();

  // =====================================================
  // CLEAR SEARCH
  // =====================================================

  const clearSearch = () => {
    setSearchTerm("");
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="products-page">

        <section className="products-hero">
          <div>

            <p className="products-small-title">
              PLANTORA COLLECTION
            </p>

            <h1>Loading Products...</h1>

            <p>
              Please wait while we load our products.
            </p>

          </div>
        </section>

        <div className="no-products">

          <div className="no-products-icon">
            🌱
          </div>

          <h3>
            Loading products...
          </h3>

          <p>
            Connecting to Plantora database.
          </p>

        </div>

      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="products-page">

        <section className="products-hero">
          <div>

            <p className="products-small-title">
              PLANTORA COLLECTION
            </p>

            <h1>
              Products
            </h1>

            <p>
              Discover everything you need for your garden.
            </p>

          </div>
        </section>

        <div className="no-products">

          <div className="no-products-icon">
            ⚠️
          </div>

          <h3>
            Unable to load products
          </h3>

          <p>
            Please make sure the Plantora backend server is running.
          </p>

        </div>

      </div>
    );
  }

  // =====================================================
  // JSX
  // =====================================================

  return (
    <div className="products-page">

      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className="products-hero">

        <div>

          <p className="products-small-title">
            PLANTORA COLLECTION
          </p>

          <h1>
            {title}
          </h1>

          <p>
            Discover everything you need to create,
            grow and care for your beautiful green space.
          </p>

        </div>

      </section>

      {/* =================================================
          SEARCH + CATEGORY SECTION
      ================================================= */}

      <section className="products-filter-section">

        <div className="products-filter-title">

          <span>
            EXPLORE OUR COLLECTION
          </span>

          <h2>
            Shop by Category
          </h2>

        </div>

        {/* SEARCH BAR */}

        <div className="product-search-box">

          <div className="search-icon">
            🔍
          </div>

          <input
            type="text"
            placeholder="Search plants, seeds, pots, soil and more..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
          />

          {searchTerm && (
            <button
              type="button"
              className="clear-search"
              onClick={clearSearch}
              aria-label="Clear search"
            >
              ×
            </button>
          )}

        </div>

        {/* SEARCH RESULT MESSAGE */}

        {searchTerm && (
          <div className="search-result-message">

            Showing results for:

            <strong>
              "{searchTerm}"
            </strong>

            <span>
              {displayedProducts.length} product
              {displayedProducts.length !== 1
                ? "s"
                : ""}
            </span>

          </div>
        )}

      </section>

      {/* =================================================
          PRODUCTS SECTION
      ================================================= */}

      <section className="products-section">

        {/* HEADING */}

        <div className="products-heading">

          <div>

            <p>
              SHOP WITH PLANTORA
            </p>

            <h2>
              {title}
            </h2>

          </div>

          <span>
            {displayedProducts.length} Products
          </span>

        </div>

        {/* =================================================
            PRODUCT GRID
        ================================================= */}

        {displayedProducts.length > 0 ? (

          <div className="products-grid">

            {displayedProducts.map((product) => (

              <div
                className="product-card"
                key={product._id}
              >

                {/* PRODUCT IMAGE */}

                <div className="product-image-box">
<div className="product-image-box">

  /<img
    src={
      product.image?.startsWith("/")
        ? product.image
        : `/images/${product.image}`
    }
    alt={product.name}
    onError={(e) => {
      console.log("IMAGE NOT FOUND:", product.image);
      console.log(
        "IMAGE URL:",
        product.image?.startsWith("/")
          ? product.image
          : `/images/${product.image}`
      );

      e.target.style.display = "none";

      e.target.parentElement.classList.add(
        "image-not-found"
      );
    }}
  />/
  <img
  src={product.image}
  alt={product.name}
  onError={(e) => {
    console.log("Image not found:", e.target.src);
    e.target.style.display = "none";
    e.target.parentElement.classList.add("image-not-found");
  }}
/>

  <span className="product-badge">
    PLANTORA
  </span>

</div>

                  <span className="product-badge">
                    PLANTORA
                  </span>

                </div>

                {/* PRODUCT INFORMATION */}

                <div className="product-info">

                  <p className="product-category">

                    {normalizeCategory(product.category) ===
                    "pest control"
                      ? "Pest Control"
                      : normalizeCategory(product.category) ===
                        "pots"
                      ? "Pots & Planters"
                      : normalizeCategory(product.category) ===
                        "decor"
                      ? "Gardening Decor"
                      : product.category
                        ?.charAt(0)
                        .toUpperCase() +
                        product.category?.slice(1)}

                  </p>

                  <h3>
                    {product.name}
                  </h3>

                  <div className="product-bottom">

                    <strong>
                      ₹{product.price}
                    </strong>

                    <Link
                      to={`/product/${product._id}`}
                      className="view-product"
                    >
                      VIEW →
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          /* =================================================
             NO SEARCH RESULTS
          ================================================= */

          <div className="no-products">

            <div className="no-products-icon">
              🔍
            </div>

            <h3>
              No products found
            </h3>

            <p>
              We couldn't find any products matching
              "{searchTerm}".
            </p>

            <button
              type="button"
              className="clear-search-large"
              onClick={clearSearch}
            >
              CLEAR SEARCH
            </button>

          </div>

        )}

      </section>

    </div>
  );
}

export default Product;