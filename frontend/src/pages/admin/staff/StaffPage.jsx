import React, { useState, useEffect } from "react";
import {
  getStaff,
  addStaff,
  updateStaff,
  deleteStaff,
} from "../../../api/staffService";
import { FaEdit, FaTrash, FaPlus, FaEye } from "react-icons/fa";
import { isAdmin } from "../../../utils/auth";
import "./StaffPage.css";
import Loader from "../../../components/loader/Loader";

const StaffPage = () => {
  const [staffList, setStaffList] = useState([]);
  const [filteredStaff, setFilteredStaff] = useState([]);
  const [search, setSearch] = useState("");

  // Add/Edit Modal
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    idProofType: "",
    idProofNumber: "",
  });

  const [loading, setLoading] = useState(false);

  // View Modal
  const [viewStaff, setViewStaff] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  useEffect(() => {
    fetchStaff();
  }, []);

  useEffect(() => {
    filterStaff();
  }, [search, staffList]);

  const fetchStaff = async () => {
    setLoading(true);
    try {
      const data = await getStaff();
      setStaffList(data);
    } catch (err) {
      console.error(err);
      alert("Error fetching staff");
    } finally {
      setLoading(false);
    }
  };

  const filterStaff = () => {
    const filtered = staffList.filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredStaff(filtered);
    setCurrentPage(1);
  };

  const openModal = (staff = null) => {
    if (!isAdmin()) return;

    if (staff) {
      setForm({
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        password: "", // keep empty in edit
        idProofType: staff.idProofType || "",
        idProofNumber: staff.idProofNumber || "",
      });
      setEditingId(staff._id);
    } else {
      setForm({
        name: "",
        email: "",
        phone: "",
        password: "",
        idProofType: "",
        idProofNumber: "",
      });
      setEditingId(null);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const openViewModal = (staff) => {
    setViewStaff(staff);
  };

  const closeViewModal = () => {
    setViewStaff(null);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = { ...form };
      // Do not update password if empty during edit
      if (editingId && !payload.password) {
        delete payload.password;
      }

      if (editingId) {
        await updateStaff(editingId, payload);
      } else {
        await addStaff(payload);
      }

      fetchStaff();
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Error saving staff");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    setLoading(true);
    try {
      await deleteStaff(id);
      fetchStaff();
    } catch (err) {
      console.error(err);
      alert("Error deleting staff");
    } finally {
      setLoading(false);
    }
  };

  // Pagination
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentRows = filteredStaff.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredStaff.length / rowsPerPage);

  return (
    <>
      {loading && <Loader text="Please wait..." />}

      <div className="staff-page">
        <h2>Manage Staff</h2>

        <div className="staff-header">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="staff-search"
          />

          {isAdmin() && (
            <button className="add-btn" onClick={() => openModal()}>
              <FaPlus /> Add Staff
            </button>
          )}
        </div>

        <table className="staff-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map((staff) => (
              <tr key={staff._id}>
                <td>{staff.name}</td>
                <td>{staff.email}</td>
                <td>{staff.phone}</td>
                <td>
                  <button
                    className="view-btn"
                    onClick={() => openViewModal(staff)}
                  >
                    <FaEye />
                  </button>

                  {isAdmin() && (
                    <>
                      <button
                        className="edit-btn"
                        onClick={() => openModal(staff)}
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(staff._id)}
                      >
                        <FaTrash />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                className={currentPage === i + 1 ? "active" : ""}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        )}

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="modal-overlay" onClick={closeModal}>
            <div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <h3>{editingId ? "Edit Staff" : "Add Staff"}</h3>

              <form onSubmit={handleSubmit}>
                <input
                  name="name"
                  placeholder="Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <input
                  name="phone"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />

                <input
                  type="password"
                  name="password"
                  placeholder={
                    editingId
                      ? "New Password (leave blank to keep same)"
                      : "Password"
                  }
                  value={form.password}
                  onChange={handleChange}
                  required={!editingId}
                />

                <select
                  name="idProofType"
                  value={form.idProofType}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select ID Proof
                  </option>
                  <option value="aadhaar">Aadhaar</option>
                  <option value="pan">PAN</option>
                  <option value="passport">Passport</option>
                  <option value="driving_license">Driving License</option>
                  <option value="voter_id">Voter ID</option>
                </select>

                <input
                  name="idProofNumber"
                  placeholder="ID Proof Number"
                  value={form.idProofNumber}
                  onChange={handleChange}
                  required
                />

                <div className="modal-buttons">
                  <button type="submit">
                    {editingId ? "Update" : "Add"}
                  </button>
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* View Modal */}
        {viewStaff && (
          <div className="modal-overlay" onClick={closeViewModal}>
            <div
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <h3>Staff Details</h3>
              <p><strong>Name:</strong> {viewStaff.name}</p>
              <p><strong>Email:</strong> {viewStaff.email}</p>
              <p><strong>Phone:</strong> {viewStaff.phone}</p>
              <p><strong>ID Proof:</strong> {viewStaff.idProofType}</p>
              <p><strong>ID Number:</strong> {viewStaff.idProofNumber}</p>
              <p>
                <strong>Created At:</strong>{" "}
                {new Date(viewStaff.createdAt).toLocaleString("en-IN", {
                  weekday: "short",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })}
              </p>

              <button className="cancel-btn" onClick={closeViewModal}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default StaffPage;
