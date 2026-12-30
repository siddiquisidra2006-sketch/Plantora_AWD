import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./register.css";

function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("customer");

  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);

    setFormData({
      name: "",
      businessName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    /* SUPPLIER AND ADMIN - TEMPORARY */

   /* ADMIN - TEMPORARY */

if (role === "admin") {
  const user = {
    role: role,
    ...formData,
  };

  localStorage.setItem(
    "plantoraUser",
    JSON.stringify(user)
  );

  alert("Admin registration successful! 🌱");

  navigate("/login");
  return;
}


/* SUPPLIER - SAVE TO MONGODB */

if (role === "supplier") {
  try {
    const response = await fetch(
      "http://localhost:5000/api/suppliers/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessName: formData.businessName,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Supplier registration failed.");
      return;
    }

    alert("Supplier registration successful! 🌱");

    navigate("/login");

    return;

  } catch (error) {
    console.error("Supplier registration error:", error);

    alert("Unable to connect to the server.");

    return;
  }
}

    /* CUSTOMER - SAVE TO MONGODB */

    try {
      const response = await fetch(
        "http://localhost:5000/api/customers/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed.");
        return;
      }

      alert("Customer registration successful! 🌱");

      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);

      alert("Unable to connect to the server.");
    }
  };

  return (
    <div className="register-page">

      <div className="register-container">

        {/* LEFT SIDE */}

        <div className="register-intro">

          <div className="register-logo">
            ✦
          </div>

          <p>JOIN THE</p>

          <h1>PLANTORA</h1>

          <span>
            Create your account and grow with us.
          </span>

          <div className="register-decoration">
            🌱
          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="register-box">

          <p className="register-small-title">
            CREATE ACCOUNT
          </p>

          <h2>Join Plantora</h2>

          <p className="register-description">
            Select your account type and enter your details.
          </p>


          {/* ROLE SELECTION */}

          <div className="register-role-selection">

            <button
              type="button"
              className={
                role === "customer"
                  ? "register-role active"
                  : "register-role"
              }
              onClick={() =>
                handleRoleChange("customer")
              }
            >
              CUSTOMER
            </button>

            <button
              type="button"
              className={
                role === "supplier"
                  ? "register-role active"
                  : "register-role"
              }
              onClick={() =>
                handleRoleChange("supplier")
              }
            >
              SUPPLIER
            </button>

            <button
              type="button"
              className={
                role === "admin"
                  ? "register-role active"
                  : "register-role"
              }
              onClick={() =>
                handleRoleChange("admin")
              }
            >
              ADMIN
            </button>

          </div>


          <form onSubmit={handleRegister}>

            {/* CUSTOMER */}

            {role === "customer" && (
              <div className="register-form-group">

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
            )}


            {/* SUPPLIER */}

            {role === "supplier" && (
              <>
                <div className="register-form-group">

                  <label>BUSINESS NAME</label>

                  <input
                    type="text"
                    name="businessName"
                    placeholder="Enter your business name"
                    value={formData.businessName}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="register-form-group">

                  <label>CONTACT PERSON</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter contact person's name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>
              </>
            )}


            {/* ADMIN */}

            {role === "admin" && (
              <div className="register-form-group">

                <label>ADMIN NAME</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter admin name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>
            )}


            {/* EMAIL AND PHONE */}

            <div className="register-form-grid">

              <div className="register-form-group">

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


              <div className="register-form-group">

                <label>PHONE NUMBER</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="register-form-grid">

              <div className="register-form-group">

                <label>PASSWORD</label>

                <input
                  type="password"
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="register-form-group">

                <label>CONFIRM PASSWORD</label>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* ADDRESS */}

            <div className="register-form-group">

              <label>ADDRESS</label>

              <textarea
                name="address"
                placeholder="Enter your address"
                value={formData.address}
                onChange={handleChange}
                required
              ></textarea>

            </div>


            {/* CITY AND STATE */}

            <div className="register-form-grid">

              <div className="register-form-group">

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


              <div className="register-form-group">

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


            {/* PINCODE */}

            <div className="register-form-group">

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


            {/* SUBMIT */}

            <button
              type="submit"
              className="register-submit"
            >
              CREATE ACCOUNT →
            </button>

          </form>


          {/* LOGIN LINK */}

          <p className="already-account">

            Already have an account?

            <Link to="/login">
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;