import React, { useState } from "react";
import "./contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      {/* HERO */}

      <section className="contact-hero">

        <div>
          <p>CONTACT PLANTORA</p>

          <h1>
            Let's grow
            <br />
            something together.
          </h1>

          <span>
            Questions, suggestions or just want to say hello?
          </span>
        </div>

        <div className="contact-leaf">
          🌿
        </div>

      </section>


      {/* CONTACT CONTENT */}

      <section className="contact-section">

        {/* LEFT SIDE */}

        <div className="contact-info">

          <p className="contact-label">
            GET IN TOUCH
          </p>

          <h2>
            We'd love to
            <br />
            hear from you.
          </h2>

          <p className="contact-description">
            Whether you need help choosing the perfect plant,
            have a question about your order, or simply want
            to share your gardening experience, our team is
            here to help.
          </p>


          <div className="contact-details">

            <div className="contact-detail">

              <div className="contact-icon">
                ✉
              </div>

              <div>
                <small>EMAIL</small>
                <p>support@plantora.com</p>
              </div>

            </div>


            <div className="contact-detail">

              <div className="contact-icon">
                ☎
              </div>

              <div>
                <small>PHONE</small>
                <p>+91 XXXXX XXXXX</p>
              </div>

            </div>


            <div className="contact-detail">

              <div className="contact-icon">
                📍
              </div>

              <div>
                <small>LOCATION</small>
                <p>India</p>
              </div>

            </div>

          </div>

        </div>


        {/* FORM */}

        <div className="contact-form-box">

          <p className="contact-label">
            SEND A MESSAGE
          </p>

          {submitted && (
            <div className="success-message">
              ✓ Thank you! Your message has been received.
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="input-row">

              <div className="input-group">

                <label>
                  YOUR NAME
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="input-group">

                <label>
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            <div className="input-group">

              <label>
                SUBJECT
              </label>

              <input
                type="text"
                name="subject"
                placeholder="What can we help you with?"
                value={formData.subject}
                onChange={handleChange}
                required
              />

            </div>


            <div className="input-group">

              <label>
                MESSAGE
              </label>

              <textarea
                name="message"
                placeholder="Write your message here..."
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
              />

            </div>


            <button
              type="submit"
              className="send-message-btn"
            >
              SEND MESSAGE
              <span>→</span>
            </button>

          </form>

        </div>

      </section>


      {/* BOTTOM SECTION */}

      <section className="contact-bottom">

        <div>
          <span>PLANTORA</span>
          <h2>
            Grow • Live • Bloom
          </h2>
        </div>

        <p>
          Making every space a little greener.
        </p>

      </section>

    </div>
  );
}

export default Contact;