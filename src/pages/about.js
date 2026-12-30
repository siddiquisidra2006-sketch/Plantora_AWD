import React from "react";
import "./about.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">

        <div className="about-hero-content">
          <p>ABOUT PLANTORA</p>

          <h1>
            Growing a greener
            <br />
            world, together.
          </h1>

          <span>
            Plants • Passion • Purpose
          </span>
        </div>

      </section>


      <section className="about-story">

        <div className="about-label">
          OUR STORY
        </div>

        <div className="about-text">

          <h2>
            More than a nursery.
            <br />
            A place to grow.
          </h2>

          <p>
            Plantora is an online nursery shopping platform created
            for people who love plants and want to bring more
            greenery into their everyday lives.
          </p>

          <p>
            From beautiful indoor plants and fresh seeds to stylish
            pots, quality soil, fertilizers, gardening tools and
            decorative essentials, Plantora brings everything
            together in one convenient place.
          </p>

          <p>
            Our goal is simple — to make gardening easier,
            accessible and enjoyable for everyone.
          </p>

        </div>

      </section>


      <section className="about-values">

        <div className="value-card value-one">
          <span>01</span>
          <h3>Quality</h3>
          <p>
            We believe every plant and gardening product
            should meet high standards.
          </p>
        </div>

        <div className="value-card value-two">
          <span>02</span>
          <h3>Care</h3>
          <p>
            We make gardening simple for beginners as well
            as experienced plant lovers.
          </p>
        </div>

        <div className="value-card value-three">
          <span>03</span>
          <h3>Green Living</h3>
          <p>
            We encourage everyone to create healthier,
            greener and happier spaces.
          </p>
        </div>

      </section>


      <section className="about-mission">

        <p>OUR MISSION</p>

        <h2>
          Helping every home
          <br />
          bloom beautifully.
        </h2>

      </section>

    </div>
  );
}

export default About;