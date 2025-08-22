import React, { useState } from "react";
import "./css/Library.css";

export default function Library() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    status: "Available"
  });

  // Input change handler
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add book
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.author || !form.category || !form.isbn) {
      alert("Please fill all fields!");
      return;
    }
    setBooks([...books, { ...form, id: Date.now() }]);
    setForm({ title: "", author: "", category: "", isbn: "", status: "Available" });
  };

  // Delete book
  const handleDelete = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  return (
    <div className="library-container">
      <h1>📚 Library Management</h1>

      {/* Add Book Form */}
      <form onSubmit={handleSubmit} className="library-form">
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={form.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />
        <input
          type="text"
          name="isbn"
          placeholder="ISBN Number"
          value={form.isbn}
          onChange={handleChange}
        />
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Available</option>
          <option>Issued</option>
        </select>
        <button type="submit">➕ Add Book</button>
      </form>

      {/* Book List */}
      <table className="library-table">
        <thead>
          <tr>
            <th>📖 Title</th>
            <th>✍ Author</th>
            <th>🏷 Category</th>
            <th>🔢 ISBN</th>
            <th>📌 Status</th>
            <th>⚡ Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.category}</td>
              <td>{b.isbn}</td>
              <td>{b.status}</td>
              <td>
                <button onClick={() => handleDelete(b.id)} className="delete-btn">
                  ❌ Delete
                </button>
              </td>
            </tr>
          ))}
          {books.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No Books Available 📭
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
