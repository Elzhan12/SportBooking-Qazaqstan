import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


export default function Register() {
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!email || !nickname || !password || !confirmPassword) {
      alert("⚠️ Заполни все поля!");
      return;
    }

    if (password !== confirmPassword) {
      alert("⚠️ Пароли не совпадают!");
      return;
    }

    // Получаем всех пользователей
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find(u => u.email === email);

    if (exists) {
      alert("⚠️ Такой email уже зарегистрирован!");
      return;
    }

    // Создаём нового пользователя
    const newUser = { email, nickname, password, balance: 0, level: 1, games: 0 };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    alert("✅ Регистрация успешна!");
    navigate("/profile"); // после регистрации идём в профиль
  };

  return (
    <div className="page flex justify-center items-center">
      <div className="glass-panel" style={{ maxWidth:"400px", width:"100%", padding:"24px", borderRadius:"16px", boxShadow:"0 10px 40px rgba(0,0,0,0.6)" }}>
        <h2 className="h1" style={{ textAlign:"center" }}>Регистрация</h2>
        <form>
          <label>Email</label>
          <input type="email" placeholder="Введите email" value={email} onChange={e => setEmail(e.target.value)} />
          <label>Никнейм</label>
          <input type="text" placeholder="Введите ник" value={nickname} onChange={e => setNickname(e.target.value)} />
          <label>Пароль</label>
          <input type="password" placeholder="Введите пароль" value={password} onChange={e => setPassword(e.target.value)} />
          <label>Повтори пароль</label>
          <input type="password" placeholder="Повтори пароль" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          <button type="button" className="btn" style={{ width:"100%", marginTop:"12px" }} onClick={handleRegister}>
            Зарегистрироваться
          </button>
        </form>
        <p className="small" style={{ marginTop:"12px", textAlign:"center" }}>
          Уже есть аккаунт? <Link to="/login" style={{ color:"var(--accent)" }}>Войти</Link>
        </p>
      </div>
    </div>
  );
}
