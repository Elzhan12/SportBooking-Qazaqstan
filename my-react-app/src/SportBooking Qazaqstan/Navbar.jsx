import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    setCurrentUser(user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigate("/login");
  };

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "12px 24px", background: "rgba(0,0,0,0.7)", color: "white" }}>
      <Link to="/" style={{ color: "white", fontWeight: "bold" }}>SportBooking</Link>
      <div style={{ display: "flex", gap: "12px" }}>
        {!currentUser ? (
          <>
            <Link to="/login" style={{ color: "white" }}>Вход</Link>
            <Link to="/register" style={{ color: "white" }}>Регистрация</Link>
          </>
        ) : (
          <>
            <Link to="/profile" style={{ color: "white" }}>{currentUser.nickname}</Link>
            <button onClick={handleLogout} style={{ background: "crimson", color: "white", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" }}>
              Выйти
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
