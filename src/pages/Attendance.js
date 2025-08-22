import { useState } from "react";
import "./css/Attendance.css";

export default function Attendance() {
  const [date, setDate] = useState("");
  const [attendance, setAttendance] = useState({});

  // Dummy Students List
  const students = [
    { id: 1, name: "Rahul Sharma", class: "10A" },
    { id: 2, name: "Priya Gupta", class: "10A" },
    { id: 3, name: "Aman Verma", class: "10A" },
    { id: 4, name: "Simran Kaur", class: "10A" },
  ];

  // Attendance Change
  const handleAttendance = (id, status) => {
    setAttendance((prev) => ({ ...prev, [id]: status }));
  };

  const handleSubmit = () => {
    if (!date) {
      alert("⚠️ Please select date first!");
      return;
    }
    console.log("📅 Date:", date);
    console.log("📋 Attendance:", attendance);
    alert("✅ Attendance Saved Successfully!");
  };

  return (
    <div className="attendance-container">
      <h1 className="title">📅 Student Attendance</h1>

      {/* Date Input */}
      <div className="date-section">
        <label>Select Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* Students List */}
      <table className="attendance-table">
        <thead>
          <tr>
            <th>Admission No.</th>
            <th>Student Name</th>
            <th>Class</th>
            <th>Attendance</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td>{1000 + stu.id}</td>
              <td>{stu.name}</td>
              <td>{stu.class}</td>
              <td>
                <button
                  className={`btn present ${
                    attendance[stu.id] === "Present" ? "active" : ""
                  }`}
                  onClick={() => handleAttendance(stu.id, "Present")}
                >
                  Present
                </button>
                <button
                  className={`btn absent ${
                    attendance[stu.id] === "Absent" ? "active" : ""
                  }`}
                  onClick={() => handleAttendance(stu.id, "Absent")}
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Submit Button */}
      <div className="submit-section">
        <button className="btn save-btn" onClick={handleSubmit}>
          💾 Save Attendance
        </button>
      </div>
    </div>
  );
}
