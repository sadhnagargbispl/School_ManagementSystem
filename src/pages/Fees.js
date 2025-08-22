import React, { useState } from "react";
import "./css/Fees.css";

export default function Fees() {
  const [feesList, setFeesList] = useState([]);
  const [form, setForm] = useState({
    admissionNo: "",
    studentName: "",
    className: "",
    month: "",
    amount: "",
    status: "Unpaid"
  });

  // Input Change Handler
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add Fees
  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !form.admissionNo ||
      !form.studentName ||
      !form.className ||
      !form.month ||
      !form.amount
    ) {
      alert("⚠️ Please fill all fields!");
      return;
    }
    setFeesList([...feesList, { ...form, id: Date.now() }]);
    setForm({
      admissionNo: "",
      studentName: "",
      className: "",
      month: "",
      amount: "",
      status: "Unpaid"
    });
  };

  // Delete Fees
  const handleDelete = (id) => {
    setFeesList(feesList.filter((f) => f.id !== id));
  };

  // Mark Paid
  const handlePaid = (id) => {
    setFeesList(
      feesList.map((f) =>
        f.id === id ? { ...f, status: "Paid" } : f
      )
    );
  };

  return (
    <div className="fees-container">
      <h1>💰 Fees Management</h1>

      {/* Fees Form */}
      <form onSubmit={handleSubmit} className="fees-form">
        <input
          type="text"
          name="admissionNo"
          placeholder="Admission No"
          value={form.admissionNo}
          onChange={handleChange}
        />
        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={form.studentName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="className"
          placeholder="Class (e.g. 10th A)"
          value={form.className}
          onChange={handleChange}
        />
        <select
          name="month"
          value={form.month}
          onChange={handleChange}
        >
          <option value="">Select Month</option>
          <option value="January">January</option>
          <option value="February">February</option>
          <option value="March">March</option>
          <option value="April">April</option>
          <option value="May">May</option>
          <option value="June">June</option>
          <option value="July">July</option>
          <option value="August">August</option>
          <option value="September">September</option>
          <option value="October">October</option>
          <option value="November">November</option>
          <option value="December">December</option>
        </select>
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
        />
        <button type="submit">➕ Add Fees</button>
      </form>

      {/* Fees Table */}
      <table className="fees-table">
        <thead>
          <tr>
            <th>Admission No</th>
            <th>Student</th>
            <th>Class</th>
            <th>Month</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {feesList.map((f) => (
            <tr key={f.id}>
              <td>{f.admissionNo}</td>
              <td>{f.studentName}</td>
              <td>{f.className}</td>
              <td>{f.month}</td>
              <td>₹{f.amount}</td>
              <td
                style={{
                  color: f.status === "Paid" ? "green" : "red",
                  fontWeight: "bold"
                }}
              >
                {f.status}
              </td>
              <td>
                {f.status === "Unpaid" && (
                  <button
                    onClick={() => handlePaid(f.id)}
                    className="paid-btn"
                  >
                    ✅ Mark Paid
                  </button>
                )}
                <button
                  onClick={() => handleDelete(f.id)}
                  className="delete-btn"
                >
                  ❌ Delete
                </button>
              </td>
            </tr>
          ))}
          {feesList.length === 0 && (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No Fees Records Yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
