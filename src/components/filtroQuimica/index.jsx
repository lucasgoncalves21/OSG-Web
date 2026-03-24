import "./quimica.css";
import Libras from "../../assets/image/libras.png"

export default function FiltroQuimica(){
     const materias = [
    { nome: "Química Orgânica", icon: "" },
    { nome: "Química Inorgânica", icon: "" },
    { nome: "Físico-Química", icon: "" },
    { nome: "Química Analítica", icon: "" },
    { nome: "Química Forense", icon: "" },
    { nome: "Química Ambiental", icon: "" }
  ];

  return (
    <div className="exatas-container">

      {/* NAVBAR */}
      <div className="navbar">

        <div className="menu">
          ☰ <span>Online study group</span>
        </div>

        <div className="home">
          🏠 <span>Home</span>
        </div>

        <div className="search">
          <input placeholder="Pesquisar..." />
        </div>

        <div className="profile">👤</div>

      </div>

      {/* BANNER */}
      <div className="banner">
        <div className="banner-title">
          Química ⚛️
        </div>
      </div>

      {/* LISTA DE MATÉRIAS */}
      <div className="materias">

        {materias.map((m, index) => (
          <div className="materia-card" key={index}>
            <div className="icon">{m.icon}</div>
            <span>{m.nome}</span>
          </div>
        ))}

      </div>

      <div className="hand">
        <img src={Libras} alt="libras"></img>
      </div>

    </div>
  );
}