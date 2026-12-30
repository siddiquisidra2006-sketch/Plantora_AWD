import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admincustomers.css";

function AdminCustomers() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/customers"
      );

      const data = await response.json();

      if (response.ok) {
        setCustomers(data);
      } else {
        alert(data.message || "Unable to load customers.");
      }

    } catch (error) {
      console.error("Customer loading error:", error);
      alert("Backend is not running.");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const deleteCustomer = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/customers/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Unable to delete customer.");
        return;
      }

      setCustomers((previousCustomers) =>
        previousCustomers.filter(
          (customer) => customer._id !== id
        )
      );

      alert("Customer deleted successfully.");

    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete customer.");
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const text = search.toLowerCase();

    return (
      customer.name?.toLowerCase().includes(text) ||
      customer.email?.toLowerCase().includes(text) ||
      customer.phone?.toLowerCase().includes(text)
    );
  });

  return (
    <div className="admin-customers-page">

      <div className="admin-customers-header">

        <div>
          <span>ADMINISTRATION</span>

          <h1>Customer Management</h1>

          <p>
            View and manage registered Plantora customers.
          </p>
        </div>

        <button
          className="customer-back-btn"
          onClick={() => navigate("/admin")}
        >
          ← ADMIN DASHBOARD
        </button>

      </div>


      <div className="customer-toolbar">

        <div className="customer-count">
          <span>TOTAL CUSTOMERS</span>
          <strong>{customers.length}</strong>
        </div>

        <input
          type="text"
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="customer-refresh-btn"
          onClick={fetchCustomers}
        >
          ↻ REFRESH
        </button>

      </div>


      {loading ? (

        <div className="customer-empty">
          <h2>Loading customers...</h2>
          <p>
            Please wait while customer information is loaded.
          </p>
        </div>

      ) : filteredCustomers.length === 0 ? (

        <div className="customer-empty">

          <div className="customer-empty-icon">
            ♡
          </div>

          <h2>No Customers Found</h2>

          <p>
            Registered customers will appear here.
          </p>

        </div>

      ) : (

        <div className="customers-table-card">

          <div className="customers-table-wrapper">

            <table>

              <thead>

                <tr>
                  <th>CUSTOMER</th>
                  <th>CONTACT</th>
                  <th>ADDRESS</th>
                  <th>LOCATION</th>
                  <th>REGISTERED</th>
                  <th>ACTION</th>
                </tr>

              </thead>

              <tbody>

                {filteredCustomers.map((customer) => (

                  <tr key={customer._id}>

                    <td>

                      <strong>
                        {customer.name}
                      </strong>

                      <small>
                        {customer.email}
                      </small>

                    </td>


                    <td>
                      {customer.phone}
                    </td>


                    <td className="customer-address">
                      {customer.address}
                    </td>


                    <td>

                      {customer.city}

                      <small>
                        {customer.state} - {customer.pincode}
                      </small>

                    </td>


                    <td>

                      {customer.createdAt
                        ? new Date(
                            customer.createdAt
                          ).toLocaleDateString("en-IN")
                        : "N/A"}

                    </td>


                    <td>

                      <button
                        className="customer-delete-btn"
                        onClick={() =>
                          deleteCustomer(customer._id)
                        }
                      >
                        DELETE
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminCustomers;