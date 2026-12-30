import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const categories = [
    {
        name: "ALL PRODUCTS",
        path: "/products",
        icon: "🛍️"
    },
    {
      name: "Plants",
      description: "Bring nature indoors",
      icon: "🌿",
      className: "category-blue"
    },
    {
      name: "Seeds",
      description: "Start something beautiful",
      icon: "🌱",
      className: "category-sky"
    },
    {
      name: "Pots & Planters",
      description: "Style your green space",
      icon: "🪴",
      className: "category-aqua"
    },
    {
      name: "Soil",
      description: "Healthy roots begin here",
      icon: "🌍",
      className: "category-light"
    },
    {
      name: "Fertilizers",
      description: "Help plants thrive",
      icon: "✨",
      className: "category-blue"
    },
    {
      name: "Garden Tools",
      description: "Everything you need",
      icon: "🛠️",
      className: "category-sky"
    },
    {
      name: "Watering",
      description: "Keep your plants happy",
      icon: "💧",
      className: "category-aqua"
    },
    {
      name: "Pest Control",
      description: "Protect your plants",
      icon: "🌱",
      className: "category-light"
    },
    {
      name: "Gardening Decor",
      description: "Make your garden yours",
      icon: "🏡",
      className: "category-blue"
    }
  ];

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">

        <div className="hero-content">

          <p className="hero-small-title">
            A LITTLE MORE GREEN
          </p>

          <h1>
            Make Space
            <br />
            <span>For Something Beautiful.</span>
          </h1>

          <p className="hero-description">
            Discover plants, seeds, planters and everything you need
            to create a greener, happier space.
          </p>

          <div className="hero-buttons">

            <Link to="/plants" className="primary-button">
              EXPLORE PLANTS
              <span>→</span>
            </Link>

            <Link to="/products" className="secondary-button">
              SHOP ALL
            </Link>

          </div>

        </div>

        <div className="hero-visual">

          <div className="hero-circle"></div>

          <div className="plant-display">
            <div className="plant-leaf leaf-one">🌿</div>
            <div className="plant-leaf leaf-two">🌱</div>
            <div className="plant-leaf leaf-three">🍃</div>
            <div className="plant-pot">🪴</div>
          </div>

          <div className="floating-card card-one">
            <span>✦</span>
            Naturally beautiful
          </div>

          <div className="floating-card card-two">
            <strong>100%</strong>
            <small>Green living</small>
          </div>

        </div>

      </section>


      {/* INTRODUCTION */}
      <section className="intro-section">

        <div className="intro-label">
          WELCOME TO PLANTORA
        </div>

        <div className="intro-content">

          <h2>
            Grow your world,
            <br />
            one plant at a time.
          </h2>

          <p>
            Plantora brings everything you need for your gardening
            journey together in one place. From beautiful indoor
            plants and fresh seeds to stylish planters, soil,
            fertilizers and gardening essentials.
          </p>

        </div>

      </section>


      {/* CATEGORY SECTION */}
      <section className="categories-section">

        <div className="section-heading">

          <div>
            <p>EXPLORE OUR COLLECTION</p>
            <h2>Shop by category</h2>
          </div>

          <Link to="/products">
            VIEW ALL →
          </Link>

        </div>


        <div className="category-grid">

          {categories.map((category, index) => (
            <Link
              to="/products"
              className={`category-card ${category.className}`}
              key={index}
            >

              <div className="category-icon">
                {category.icon}
              </div>

              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

              <span className="category-arrow">
                ↗
              </span>

            </Link>
          ))}

        </div>

      </section>


      {/* FEATURED SECTION */}
      <section className="featured-section">

        <div className="section-heading">

          <div>
            <p>PLANTORA PICKS</p>
            <h2>Featured favourites</h2>
          </div>

          <Link to="/products">
            SHOP ALL →
          </Link>

        </div>


        <div className="product-preview-grid">

          <div className="preview-card">

            <div className="product-image image-one">
              🌿
            </div>

            <div className="product-details">
              <span>INDOOR PLANT</span>
              <h3>Green Collection</h3>
              <p>From ₹299</p>
            </div>

          </div>


          <div className="preview-card">

            <div className="product-image image-two">
              🪴
            </div>

            <div className="product-details">
              <span>PLANTER</span>
              <h3>Modern Planters</h3>
              <p>From ₹399</p>
            </div>

          </div>


          <div className="preview-card">

            <div className="product-image image-three">
              🌱
            </div>

            <div className="product-details">
              <span>SEEDS</span>
              <h3>Grow Something New</h3>
              <p>From ₹99</p>
            </div>

          </div>


          <div className="preview-card">

            <div className="product-image image-four">
              🌾
            </div>

            <div className="product-details">
              <span>GARDEN CARE</span>
              <h3>Plant Essentials</h3>
              <p>From ₹199</p>
            </div>

          </div>

        </div>

      </section>


      {/* WHY PLANTORA */}
      <section className="why-section">

        <div className="why-title">

          <p>THE PLANTORA PROMISE</p>

          <h2>
            Everything your
            <br />
            garden needs.
          </h2>

        </div>


        <div className="why-grid">

          <div className="why-item">
            <span>01</span>
            <div>
              <h3>Quality plants</h3>
              <p>
                Carefully selected plants and gardening products
                for your growing space.
              </p>
            </div>
          </div>


          <div className="why-item">
            <span>02</span>
            <div>
              <h3>Easy shopping</h3>
              <p>
                Find plants, pots, seeds and gardening essentials
                all in one convenient place.
              </p>
            </div>
          </div>


          <div className="why-item">
            <span>03</span>
            <div>
              <h3>Made for gardeners</h3>
              <p>
                Whether you are starting out or already love
                gardening, Plantora is here for you.
              </p>
            </div>
          </div>

        </div>

      </section>


      {/* CALL TO ACTION */}
      <section className="cta-section">

        <div>

          <p>READY TO GROW?</p>

          <h2>
            Bring a little
            <br />
            nature home.
          </h2>

          <Link to="/products" className="cta-button">
            START SHOPPING →
          </Link>

        </div>

        <div className="cta-decoration">
          ✦
        </div>

      </section>

    </main>
  );
}

export default Home;