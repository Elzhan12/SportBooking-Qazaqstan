import React from "react";
import { useParams, Link } from "react-router-dom";

const all = {
  1: { name: "Astana Arena", type: "Футбол алаңы", location: "Астана", capacity: "30 000", image: "https://fcastana.kz/img/stadion_g5.jpg", description: "Қазақстандағы ең ірі футбол аренасы." },
  2: { name: "Almaty Sport Hall", type: "Спортзал", location: "Алматы", capacity: "—", image: "https://ru.avkgroup.at/shared/files/201912/1_6336.jpg", description: "Күш жаттығулары мен фитнеске арналған спортзал." },
  3: { name: "Shymkent Pool", type: "Бассейн", location: "Шымкент", capacity: "50м", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/41/af/7e/rixos-khadisha-shymkent.jpg?w=700&h=-1&s=1", description: "50 метрлік жабық бассейн, жаттықтырулар мен жарыстарға жарамды." },
  4: { name: "Barys Arena", type: "Хоккей аренасы", location: "Астана", capacity: "12 000", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/1f/0e/f4/caption.jpg?w=1200&h=1200&s=1", description: "Мұз айдыны хоккей мен шорт-трекке." },
  5: { name: "Almaty Swimming Complex", type: "Бассейн", location: "Алматы", capacity: "Олимпиадалық", image: "https://s.zagranitsa.com/images/articles/1634/870x486/f8e0b4c6d277aa6fff4feaab613fc32b.jpg?1443430502", description: "Бәсекелік жүзуге жарамды кешен." },
  6: { name: "Aktobe Stadium", type: "Футбол алаңы", location: "Актөбе", capacity: "20 000", image: "https://upload.wikimedia.org/wikipedia/commons/7/72/Aktobe_Central_Stadium_%2802%29.jpg", description: "Футбол матчтарына арналған ашық стадион." },
  7: { name: "Karaganda Fight Club", type: "Спортзал", location: "Қарағанды", capacity: "—", image: "https://fighttech.ru/upload/iblock/727/2e34yuco93vmgpb30h7sf4vpo55jwwjs.jpg", description: "Күрес пен бокске арналған зал." },
  8: { name: "Taraz Tennis Center", type: "Теннис корты", location: "Тараз", capacity: "—", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvk7ANSLKiDv5Y_ltqQCiP1RmSZHdQ0WZtcw&s", description: "Корттар мен оқу сабақтары." },
  9: { name: "Kokshetau Ice Palace", type: "Мұз аренасы", location: "Көкшетау", capacity: "—", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYAEaVueExRRf-GmildnLiwCzX0inAzP_D7Q&s", description: "Фигурное катание, хоккей." },
  10:{ name: "Pavlodar Fitness Hub", type: "Фитнес орталығы", location: "Павлодар", capacity: "—", image: "https://leone.kz/wp-content/uploads/2023/05/IMG_5899-min.jpg", description: "Заманауи тренажерлық кешен." },
  11:{ name: "Oral Martial Arts Hall", type: "Спортзал", location: "Орал", capacity: "—", image: "https://www.vub.be/sites/default/files/styles/original/public/2025-09/2025_judozaal_cemas_foto.jpg?itok=HY-nFtoo", description: "Жекпе-жек түрлеріне арналған." },
  12:{ name: "Turkistan Aquapark Pool", type: "Бассейн", location: "Түркістан", capacity: "Аква", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkabk76WUu7TtuLlw-wmtNs_utP3s7VAr6Bw&s", description: "Аквапарктік іс-шаралар мен жүзу." },
  13:{ name: "Semey Sports Palace", type: "Спорт кешені", location: "Семей", capacity: "—", image: "https://almaty.metallprofil.kz/upload/resize_cache/iblock/5d6/580_460_2/606d0702ca0d174e9dad755ec535930b.jpg", description: "Көп функциялы спорт кешені." }
};

export default function VenueDetails() {
  const { id } = useParams();
  const venue = all[id];

  if (!venue) return <div className="page"><div className="hero">Стадион табылмады</div></div>;

  return (
    <div
      className="page"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.45), rgba(0,0,0,0.65)), url('${venue.image}')`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="hero">
        <h1 className="h1">{venue.name}</h1>
        <div style={{ display:"flex", gap:20, alignItems:"flex-start", flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 420px", minWidth:300 }} className="glass-panel">
            <p style={{ marginTop:6 }}>{venue.description}</p>
            <p className="small">Тип: <strong>{venue.type}</strong></p>
            <p className="small">Локация: <strong>{venue.location}</strong></p>
            <p className="small">КапACITY: <strong>{venue.capacity}</strong></p>

            <div style={{ marginTop:14, display:"flex", gap:12 }}>
              <Link className="btn" to={`/booking/${id}`}>Брондау</Link>
              <Link to="/venues" style={{ alignSelf:"center", color:"var(--muted)", textDecoration:"none", fontWeight:700 }}>← Артқа</Link>
            </div>
          </div>

          <div style={{ flex:"1 1 320px", minWidth:260 }}>
            <div className="card">
              <img src={venue.image} alt={venue.name} />
              <div className="card-body">
                <h3 style={{ margin:0 }}>{venue.name}</h3>
                <p className="small" style={{ marginTop:8 }}>{venue.type} — {venue.location}</p>
                <p style={{ marginTop:8 }}>{venue.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
