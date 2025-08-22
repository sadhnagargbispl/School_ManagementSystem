import React, { useState } from "react";
import "./css/Exams.css";

export default function Exams() {
  const [exams, setExams] = useState([]);
  const [form, setForm] = useState({
    examName: "",
    className: "",
    subject: "",
    examDate: "",
    startTime: "",
    endTime: "",
    totalMarks: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !form.examName ||
      !form.className ||
      !form.subject ||
      !form.examDate ||
      !form.startTime ||
      !form.endTime ||
      !form.totalMarks
    ) {
      alert("⚠️ Please fill all fields!");
      return;
    }
    setExams([...exams, { ...form, id: Date.now() }]);
    setForm({
      examName: "",
      className: "",
      subject: "",
      examDate: "",
      startTime: "",
      endTime: "",
      totalMarks: ""
    });
  };

  const handleDelete = (id) => {
    setExams(exams.filter((e) => e.id !== id));
  };

  return (
    <div className="exams-container">
      <h1>📝 Exams Management</h1>

      {/* Add Exam Form */}
      <form onSubmit={handleSubmit} className="exams-form">
        <div className="form-grid">
          <input type="text" name="examName" placeholder="Exam Name" value={form.examName} onChange={handleChange} />
          <input type="text" name="className" placeholder="Class (e.g. 10th A)" value={form.className} onChange={handleChange} />
          <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
          <input type="date" name="examDate" value={form.examDate} onChange={handleChange} />
          <input type="time" name="startTime" value={form.startTime} onChange={handleChange} />
          <input type="time" name="endTime" value={form.endTime} onChange={handleChange} />
          <input type="number" name="totalMarks" placeholder="Total Marks" value={form.totalMarks} onChange={handleChange} />
        </div>
        <button type="submit" className="add-btn">➕ Add Exam</button>
      </form>

      {/* Exams Table */}
      <table className="exams-table">
        <thead>
          <tr>
            <th>Exam Name</th>
            <th>Class</th>
            <th>Subject</th>
            <th>Date</th>
            <th>Time</th>
            <th>Total Marks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {exams.map((e) => (
            <tr key={e.id}>
              <td>{e.examName}</td>
              <td>{e.className}</td>
              <td>{e.subject}</td>
              <td>{e.examDate}</td>
              <td>{e.startTime} - {e.endTime}</td>
              <td>{e.totalMarks}</td>
              <td>
                <button onClick={() => handleDelete(e.id)} className="delete-btn">❌ Delete</button>
              </td>
            </tr>
          ))}
          {exams.length === 0 && (
            <tr>
              <td colSpan="7" className="empty-msg">No Exams Added Yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
