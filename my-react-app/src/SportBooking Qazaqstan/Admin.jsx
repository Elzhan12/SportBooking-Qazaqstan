import React from "react";

export default function Admin() {
  return (
    <div className="page">
      <div className="hero">
        <h1 className="h1">Admin Dashboard</h1>
        <p className="muted">
          SportBooking Qazaqstan – адамдар спортзал, футбол алаңы, бассейн сияқты орындарды 
          интернет арқылы брондай алады. Уақытты, күнді таңдайды. Әр мекеме туралы пікір қалдыруға болады.
        </p>

        <div className="grid-3" style={{ marginTop: "30px" }}>
          <div className="card glass-panel">
            <h2 className="h1" style={{ fontSize: "24px" }}>📊 Жалпы орындар</h2>
            <p className="muted">13 спорт объекті тіркелген</p>
          </div>

          <div className="card glass-panel">
            <h2 className="h1" style={{ fontSize: "24px" }}>👤 Админ</h2>
            <p className="muted">Елжан Бекмұхамед</p>
            <p className="muted">Жасы: 13</p>
          </div>

          <div className="card glass-panel">
            <h2 className="h1" style={{ fontSize: "24px" }}>📅 Жоба</h2>
            <p className="muted">2025 жылы жасалған</p>
            <p className="muted">UI: Glassmorphism + Animations</p>
          </div>
        </div>

        <div style={{ marginTop: "40px" }}>
          <h2 className="h1" style={{ fontSize: "26px" }}>ℹ️ Информация</h2>
          <p className="muted">
            Бұл сайт оқу және тәжірибе үшін жасалған. Болашақта брондау жүйесі, нақты база, 
            төлем жүйесі және Face ID аутентификациясы қосылуы мүмкін. 
          </p>
        </div>
      </div>
    </div>
  );
}
