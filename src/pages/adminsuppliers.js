import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./adminsuppliers.css";

function AdminSuppliers() {
  const navigate = useNavigate();

  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // LOAD SUPPLIERS
  // =====================================================

  const loadSuppliers = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/suppliers"
      );

      const data = await response.json();

      console.log("SUPPLIER API RESPONSE:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load suppliers."
        );
      }

      // Make sure we always store an array
      if (Array.isArray(data)) {
        setSuppliers(data);
      } else if (Array.isArray(data.suppliers)) {
        setSuppliers(data.suppliers);
      } else {
        console.error(
          "Supplier API did not return an array:",
          data
        );

        setSuppliers([]);

        setError(
          "Supplier API did not return supplier records."
        );
      }

    } catch (err) {
      console.error(
        "SUPPLIER LOADING ERROR:",
        err
      );

      setSuppliers([]);

      setError(
        err.message ||
        "Unable to connect to the backend."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  // =====================================================
  // DELETE SUPPLIER
  // =====================================================

  const deleteSupplier = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this supplier?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/suppliers/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      console.log(
        "DELETE SUPPLIER RESPONSE:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data.message || "Delete failed."
        );
      }

      alert("Supplier deleted successfully.");

      loadSuppliers();

    } catch (err) {
      console.error(
        "DELETE SUPPLIER ERROR:",
        err
      );

      alert(
        err.message ||
        "Unable to delete supplier."
      );
    }
  };

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredSuppliers = suppliers.filter(
    (supplier) => {

      const searchText = search
        .toLowerCase()
        .trim();

      if (!searchText) {
        return true;
      }

      return (
        supplier.businessName
          ?.toLowerCase()
          .includes(searchText) ||

        supplier.name
          ?.toLowerCase()
          .includes(searchText) ||

        supplier.email
          ?.toLowerCase()
          .includes(searchText) ||

        String(supplier.phone || "")
          .toLowerCase()
          .includes(searchText) ||

        supplier.city
          ?.toLowerCase()
          .includes(searchText)
      );
    }
  );

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="admin-suppliers-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="admin-suppliers-header">

        <div>

          <span>
            ADMINISTRATION
          </span>

          <h1>
            Supplier Management
          </h1>

          <p>
            View and manage registered Plantora suppliers.
          </p>

        </div>

        <button
          className="supplier-back-btn"
          onClick={() => navigate("/admin")}
        >
          ← ADMIN DASHBOARD
        </button>

      </div>


      {/* =================================================
          TOOLBAR
      ================================================= */}

      <div className="supplier-toolbar">

        <div className="supplier-count">

          <span>
            TOTAL SUPPLIERS
          </span>

          <strong>
            {suppliers.length}
          </strong>

        </div>


        <input
          type="text"
          placeholder="Search supplier..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />


        <button
          className="supplier-refresh-btn"
          onClick={loadSuppliers}
        >
          ↻ REFRESH
        </button>

      </div>


      {/* =================================================
          ERROR
      ================================================= */}

      {error && !loading && (

        <div
          className="supplier-empty"
          style={{
            border: "1px solid #e5b8b8",
            background: "#fff7f7",
          }}
        >

          <div className="supplier-empty-icon">
            ⚠
          </div>

          <h2>
            Unable to Load Suppliers
          </h2>

          <p>
            {error}
          </p>

          <button
            className="supplier-refresh-btn"
            onClick={loadSuppliers}
          >
            TRY AGAIN
          </button>

        </div>

      )}


      {/* =================================================
          LOADING
      ================================================= */}

      {loading && (

        <div className="supplier-empty">

          <div className="supplier-empty-icon">
            ✦
          </div>

          <h2>
            Loading Suppliers...
          </h2>

          <p>
            Please wait while supplier records are loaded.
          </p>

        </div>

      )}


      {/* =================================================
          NO SUPPLIERS
      ================================================= */}

      {!loading &&
        !error &&
        filteredSuppliers.length === 0 && (

        <div className="supplier-empty">

          <div className="supplier-empty-icon">
            ✦
          </div>

          <h2>
            No Suppliers Found
          </h2>

          <p>
            {search
              ? `No suppliers match "${search}".`
              : "No supplier records are available."}
          </p>

        </div>

      )}


      {/* =================================================
          SUPPLIER TABLE
      ================================================= */}

      {!loading &&
        !error &&
        filteredSuppliers.length > 0 && (

        <div className="suppliers-table-card">

          <div className="suppliers-table-wrapper">

            <table>

              <thead>

                <tr>

                  <th>
                    BUSINESS
                  </th>

                  <th>
                    CONTACT PERSON
                  </th>

                  <th>
                    CONTACT
                  </th>

                  <th>
                    ADDRESS
                  </th>

                  <th>
                    LOCATION
                  </th>

                  <th>
                    REGISTERED
                  </th>

                  <th>
                    ACTION
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredSuppliers.map(
                  (supplier) => (

                  <tr
                    key={supplier._id}
                  >

                    {/* BUSINESS */}

                    <td>

                      <strong>
                        {supplier.businessName ||
                          "N/A"}
                      </strong>

                      <small>
                        {supplier.email ||
                          "No email"}
                      </small>

                    </td>


                    {/* CONTACT PERSON */}

                    <td>
                      {supplier.name ||
                        "N/A"}
                    </td>


                    {/* PHONE */}

                    <td>
                      {supplier.phone ||
                        "N/A"}
                    </td>


                    {/* ADDRESS */}

                    <td className="supplier-address">
                      {supplier.address ||
                        "N/A"}
                    </td>


                    {/* LOCATION */}

                    <td>

                      {supplier.city ||
                        "N/A"}

                      <small>

                        {supplier.state
                          ? supplier.state
                          : ""}

                        {supplier.pincode
                          ? ` - ${supplier.pincode}`
                          : ""}

                      </small>

                    </td>


                    {/* DATE */}

                    <td>

                      {supplier.createdAt
                        ? new Date(
                            supplier.createdAt
                          ).toLocaleDateString(
                            "en-IN"
                          )
                        : "N/A"}

                    </td>


                    {/* DELETE */}

                    <td>

                      <button
                        className="supplier-delete-btn"
                        onClick={() =>
                          deleteSupplier(
                            supplier._id
                          )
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

export default AdminSuppliers;