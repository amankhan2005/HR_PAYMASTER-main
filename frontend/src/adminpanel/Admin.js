 import React, { useState } from 'react';
import adminBg from '../images/bg-1.avif'; 
import { FaEnvelope, FaLock } from "react-icons/fa"; 
import { useNavigate } from 'react-router-dom';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css'; // Ensure Bootstrap is imported

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/admin/adminlogin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();

      if (data.msg === "Login successful") {
        localStorage.setItem('useradmin', data.token); 
        setEmail("");
        setPassword("");
        navigate('/admindash');
      } else {
        alert("Invalid Email or Password");
      }
    } catch (err) {
      console.error("Server Error:", err);
      alert("Server Error. Please try again later.");
    }
  };

  const pageStyle = {
    backgroundImage: `url(${adminBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const formContainerStyle = {
    background: 'rgba(33, 37, 41, 0.9)', 
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(255, 255, 255, 0.2)', 
    width: '420px',
  };

  return (
    <>
      <Navbar />
      <div style={pageStyle}>
        <div style={formContainerStyle}>
          <h2 className="text-white text-center mb-4">Admin Login</h2>
          <p className="text-white text-center mb-4">Secure Access to Admin Panel</p>
          <form onSubmit={handleLogin}>
            <div className="input-group mb-3">
              <span className="input-group-text" style={{ backgroundColor: "rgba(255, 255, 255, 0.2)", color: "white", border: "none" }}>
                <FaEnvelope />
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ backgroundColor: "rgba(255, 255, 255, 0.1)", color: "white", border: "none", outline: "none" }}
              />
            </div>
            <div className="input-group mb-3">
              <span className="input-group-text" style={{ backgroundColor: "rgba(255, 255, 255, 0.2)", color: "white", border: "none" }}>
                <FaLock />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ backgroundColor: "rgba(255, 255, 255, 0.1)", color: "white", border: "none", outline: "none" }}
              />
            </div>
            <button type="submit" className="btn w-100 mb-3" style={{ backgroundColor: "rgba(255, 255, 255, 0.8)", color: "#000", border: "none" }}>
              Login
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default AdminLogin;
