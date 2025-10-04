import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Reviews() {
  const [list, setList] = useState([]);
  const [user, setUser] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  useEffect(() => {
    const prof = localStorage.getItem("sb_profile");
    if (prof) {
      try { setUser(JSON.parse(prof).name || "") } catch {}
    }
    fetchReviews();
  }, []);

  // Загрузка отзывов с API
  const fetchReviews = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/comments?_limit=10");
      const data = res.data.map(r => ({
        id: r.id,
        user: r.name,
        text: r.body,
        rating: Math.floor(Math.random() * 5) + 1 // рандомная оценка
      }));
      setList(data);
    } catch (err) {
      console.error(err);
      alert("Ошибка при загрузке отзывов");
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!user || !text) return alert("Аты және пікір керек");

    const newReview = { user, text, rating };

    try {
      // POST запрос на API (JSONPlaceholder просто вернёт объект обратно)
      const res = await axios.post("https://jsonplaceholder.typicode.com/comments", newReview);
      setList([res.data, ...list]);
      setText("");
      setRating(5);
      alert("✅ Отзыв отправлен!");
    } catch (err) {
      console.error(err);
      alert("Ошибка при отправке отзыва");
    }
  };

  return (
    <div className="page" style={{ backgroundImage:"linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.55)), url('https://picsum.photos/1600/900?random=50')", backgroundSize:"cover" }}>
      <div className="hero">
        <h1 className="h1">Пікірлер</h1>
        <div style={{ display:"flex", gap:20, alignItems:"flex-start", flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 420px" }} className="glass-panel">
            <form onSubmit={submit}>
              <label>Атыңыз</label>
              <input value={user} onChange={(e)=>setUser(e.target.value)} placeholder="Аты" />
              <label>Пікір</label>
              <textarea rows={4} value={text} onChange={(e)=>setText(e.target.value)} placeholder="Не ұнады немесе ұнамады?" />
              <label>Бағалау (1-5)</label>
              <select value={rating} onChange={(e)=>setRating(Number(e.target.value))}>
                <option>5</option><option>4</option><option>3</option><option>2</option><option>1</option>
              </select>
              <div style={{ marginTop:10 }}>
                <button className="btn" type="submit">Жіберу</button>
              </div>
            </form>
          </div>

          <div style={{ flex:"2 1 520px" }}>
            {list.length === 0 && <div className="card card-body">Пікірлер жоқ — бірінші болыңыз!</div>}
            {list.map(r => (
              <div key={r.id} className="card" style={{ marginBottom:12 }}>
                <div style={{ display:"flex", gap:12, alignItems:"center", padding:12 }}>
                  <div style={{ width:54, height:54, borderRadius:12, background:"linear-gradient(90deg,#222,#333)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800 }}>{(r.user||"U").slice(0,2).toUpperCase()}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline" }}>
                      <strong>{r.user}</strong>
                      <span className="small">Оценка: {r.rating}/5</span>
                    </div>
                    <p style={{ marginTop:8 }}>{r.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
  