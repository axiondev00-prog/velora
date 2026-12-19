
import { useState } from "react";
import "./Sellers.css";

const initialSellers = [
  {
    id: 1,
    name: "Fashion House NG",
    email: "fashion@example.com",
    location: "Lagos",
    status: "Pending",
  },
  {
    id: 2,
    name: "Tech World",
    email: "tech@example.com",
    location: "Abuja",
    status: "Approved",
  },
  {
    id: 3,
    name: "Luxury Collections",
    email: "luxury@example.com",
    location: "Ibadan",
    status: "Pending",
  },
];

function Sellers() {
  const [sellers, setSellers] = useState(initialSellers);
  const [filter, setFilter] = useState("All");

  const updateStatus = (id, status) => {
    setSellers((previous) =>
      previous.map((seller) =>
        seller.id === id ? { ...seller, status } : seller
      )
    );
  };

  const filteredSellers =
    filter === "All"
      ? sellers
      : sellers.filter((seller) => seller.status === filter);

  return (
    <div className="admin-sellers">
      <div className="sellers-heading">
        <div>
          <span>VELORA / SELLERS</span>
          <h1>Seller Management</h1>
          <p>Review and manage marketplace seller applications.</p>
        </div>
      </div>

      <div className="seller-summary">
        <div>
          <span>Total Sellers</span>
          <h2>{sellers.length}</h2>
        </div>

        <div>
          <span>Approved</span>
          <h2>{sellers.filter((s) => s.status === "Approved").length}</h2>
        </div>

        <div>
          <span>Pending</span>
          <h2>{sellers.filter((s) => s.status === "Pending").length}</h2>
        </div>
      </div>

      <div className="seller-table-card">
        <div className="seller-table-heading">
          <h2>Seller Applications</h2>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
        </div>

        <div className="seller-table-scroll">
          <table className="seller-table">
            <thead>
              <tr>
                <th>Store Name</th>
                <th>Email</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredSellers.map((seller) => (
                <tr key={seller.id}>
                  <td>{seller.name}</td>
                  <td>{seller.email}</td>
                  <td>{seller.location}</td>
                  <td>
                    <span
                      className={`seller-status ${seller.status.toLowerCase()}`}
                    >
                      {seller.status}
                    </span>
                  </td>
                  <td>
                    {seller.status === "Pending" ? (
                      <div className="seller-actions">
                        <button
                          onClick={() =>
                            updateStatus(seller.id, "Approved")
                          }
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(seller.id, "Rejected")
                          }
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="seller-reviewed">
                        Reviewed
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredSellers.length === 0 && (
                <tr>
                  <td colSpan="5" className="seller-empty">
                    No seller applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Sellers;
