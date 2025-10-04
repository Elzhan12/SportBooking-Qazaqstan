import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Venues from "./Venues";
import VenueDetails from "./VenueDetails";
import Booking from "./Booking";
import Reviews from "./Reviews";
import Profile from "./Profile";
import Admin from "./Admin";
import Login from "./Login";
import Register from "./Register";
import GeminiChat from "./GeminiChat";
import Navbar from "./Navbar";

const GlobalStyles = () => (
  <style>{`
    :root{
      --accent:#ff8a00;
      --muted: rgba(255,255,255,0.85);
      --glass: rgba(255,255,255,0.08);
      --glass-2: rgba(0,0,0,0.4);
      --radius:14px;
      --card-pad:14px;
    }
    *{box-sizing:border-box}
    body{ margin:0; font-family:Inter,system-ui,Arial; background:#111; color:var(--muted); -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; }

    .navbar{
      display:flex; gap:12px; align-items:center; padding:14px 18px; background:linear-gradient(90deg,#0f1724, #071124);
      position:sticky; top:0; z-index:30; backdrop-filter: blur(6px);
    }
    .nav-link{ color:var(--muted); text-decoration:none; padding:8px 12px; border-radius:10px; transition:all .18s ease; font-weight:600; }
    .nav-link:hover{ background:var(--glass); transform:translateY(-2px); color:white; box-shadow:0 6px 20px rgba(0,0,0,0.4) }

    .page {
      min-height: calc(100vh - 64px);
      padding:28px;
      animation:fadeIn .45s ease;
    }

    .hero {
      max-width:1120px; margin:0 auto; background:linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.45));
      border-radius:16px; padding:28px; backdrop-filter: blur(4px);
      box-shadow: 0 10px 30px rgba(2,6,23,0.6);
    }

    .btn {
      display:inline-block; background:var(--accent); color:#100; padding:8px 14px; border-radius:8px; font-weight:700; text-decoration:none;
      transition: transform .16s ease, box-shadow .16s ease;
      cursor:pointer;
    }
    .btn:hover{ transform:translateY(-4px); box-shadow: 0 12px 30px rgba(255,138,0,0.16); }

    .grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
    .card {
      background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.03));
      border-radius: var(--radius); overflow:hidden; transition: transform .22s ease, box-shadow .22s ease;
      box-shadow: 0 8px 24px rgba(2,6,23,0.6);
    }
    .card:hover{ transform:translateY(-8px); box-shadow: 0 20px 60px rgba(2,6,23,0.7) }
    .card img{ width:100%; height:180px; object-fit:cover; display:block; }
    .card-body{ padding:var(--card-pad); color:var(--muted); }
    .h1{ font-size:34px; margin:8px 0 12px; color:white; font-weight:800; }
    .muted{ color:rgba(255,255,255,0.75); }

    .pill { background:rgba(0,0,0,0.45); padding:6px 10px; border-radius:8px; display:inline-block; font-weight:700; color:var(--muted); }

    .fade-in-up { animation:fadeUp .5s cubic-bezier(.2,.9,.3,1); }

    .glass-panel { background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02)); border-radius:12px; padding:12px; }

    form input, form select, form textarea {
      width:100%; padding:10px 12px; margin:8px 0 12px; border-radius:10px; border:1px solid rgba(255,255,255,0.06); background:rgba(0,0,0,0.35); color:var(--muted);
    }
    form label{ font-weight:700; font-size:13px; color:var(--muted); }

    .small { font-size:13px; color:rgba(255,255,255,0.8) }

    @keyframes fadeIn { from{opacity:0} to{opacity:1} }
    @keyframes fadeUp { from{opacity:0; transform:translateY(8px)} to{opacity:1; transform:translateY(0)} }

    /* responsive */
    @media(max-width:1000px){ .grid-3{ grid-template-columns:repeat(2,1fr) } }
    @media(max-width:680px){ .grid-3{ grid-template-columns:1fr } .hero{ padding:18px } .h1{ font-size:26px } }
  `}</style>
);


export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const GlobalStyles = () => (
    <style>{`
      :root{
        --accent:#ff8a00;
        --muted: rgba(255,255,255,0.85);
        --glass: rgba(255,255,255,0.08);
        --glass-2: rgba(0,0,0,0.4);
        --radius:14px;
        --card-pad:14px;
      }
      *{box-sizing:border-box}
      body{ margin:0; font-family:Inter,system-ui,Arial; background:#111; color:var(--muted); -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; }
  
      .navbar{
        display:flex; gap:12px; align-items:center; padding:14px 18px; background:linear-gradient(90deg,#0f1724, #071124);
        position:sticky; top:0; z-index:30; backdrop-filter: blur(6px); flex-wrap:wrap;
      }
      .nav-link{ color:var(--muted); text-decoration:none; padding:8px 12px; border-radius:10px; transition:all .18s ease; font-weight:600; }
      .nav-link:hover{ background:var(--glass); transform:translateY(-2px); color:white; box-shadow:0 6px 20px rgba(0,0,0,0.4) }
  
      .page {
        min-height: calc(100vh - 64px);
        padding:20px;
        animation:fadeIn .45s ease;
      }
  
      .hero {
        max-width:1000px; margin:0 auto; background:linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.45));
        border-radius:16px; padding:28px; backdrop-filter: blur(6px);
        box-shadow: 0 10px 30px rgba(2,6,23,0.6);
        transition: all .3s ease;
      }
  
      .btn {
        display:inline-block; background:var(--accent); color:#100; padding:10px 16px; border-radius:12px; font-weight:700; text-decoration:none;
        transition: transform .16s ease, box-shadow .16s ease;
        cursor:pointer;
        font-size:16px;
      }
      .btn:hover{ transform:translateY(-4px); box-shadow: 0 12px 30px rgba(255,138,0,0.16); }
  
      .grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
      .card {
        background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02));
        border-radius: var(--radius); overflow:hidden; transition: transform .22s ease, box-shadow .22s ease;
        box-shadow: 0 8px 24px rgba(2,6,23,0.6);
      }
      .card:hover{ transform:translateY(-8px); box-shadow: 0 20px 60px rgba(2,6,23,0.7) }
      .card img{ width:100%; height:180px; object-fit:cover; display:block; }
      .card-body{ padding:var(--card-pad); color:var(--muted); }
      .h1{ font-size:34px; margin:8px 0 12px; color:white; font-weight:800; }
      .muted{ color:rgba(255,255,255,0.75); }
  
      .pill { background:rgba(0,0,0,0.45); padding:6px 10px; border-radius:8px; display:inline-block; font-weight:700; color:var(--muted); }
  
      .fade-in-up { animation:fadeUp .5s cubic-bezier(.2,.9,.3,1); }
  
      .glass-panel { background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02)); border-radius:12px; padding:16px; transition: all .3s ease; }
  
      form input, form select, form textarea {
        width:100%; padding:12px 14px; margin:8px 0 14px; border-radius:12px; border:1px solid rgba(255,255,255,0.06); background:rgba(0,0,0,0.35); color:var(--muted);
        font-size:16px;
      }
      form label{ font-weight:700; font-size:14px; color:var(--muted); }
  
      .small { font-size:14px; color:rgba(255,255,255,0.8) }
  
      @keyframes fadeIn { from{opacity:0} to{opacity:1} }
      @keyframes fadeUp { from{opacity:0; transform:translateY(12px)} to{opacity:1; transform:translateY(0)} }
  
      /* responsive */
      @media(max-width:1000px){
        .grid-3{ grid-template-columns:repeat(2,1fr) }
        .hero{ padding:22px }
        .h1{ font-size:28px }
      }
      @media(max-width:680px){
        .grid-3{ grid-template-columns:1fr }
        .hero{ padding:18px }
        .h1{ font-size:24px }
        .navbar{ flex-direction:column; align-items:flex-start; gap:6px; padding:12px 14px; }
        .btn{ width:100%; text-align:center; }
        form input, form select, form textarea { font-size:15px; }
        form label{ font-size:13px; }
      }
      @media(max-width:400px){
        .h1{ font-size:22px }
        .hero{ padding:14px }
        .card img{ height:160px; }
      }
    `}</style>
  );
  

  useEffect(() => {
    localStorage.setItem("theme", theme);

    document.body.style.transition = "all 0.3s ease";
    document.body.style.backgroundColor = theme === "dark" ? "#111" : "#fff";
    document.body.style.color = theme === "dark" ? "#fff" : "#111";

    const buttons = document.querySelectorAll(".btn");
    buttons.forEach(btn => {
      btn.style.transition = "all 0.3s ease";
      btn.style.background = theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)";
      btn.style.color = theme === "dark" ? "#fff" : "#111";
    });

    const cards = document.querySelectorAll(".card, .glass-panel");
    cards.forEach(card => {
      card.style.transition = "all 0.3s ease";
      card.style.background = theme === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.05)";
      card.style.color = theme === "dark" ? "#fff" : "#111";
    });
  }, [theme]);

  return (
    <Router>
      <GlobalStyles />
      <nav className="navbar">
        <Link to="/" className="nav-link">Главная</Link>
        <Link to="/venues" className="nav-link">Залы</Link>
        <Link to="/reviews" className="nav-link">Отзывы</Link>
        <Link to="/profile" className="nav-link">Профиль</Link>
        <Link to="/admin" className="nav-link">Админ</Link>
        <Link to="/chat" className="nav-link">🤖 Gemini Chat</Link>
        <Link to="/login" style={{ margin: "10px", color: "orange" }}>Вход</Link>
        <Link to="/register" style={{ margin: "10px", color: "orange" }}>Регистрация</Link>

        <div style={{ marginLeft: "auto" }}>
          <button className="btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "🌞 Светлая" : "🌙 Тёмная"}
          </button>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/venues" element={<Venues />} />
        <Route path="/venues/:id" element={<VenueDetails />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat" element={<GeminiChat />} />
      </Routes>
    </Router>
  );
}
