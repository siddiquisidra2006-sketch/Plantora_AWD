import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("customer");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please enter email and password.");
      return;
    }

    const userName =
      role === "admin"
        ? "Admin"
        : role === "supplier"
        ? "Supplier"
        : formData.email.split("@")[0];

    const loggedInUser = {
      name: userName,
      email: formData.email,
      role: role,
    };

    localStorage.setItem(
      "plantoraUser",
      JSON.stringify(loggedInUser)
    );

    window.dispatchEvent(new Event("plantoraLogin"));

    if (role === "admin") {
      navigate("/admin");
    } else if (role === "supplier") {
      navigate("/supplier");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        {/* LEFT SIDE */}

        <div className="login-showcase">

          <div className="showcase-content">

            <div className="showcase-logo">
              PLANTORA
            </div>

            <div className="showcase-line"></div>

            <h1>
              GROW
              <br />
              SOMETHING
              <br />
              BEAUTIFUL.
            </h1>

            <p>
              Your little corner of green,
              <br />
              made just for you.
            </p>

            <div className="showcase-leaf">
              ✦
            </div>

          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="login-form-area">

          <div className="login-form-box">

            <div className="login-title">

              <span className="small-title">
                WELCOME TO PLANTORA
              </span>

              <h2>
                Sign in to your account
              </h2>

              <p>
                Continue your green journey with us.
              </p>

            </div>


            {/* ROLE */}

            <div className="role-section">

              <label>
                LOGIN AS
              </label>

              <div className="role-buttons">

                <button
                  type="button"
                  className={
                    role === "customer"
                      ? "role-btn selected"
                      : "role-btn"
                  }
                  onClick={() => setRole("customer")}
                >
                  CUSTOMER
                </button>

                <button
                  type="button"
                  className={
                    role === "supplier"
                      ? "role-btn selected"
                      : "role-btn"
                  }
                  onClick={() => setRole("supplier")}
                >
                  SUPPLIER
                </button>

                <button
                  type="button"
                  className={
                    role === "admin"
                      ? "role-btn selected"
                      : "role-btn"
                  }
                  onClick={() => setRole("admin")}
                >
                  ADMIN
                </button>

              </div>

            </div>


            <form onSubmit={handleLogin}>

              {/* EMAIL */}

              <div className="form-group">

                <label>
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>


              {/* PASSWORD */}

              <div className="form-group">

                <label>
                  PASSWORD
                </label>

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />

              </div>


              {/* OPTIONS */}

              <div className="form-options">

                <label className="remember">

                  <input type="checkbox" />

                  <span>
                    Remember me
                  </span>

                </label>

                <a href="#forgot">
                  Forgot password?
                </a>

              </div>


              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="login-submit"
              >
                SIGN IN
                <span>→</span>
              </button>

            </form>


            {/* REGISTER */}

            <div className="register-area">

              <span>
                Don't have an account?
              </span>

              <Link to="/register">
                CREATE ACCOUNT
              </Link>

            </div>


            <div className="login-footer">
              PLANTS • PEOPLE • PLANET
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;