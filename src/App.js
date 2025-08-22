import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";
import Timetable from "./pages/Timetable";
import Exams from "./pages/Exams";
import Fees from "./pages/Fees";
import Library from "./pages/Library";
import Staff from "./pages/Staff";
import StaffAttendance from "./pages/StaffAttendance";
import StaffFees from "./pages/StaffFees";
import Login from "./pages/Login";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn"); // "true" if logged in

  return (
    <Router>
      <Routes>
        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            isLoggedIn ? (
              <div style={{ display: "flex", minHeight: "100vh" }}>
                <Navbar />
                <div
                  style={{
                    flex: 1,
                    minHeight: "100vh",
                    padding: 20,
                    marginLeft: 240, // sidebar width
                    backgroundColor: "#f5f6fa",
                  }}
                >
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/students" element={<Students />} />
                    <Route path="/attendance" element={<Attendance />} />
                    <Route path="/timetable" element={<Timetable />} />
                    <Route path="/exams" element={<Exams />} />
                    <Route path="/fees" element={<Fees />} />
                    <Route path="/library" element={<Library />} />
                    <Route path="/staff" element={<Staff />} />
                    <Route path="/staff-attendance" element={<StaffAttendance />} />
                    <Route path="/staff-fees" element={<StaffFees />} />
                  </Routes>
                </div>
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
