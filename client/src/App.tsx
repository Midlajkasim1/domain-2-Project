import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import AdminDashboard from "./pages/Dashboard"
import { ToastContainer } from "react-toastify";
import axios from "axios";

axios.defaults.withCredentials = true;

export default function App() {
  const [username, setUsername] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading,setLoading] = useState(true);

   useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const res = await axios.get("http://localhost:4005/api/users/verify-auth");
        setUsername(res.data.user.name || "User");
        setRole(res.data.user.role || "user");
      } catch (error) {
        setUsername(null);
        setRole(null);
        console.log(error)
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);


  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:4005/api/users/logout");
    } catch (error) {
      console.error("Logout error:", error);
    }
    setUsername(null);
    setRole(null);
  };
    if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div>Loading...</div>
      </div>
    );
  }
  if (!username) {
    return (
      <Router>
            <ToastContainer position="top-right" autoClose={3000} />

        <Routes>
          <Route
            path="/"
            element={<Login setUsername={setUsername} setRole={setRole} />}
          />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Routes>
        {role === "admin" ? (
          <>
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard username={username} onLogout={handleLogout} />}
            />
            <Route path="*" element={<Navigate to="/admin/dashboard" />} />
          </>
        ) : (
          <>
            <Route
              path="/home"
              element={<Home username={username} onLogout={handleLogout} />}
            />
            <Route path="*" element={<Navigate to="/home" />} />
          </>
        )}
      </Routes>
    </Router>
  );
}
