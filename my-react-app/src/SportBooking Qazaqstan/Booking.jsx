import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const venues = [
  { id: 1, name: "Astana Arena", type: "Футбол алаңы", location: "Астана", image: "https://fcastana.kz/img/stadion_g5.jpg", description: "30 000 орындық футбол стадион." },
  // остальные объекты
];

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [venue, setVenue] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "" });

  useEffect(() => {
    const v = venues.find(v => v.id === Number(id));
    if (v) setVenue(v);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleBooking = () => {
    if (!form.name || !form.phone || !form.date || !form.time) {
      alert("❌ Заполните все поля!");
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      alert("❌ Сначала войдите!");
      navigate("/login");
      return;
    }

    const allBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    allBookings.push({
      ...form,
      venueId: venue.id,
      venueName: venue.name,
      userEmail: currentUser.email,
    });
    localStorage.setItem("bookings", JSON.stringify(allBookings));

    alert("✅ Бронь сохранена!");
    navigate("/profile");
  };

  if (!venue) return <div className="page"><div className="hero">Зал не найден</div></div>;

  return (
    <div className="page" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "linear-gradient(to right, #0f2027, #203a43, #2c5364)" }}>
      <div className="glass-panel" style={{
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(12px)",
        borderRadius: "16px",
        padding: "30px",
        width: "95%",
        maxWidth: "400px",
        color: "white",
        boxShadow: "0 8px 32px rgba(0,0,0,0.37)"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Брондау: {venue.name}</h2>
        
        <label>Имя</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} style={inputStyle} />

        <label>Телефон</label>
        <input type="text" name="phone" value={form.phone} onChange={handleChange} style={inputStyle} />

        <label>Дата</label>
        <input type="date" name="date" value={form.date} onChange={handleChange} style={inputStyle} />

        <label>Время</label>
        <input type="time" name="time" value={form.time} onChange={handleChange} style={inputStyle} />

        <div style={{ marginTop:"20px", display:"flex", justifyContent:"space-between" }}>
          <button className="btn" style={btnStyle} onClick={handleBooking}>✅ Подтвердить</button>
          <button className="btn" style={{ ...btnStyle, background: "crimson" }} onClick={() => navigate(-1)}>❌ Отмена</button>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "8px 0 16px",
  borderRadius: "8px",
  border: "1px solid rgba(255,255,255,0.5)",
  background: "rgba(255,255,255,0.15)",
  color: "white",
  outline: "none",
  fontSize: "16px"
};

const btnStyle = {
  padding: "12px 20px",
  borderRadius: "8px",
  border: "none",
  background: "#1abc9c",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  flex: 1,
  transition: "0.3s"
};
