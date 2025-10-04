import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="page"
      style={{
        backgroundImage: "url('https://img.freepik.com/free-photo/sports-tools_53876-138077.jpg?semt=ais_incoming&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="hero fade-in-up">
        <h1 className="h1">SportBooking Qazaqstan</h1>
        <p className="muted">Адамдар спортзал, футбол алаңы, бассейн сияқты орындарды интернет арқылы брондай алады. Уақытты, күнді таңдайды. Әр мекеме туралы пікір қалдыруға болады.</p>
        <div style={{ marginTop:18 }}>
          <Link className="btn" to="/venues">Барлық орындар</Link>
          <Link to="/reviews" style={{ marginLeft:12, color:"white", textDecoration:"none", padding:"12px 16px", borderRadius:10, background:"rgba(255,255,255,0.06)", fontWeight:700 }}>Отзывы</Link>
        </div>

        <div style={{ display:"flex", gap:12, marginTop:22, justifyContent:"center", flexWrap:"wrap" }}>
          <div className="glass-panel" style={{ maxWidth:520, textAlign:"left" }}>
            <h3 style={{ margin:"6px 0 8px", color:"white" }}>Как это работает</h3>
            <ol style={{ margin:"0 0 0 18px", color:"var(--muted)" }}>
              <li>Выбираешь место</li>
              <li>Выбираешь дату и время</li>
              <li>Подтверждаешь бронь — и всё готово</li>
            </ol>
            <div style={{ marginTop:10 }} className="small">Бронирования хранятся в localStorage — тестовый режим.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
