import React, { useState } from "react";
import "./css/Timetable.css";

export default function Timetable() {
  const [timetables, setTimetables] = useState([]);
  const [form, setForm] = useState({
    className: "",
    subject: "",
    teacher: "",
    day: "",
    startTime: "",
    endTime: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requiredFields = ["className", "subject", "teacher", "day", "startTime", "endTime"];
    for (let field of requiredFields) {
      if (!form[field]) {
        alert("⚠️ Please fill all fields!");
        return;
      }
    }
    setTimetables([...timetables, { ...form, id: Date.now() }]);
    setForm({ className: "", subject: "", teacher: "", day: "", startTime: "", endTime: "" });
  };

  const handleDelete = (id) => {
    setTimetables(timetables.filter((t) => t.id !== id));
  };

  return (
    <div className="timetable-container">
      <h1 className="title">📅 Class Timetable</h1>

      {/* Add Timetable Form */}
      <div >
        <h2 className="card-title">➕ Add Timetable Entry</h2>
        <div className="form-grid">
          <input type="text" name="className" placeholder="Class (e.g., 10th A)" value={form.className} onChange={handleChange} />
          <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
          <input type="text" name="teacher" placeholder="Teacher Name" value={form.teacher} onChange={handleChange} />
          <select name="day" value={form.day} onChange={handleChange}>
            <option value="">Select Day</option>
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
            <option>Saturday</option>
          </select>
          <input type="time" name="startTime" value={form.startTime} onChange={handleChange} />
          <input type="time" name="endTime" value={form.endTime} onChange={handleChange} />
        </div>
        <button className="add-btn" onClick={handleSubmit}>➕ Add Timetable</button>
      </div>

      {/* Timetable List Table */}
      <div >
        <h2 className="card-title">📋 Timetable List</h2>
        <div className="table-container">
          <table className="timetable-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Subject</th>
                <th>Teacher</th>
                <th>Day</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {timetables.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-msg">No Timetable Added Yet</td>
                </tr>
              ) : (
                timetables.map((t) => (
                  <tr key={t.id}>
                    <td>{t.className}</td>
                    <td>{t.subject}</td>
                    <td>{t.teacher}</td>
                    <td>{t.day}</td>
                    <td>{t.startTime} - {t.endTime}</td>
                    <td>
                      <button className="delete-btn" onClick={() => handleDelete(t.id)}>❌ Delete</button>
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
