import React, { useState } from "react";
import "./css/StaffAttendance.css";

export default function StaffAttendance() {
  const [attendanceList, setAttendanceList] = useState([]);
  const [form, setForm] = useState({
    staffName: "",
    date: new Date().toISOString().split("T")[0],
    status: "Present",
    remarks: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.staffName || !form.date || !form.status) {
      alert("⚠️ Please fill all required fields!");
      return;
    }
    setAttendanceList([...attendanceList, { ...form, id: Date.now() }]);
    setForm({
      staffName: "",
      date: new Date().toISOString().split("T")[0],
      status: "Present",
      remarks: ""
    });
  };

  const handleDelete = (id) => {
    setAttendanceList(attendanceList.filter((a) => a.id !== id));
  };

  return (
    <div className="attendance-container">
      <h1>📝 Staff Attendance</h1>

      {/* Add Attendance Form */}
      <form onSubmit={handleSubmit} className="attendance-form">
        <input
          type="text"
          name="staffName"
          placeholder="Staff Name"
          value={form.staffName}
          onChange={handleChange}
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Present</option>
          <option>Absent</option>
          <option>Leave</option>
        </select>
        <input
          type="text"
          name="remarks"
          placeholder="Remarks (optional)"
          value={form.remarks}
          onChange={handleChange}
        />
        <button type="submit" className="add-btn">➕ Add Attendance</button>
      </form>

      {/* Attendance Table */}
      <table className="attendance-table">
        <thead>
          <tr>
            <th>Staff Name</th>
            <th>Date</th>
            <th>Status</th>
            <th>Remarks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {attendanceList.map((a) => (
            <tr key={a.id}>
              <td>{a.staffName}</td>
              <td>{a.date}</td>
              <td>{a.status}</td>
              <td>{a.remarks}</td>
              <td>
                <button
                  onClick={() => handleDelete(a.id)}
                  className="delete-btn"
                >
                  ❌ Delete
                </button>
              </td>
            </tr>
          ))}
          {attendanceList.length === 0 && (
            <tr>
              <td colSpan="5" className="empty-msg">
                No Attendance Added Yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
