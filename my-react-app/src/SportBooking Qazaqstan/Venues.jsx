import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const venues = [
  { id: 1, name: "Astana Arena", type: "Футбол алаңы", location: "Астана, Даңғыл 7", image: "https://fcastana.kz/img/stadion_g5.jpg", description: "30 000 орындық футбол стадион.", capacity: 30000, price: 5000 },
  { id: 2, name: "Almaty Sport Hall", type: "Спортзал", location: "Алматы, Қабанбай батыр 12", image: "https://ru.avkgroup.at/shared/files/201912/1_6336.jpg", description: "Күш жаттығулары мен фитнеске арналған.", capacity: 500, price: 2500 },
  { id: 3, name: "Shymkent Pool", type: "Бассейн", location: "Шымкент, Базар 3", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/41/af/7e/rixos-khadisha-shymkent.jpg?w=700&h=-1&s=1", description: "50 метрлік жабық бассейн.", capacity: 200, price: 1500 },
  { id: 4, name: "Barys Arena", type: "Хоккей аренасы", location: "Астана, Мәңгілік Ел 5", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/1f/0e/f4/caption.jpg?w=1200&h=1200&s=1", description: "Мұз айдыны, 12 000 орындық.", capacity: 12000, price: 7000 },
  { id: 5, name: "Almaty Swimming Complex", type: "Бассейн", location: "Алматы, Тәуелсіздік 8", image: "https://s.zagranitsa.com/images/articles/1634/870x486/f8e0b4c6d277aa6fff4feaab613fc32b.jpg?1443430502", description: "Олимпиадалық стандарт.", capacity: 250, price: 2000 },
  { id: 6, name: "Aktobe Stadium", type: "Футбол алаңы", location: "Актөбе, Спорт 10", image: "https://upload.wikimedia.org/wikipedia/commons/7/72/Aktobe_Central_Stadium_%2802%29.jpg", description: "20 000 орындық футбол аренасы.", capacity: 20000, price: 4500 },
  { id: 7, name: "Karaganda Fight Club", type: "Спортзал", location: "Қарағанды, Жангелдин 7", image: "https://fighttech.ru/upload/iblock/727/2e34yuco93vmgpb30h7sf4vpo55jwwjs.jpg", description: "Бокс пен күреске арналған.", capacity: 150, price: 1800 },
  { id: 8, name: "Taraz Tennis Center", type: "Теннис корты", location: "Тараз, Байсакал 3", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvk7ANSLKiDv5Y_ltqQCiP1RmSZHdQ0WZtcw&s", description: "Көп функциялы теннис кешені.", capacity: 100, price: 1200 },
  { id: 9, name: "Kokshetau Ice Palace", type: "Мұз аренасы", location: "Көкшетау, Степной 2", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYAEaVueExRRf-GmildnLiwCzX0inAzP_D7Q&s", description: "Фигурное катание и хоккей.", capacity: 1500, price: 3000 },
  { id: 10, name: "Pavlodar Fitness Hub", type: "Фитнес орталығы", location: "Павлодар, Мира 15", image: "https://leone.kz/wp-content/uploads/2023/05/IMG_5899-min.jpg", description: "Заманауи тренажер залдары.", capacity: 200, price: 2200 },
  { id: 11, name: "Oral Martial Arts Hall", type: "Спортзал", location: "Орал, Достық 6", image: "https://www.vub.be/sites/default/files/styles/original/public/2025-09/2025_judozaal_cemas_foto.jpg?itok=HY-nFtoo", description: "Жекпе-жек спорттарына арналған.", capacity: 120, price: 1700 },
  { id: 12, name: "Turkistan Aquapark Pool", type: "Бассейн", location: "Түркістан, Нұр 9", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkabk76WUu7TtuLlw-wmtNs_utP3s7VAr6Bw&s", description: "Аквапарк және жүзу бассейні.", capacity: 300, price: 2000 },
  { id: 13, name: "Semey Sports Palace", type: "Спорт кешені", location: "Семей, Көтеріліс 11", image: "https://almaty.metallprofil.kz/upload/resize_cache/iblock/5d6/580_460_2/606d0702ca0d174e9dad755ec535930b.jpg", description: "Бірнеше спорт түрлеріне арналған.", capacity: 400, price: 2500 }
];
export default function Venues() {
  const navigate = useNavigate();
  const [bookingVenue, setBookingVenue] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", payment: "card" });
  const [search, setSearch] = useState("");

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
      venueId: bookingVenue.id,
      venueName: bookingVenue.name,
      userEmail: currentUser.email,
    });
    localStorage.setItem("bookings", JSON.stringify(allBookings));

    alert("✅ Оплата успешна! Бронь сохранена.");
    setBookingVenue(null);
    setForm({ name: "", phone: "", date: "", time: "", payment: "card" });
    navigate("/profile");
  };

  const filteredVenues = venues.filter(v => v.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page">
      <div className="hero">
        <h1 className="h1">Барлық спорт орындары</h1>

        <input 
          type="text" 
          placeholder="Поиск..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          style={{ margin:"15px 0", padding:"8px", width:"300px", borderRadius:"8px", border:"1px solid #ccc" }}
        />

        <div className="grid-3">
          {filteredVenues.map((v) => (
            <div className="card" key={v.id}>
              <img src={v.image} alt={v.name} />
              <div className="card-body">
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <h3 style={{ margin:0, color:"white" }}>{v.name}</h3>
                  <div className="pill">{v.type}</div>
                </div>
                <p className="small">{v.location}</p>
                <p>{v.description}</p>
                <p>Вместимость: {v.capacity} чел.</p>
                <p>Цена: {v.price}₸</p>
                <div style={{ display:"flex", gap:10, marginTop:12 }}>
                  <Link className="btn" to={`/venues/${v.id}`}>Толығырақ</Link>
                  <button className="btn" onClick={() => setBookingVenue(v)}>Бронь</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {bookingVenue && (
          <div style={{
            position: "fixed",
            top:0, left:0, width:"100%", height:"100%",
            background:"rgba(0,0,0,0.7)",
            display:"flex", justifyContent:"center", alignItems:"center", zIndex:999
          }}>
            <div style={{
              background:"#1e1e1e", padding:"30px", borderRadius:"15px",
              width:"400px", display:"flex", flexDirection:"column", gap:"12px"
            }}>
              <h3 style={{ textAlign:"center" }}>Бронь: {bookingVenue.name}</h3>
              <p style={{ textAlign:"center", fontWeight:"bold" }}>Цена: {bookingVenue.price}₸</p>

              <label>Имя</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} />

              <label>Телефон</label>
              <input type="text" name="phone" value={form.phone} onChange={handleChange} />

              <label>Дата</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} />

              <label>Время</label>
              <input type="time" name="time" value={form.time} onChange={handleChange} />

              <label>Способ оплаты</label>
              <select name="payment" value={form.payment} onChange={handleChange}>
                <option value="card">Карта (Visa/MasterCard)</option>
                <option value="phone">По номеру телефона (Kaspi/Halyk)</option>
              </select>

              {form.payment === "card" && (
                <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
                  <input type="text" placeholder="Номер карты" />
                  <input type="text" placeholder="Срок действия (ММ/ГГ)" />
                  <input type="text" placeholder="CVV" />
                </div>
              )}

              {form.payment === "phone" && (
                <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
                  <select>
                    <option>Kaspi</option>
                    <option>Halyk</option>
                  </select>
                  <input type="text" placeholder="Номер телефона" />
                </div>
              )}

              <div style={{ display:"flex", justifyContent:"center", gap:"10px", marginTop:"12px" }}>
                <button className="btn" onClick={handleBooking}>✅ Оплатить и забронировать</button>
                <button className="btn" style={{ background:"crimson", color:"white" }} onClick={() => setBookingVenue(null)}>❌ Отмена</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
