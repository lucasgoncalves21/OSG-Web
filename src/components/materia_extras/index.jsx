import "./extras.css";
import Libras from "../../assets/image/libras.png"
import { useNavigate } from "react-router-dom";

export default function Extras() {
  const navigate = useNavigate()
   const subjects = [
    { name: "Enem", icon: "" },
    { name: "Vunesp", icon: "" },
    { name: "Fuvest", icon: "" },
    { name: "Unicamp", icon: "" },
  ];

  return (
    <div className="exatas-container">

      {/* NAVBAR */}
      <div className="navbar">

        <div className="menu" onClick={() => navigate("/Sidebar")}>☰ 
        <span>Online study group</span>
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

        <button className="arrow left" onClick={() => navigate("/MateriaHumanas")}>←</button>

        <div className="banner-title">
          🎓 Extras
        </div>

        <button className="arrow right" onClick={() => navigate("/MateriasExatas")}>→</button>

      </div>

      {/* LISTA DE MATÉRIAS */}
      <div className="materias">

        {subjects.map((m, index) => (
          <div className="materia-card" key={index}>
            <div className="icon">{m.icon}</div>
            <span>{m.name}</span>
          </div>
        ))}

      </div>

      <div className="hand">
        <img src={Libras} alt=""></img>
      </div>

    </div>
  );
}