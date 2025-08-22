import React, { useState } from "react";
import "./css/StaffFees.css";

export default function StaffFees() {
  const [feesList, setFeesList] = useState([]);
  const [form, setForm] = useState({
    staffName: "",
    monthYear: "",
    baseSalary: "",
    bonus: "",
    deductions: "",
    paymentStatus: "Paid",
    remarks: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.staffName || !form.monthYear || !form.baseSalary) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    const netSalary = 
      parseFloat(form.baseSalary) + parseFloat(form.bonus || 0) - parseFloat(form.deductions || 0);

    setFeesList([...feesList, { ...form, id: Date.now(), netSalary }]);
    setForm({
      staffName: "",
      monthYear: "",
      baseSalary: "",
      bonus: "",
      deductions: "",
      paymentStatus: "Paid",
      remarks: ""
    });
  };

  const handleDelete = (id) => {
    setFeesList(feesList.filter((f) => f.id !== id));
  };

  return (
    <div className="stafffees-container">
      <h1>💰 Staff Fees Management</h1>

      {/* Add Fees Form */}
      <form onSubmit={handleSubmit} className="stafffees-form">
        <input type="text" name="staffName" placeholder="Staff Name" value={form.staffName} onChange={handleChange} />
        <input type="text" name="monthYear" placeholder="Month-Year (e.g. August 2025)" value={form.monthYear} onChange={handleChange} />
        <input type="number" name="baseSalary" placeholder="Base Salary" value={form.baseSalary} onChange={handleChange} />
        <input type="number" name="bonus" placeholder="Bonus" value={form.bonus} onChange={handleChange} />
        <input type="number" name="deductions" placeholder="Deductions" value={form.deductions} onChange={handleChange} />
        <select name="paymentStatus" value={form.paymentStatus} onChange={handleChange}>
          <option>Paid</option>
          <option>Pending</option>
          <option>Due</option>
        </select>
        <input type="text" name="remarks" placeholder="Remarks (optional)" value={form.remarks} onChange={handleChange} />
        <button type="submit" className="add-btn">➕ Add Fee</button>
      </form>

      {/* Fees Table */}
      <table className="stafffees-table">
        <thead>
          <tr>
            <th>Staff Name</th>
            <th>Month-Year</th>
            <th>Base Salary</th>
            <th>Bonus</th>
            <th>Deductions</th>
            <th>Net Salary</th>
            <th>Status</th>
            <th>Remarks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {feesList.length === 0 ? (
            <tr>
              <td colSpan="9" className="empty-msg">No Fees Added Yet</td>
            </tr>
          ) : (
            feesList.map((f) => (
              <tr key={f.id}>
                <td>{f.staffName}</td>
                <td>{f.monthYear}</td>
                <td>{f.baseSalary}</td>
                <td>{f.bonus || 0}</td>
                <td>{f.deductions || 0}</td>
                <td>{f.netSalary}</td>
                <td>{f.paymentStatus}</td>
                <td>{f.remarks}</td>
                <td>
                  <button onClick={() => handleDelete(f.id)} className="delete-btn">❌ Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
