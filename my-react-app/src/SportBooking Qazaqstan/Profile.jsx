import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) {
      setProfile(user);
      setFormData(user);
      const allBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
      const userBookings = allBookings.filter(b => b.userEmail === user.email);
      setBookings(userBookings);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "avatar" && files[0]) {
      setFormData({ ...formData, avatar: URL.createObjectURL(files[0]) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSave = () => {
    setProfile(formData);
    localStorage.setItem("currentUser", JSON.stringify(formData));

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const index = users.findIndex(u => u.email === profile.email);
    if (index !== -1) {
      users[index] = formData;
      localStorage.setItem("users", JSON.stringify(users));
    }

    setEditMode(false);
    alert("✅ Профиль обновлён!");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  if (!profile) return <div className="page"><div className="hero">Пользователь не найден</div></div>;

  return (
    <div className="page">
      <div className="hero" style={{ textAlign: "center" }}>
        <img
          src={profile.avatar || "https://picsum.photos/140"}
          alt="avatar"
          style={{ width: "140px", height: "140px", borderRadius: "50%", objectFit: "cover", border: "3px solid var(--accent)", marginBottom: "16px" }}
        />
        <h2 style={{ color: "white", margin: "6px 0" }}>{profile.nickname}</h2>
        <p className="muted">Email: {profile.email}</p>
        {profile.age && <p className="muted">Возраст: {profile.age}</p>}

        {!editMode ? (
          <>
            <button className="btn" onClick={() => setEditMode(true)}>✏️ Редактировать профиль</button>
            <button
              className="btn"
              style={{ marginLeft: "12px", background: "crimson", color: "white" }}
              onClick={handleLogout}
            >
              🚪 Выйти
            </button>
          </>
        ) : (
          <div className="glass-panel" style={{ marginTop: "20px", padding: "20px" }}>
            <h3 style={{ marginBottom: "12px" }}>Изменить профиль</h3>
            <form>
              <label>Никнейм</label>
              <input type="text" name="nickname" value={formData.nickname} onChange={handleChange} />

              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} />

              <label>Возраст</label>
              <input type="number" name="age" value={formData.age || ""} onChange={handleChange} />

              <label>Загрузить аватар</label>
              <input type="file" name="avatar" accept="image/*" onChange={handleChange} />

              <div style={{ marginTop: "14px" }}>
                <button type="button" className="btn" onClick={handleSave}>💾 Сохранить</button>
                <button type="button" className="btn" style={{ marginLeft: "10px", background: "crimson", color: "white" }} onClick={() => setEditMode(false)}>❌ Отмена</button>
              </div>
            </form>
          </div>
        )}

        <h3 style={{ marginTop: "30px" }}>Мои брони</h3>
        {bookings.length === 0 ? (
          <p>У вас нет бронирований</p>
        ) : (
          <div className="grid-3">
            {bookings.map((b, idx) => (
              <div className="card" key={idx}>
                <div className="card-body">
                  <h4>{b.venueName}</h4>
                  <p>Имя: {b.name}</p>
                  <p>Телефон: {b.phone}</p>
                  <p>Дата: {b.date}</p>
                  <p>Время: {b.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
