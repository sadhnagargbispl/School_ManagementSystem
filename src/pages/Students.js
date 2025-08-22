import { useState } from "react";
import "./css/Students.css";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    className: "",
    section: "",
    admissionDate: "",  // optional, can default to today
    address: "",
    city: "",
    state: "",
    pincode: "",
    parentName: "",
    parentContact: "",
    email: "",
    phone: "",
  });

  // Generate next admission number
  const generateAdmissionNo = () => {
    if (students.length === 0) return 2025001;
    return students[students.length - 1].admissionNo + 1;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add student
  const addStudent = () => {
    // Check required fields
    const requiredFields = [
      "firstName",
      "dateOfBirth",
      "gender",
      "className",
      "section",
      "address",
      "city",
      "state",
      "pincode",
      "parentName",
      "parentContact",
      "email",
      "phone",
    ];
    for (let field of requiredFields) {
      if (!formData[field]) {
        alert("⚠️ Please fill all fields");
        return;
      }
    }

    const newStudent = {
      admissionNo: generateAdmissionNo(),
      admissionDate: formData.admissionDate || new Date().toISOString().split("T")[0],
      ...formData,
    };
    setStudents([...students, newStudent]);

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "",
      className: "",
      section: "",
      admissionDate: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      parentName: "",
      parentContact: "",
      email: "",
      phone: "",
    });
  };

  // Delete student
  const deleteStudent = (admissionNo) => {
    setStudents(students.filter((s) => s.admissionNo !== admissionNo));
  };

  return (
    <div className="students-container">
      <h1 className="title">🎓 Students Management</h1>

      {/* Add Student Form */}
      <div >
        <h2 className="card-title">➕ Add New Student</h2>
        <div className="form">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
          <input
            type="date"
            name="dateOfBirth"
            placeholder="Date of Birth"
            value={formData.dateOfBirth}
            onChange={handleChange}
          />
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="text"
            name="className"
            placeholder="Class (e.g., 10th)"
            value={formData.className}
            onChange={handleChange}
          />
          <input
            type="text"
            name="section"
            placeholder="Section (e.g., A)"
            value={formData.section}
            onChange={handleChange}
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
          />
          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
          />
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
          />
          <input
            type="text"
            name="parentName"
            placeholder="Parent Name"
            value={formData.parentName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="parentContact"
            placeholder="Parent Contact"
            value={formData.parentContact}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
          <button onClick={addStudent}>Add Student</button>
        </div>
      </div>

      {/* Student List Table */}
      <div >
        <h2 className="card-title">📋 Student List</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Admission No</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>DOB</th>
                <th>Gender</th>
                <th>Class</th>
                <th>Section</th>
                <th>Admission Date</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>Pincode</th>
                <th>Parent Name</th>
                <th>Parent Contact</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="17" className="empty">
                    No students added yet
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.admissionNo}>
                    <td>{s.admissionNo}</td>
                    <td>{s.firstName}</td>
                    <td>{s.lastName}</td>
                    <td>{s.dateOfBirth}</td>
                    <td>{s.gender}</td>
                    <td>{s.className}</td>
                    <td>{s.section}</td>
                    <td>{s.admissionDate}</td>
                    <td>{s.address}</td>
                    <td>{s.city}</td>
                    <td>{s.state}</td>
                    <td>{s.pincode}</td>
                    <td>{s.parentName}</td>
                    <td>{s.parentContact}</td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteStudent(s.admissionNo)}
                      >
                        Delete
                      </button>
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
