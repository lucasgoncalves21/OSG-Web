import "./humanas.css";
import Libras from "../../assets/image/libras.png"
import { useNavigate } from "react-router-dom";

export default function MateriaHumanas() {
  const navigate = useNavigate()
    const subjects = [
    { name: "História 📚", icon: "" },
    { name: "Filosofia 🧠", icon: "" },
    { name: "Sociologia 📊", icon: "" },
    { name: "Antropologia ⚓", icon: "" },
  ];

  return (
    <div className="exatas-container">

      {/* NAVBAR */}
      <div className="navbar">

        <div className="menu" onClick={() => navigate("/Sidebar")}>
          ☰ <span>Online study group</span>
        </div>

        <div className="home" onClick={() => navigate("/Home")}>
          🏠 <span>Home</span>
        </div>

        <div className="search">
          <input placeholder="Pesquisar..." />
        </div>

        <div className="profile" onClick={() => navigate("/Profile")}>👤</div>

      </div>

      {/* BANNER */}
      <div className="banner">

        <button className="arrow left" onClick={() => navigate("/MateriasExatas")}>←</button>

        <div className="banner-title">
          Humanas
        </div>

        <button className="arrow right" onClick={() => navigate("/Extras")}>→</button>

      </div>

      {/* LISTA DE MATÉRIAS */}
      <div className="materias">

        {subjects.map((m, index) => (
          <div className="materia-card" key={index}>
            <div className="icon">{m.icon}</div>
            <span onClick={() => navigate("/FiltroHistoria")}>{m.name}</span>
          </div>
        ))}

      </div>

      <div className="hand">
        <img src={Libras} alt=""></img>
      </div>

    </div>
  );
}