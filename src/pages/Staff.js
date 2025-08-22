import React, { useState } from "react";
import "./css/Staff.css";

export default function Staff() {
  const [staffList, setStaffList] = useState([]);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    dateOfBirth: "",
    joiningDate: "",
    designation: "",
    department: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Add staff
  const handleSubmit = (e) => {
    e.preventDefault();
    const requiredFields = [
      "firstName",
      "designation",
      "email",
      "phone",
      "department",
    ];
    for (let field of requiredFields) {
      if (!form[field]) {
        alert("⚠️ Please fill all required fields");
        return;
      }
    }
    const newStaff = {
      id: Date.now(),
      joiningDate: form.joiningDate || new Date().toISOString().split("T")[0],
      ...form,
    };
    setStaffList([...staffList, newStaff]);
    setForm({
      firstName: "",
      lastName: "",
      gender: "",
      dateOfBirth: "",
      joiningDate: "",
      designation: "",
      department: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });
  };

  // Delete staff
  const handleDelete = (id) => {
    setStaffList(staffList.filter((s) => s.id !== id));
  };

  return (
    <div className="staff-container">
      <h1 className="title">👨‍🏫 Staff Management</h1>

      {/* Staff Form */}
      <div >
        <h2 className="card-title">➕ Add New Staff</h2>
        <div className="form">
          <input type="text" name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} />
          <input type="text" name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} />
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input type="date" name="dateOfBirth" placeholder="Date of Birth" value={form.dateOfBirth} onChange={handleChange} />
          <input type="date" name="joiningDate" placeholder="Joining Date" value={form.joiningDate} onChange={handleChange} />
          <input type="text" name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} />
          <input type="text" name="department" placeholder="Department" value={form.department} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input type="text" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
          <input type="text" name="address" placeholder="Address" value={form.address} onChange={handleChange} />
          <input type="text" name="city" placeholder="City" value={form.city} onChange={handleChange} />
          <input type="text" name="state" placeholder="State" value={form.state} onChange={handleChange} />
          <input type="text" name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} />
          <button onClick={handleSubmit}>Add Staff</button>
        </div>
      </div>

      {/* Staff List Table */}
      <div >
        <h2 className="card-title">📋 Staff List</h2>
        <div className="table-container">
          <table className="staff-table">
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Gender</th>
                <th>DOB</th>
                <th>Joining Date</th>
                <th>Designation</th>
                <th>Department</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>Pincode</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {staffList.length === 0 ? (
                <tr>
                  <td colSpan="14" className="empty">No Staff Added 👨‍💼</td>
                </tr>
              ) : (
                staffList.map((s) => (
                  <tr key={s.id}>
                    <td>{s.firstName}</td>
                    <td>{s.lastName}</td>
                    <td>{s.gender}</td>
                    <td>{s.dateOfBirth}</td>
                    <td>{s.joiningDate}</td>
                    <td>{s.designation}</td>
                    <td>{s.department}</td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>
                    <td>{s.address}</td>
                    <td>{s.city}</td>
                    <td>{s.state}</td>
                    <td>{s.pincode}</td>
                    <td>
                      <button className="delete-btn" onClick={() => handleDelete(s.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
