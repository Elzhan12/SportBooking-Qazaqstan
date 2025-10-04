import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      alert("⚠️ Заполни все поля!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      alert("❌ Неверный email или пароль!");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    alert("✅ Вход успешен!");
    navigate("/profile");
  };

  return (
    <div className="page flex justify-center items-center">
      <div className="glass-panel" style={{ maxWidth:"400px", width:"100%", padding:"24px", borderRadius:"16px", boxShadow:"0 10px 40px rgba(0,0,0,0.6)" }}>
        <h2 className="h1" style={{ textAlign:"center" }}>Вход</h2>
        <form>
          <label>Email</label>
          <input type="email" placeholder="Введите email" value={email} onChange={e => setEmail(e.target.value)} />
          <label>Пароль</label>
          <input type="password" placeholder="Введите пароль" value={password} onChange={e => setPassword(e.target.value)} />
          <button type="button" className="btn" style={{ width:"100%", marginTop:"12px" }} onClick={handleLogin}>
            Войти
          </button>
        </form>
        <p className="small" style={{ marginTop:"12px", textAlign:"center" }}>
          Нет аккаунта? <Link to="/register" style={{ color:"var(--accent)" }}>Регистрация</Link>
        </p>
      </div>
    </div>
  );
}
