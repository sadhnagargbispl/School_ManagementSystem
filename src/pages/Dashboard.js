import "./css/Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1 className="title">📊 School Dashboard</h1>

      <div className="cards-grid">
        <div className="card">
          <h2 className="card-title">🎓 Students</h2>
          <p className="card-number">120</p>
          <p className="card-desc">Total Enrolled Students</p>
          <a href="/students" className="btn">View Students</a>
        </div>

        <div className="card">
          <h2 className="card-title">👩‍🏫 Staff</h2>
          <p className="card-number">25</p>
          <p className="card-desc">Active Teachers & Staff</p>
          <a href="/staff" className="btn">View Staff</a>
        </div>

        <div className="card">
          <h2 className="card-title">📅 Tasks</h2>
          <p className="card-number">18</p>
          <p className="card-desc">Pending School Tasks</p>
          <a href="/tasks" className="btn">Manage Tasks</a>
        </div>

        <div className="card">
          <h2 className="card-title">📈 Reports</h2>
          <p className="card-number">5</p>
          <p className="card-desc">Performance & Attendance</p>
          <a href="/reports" className="btn">View Reports</a>
        </div>
      </div>
    </div>
  );
}
