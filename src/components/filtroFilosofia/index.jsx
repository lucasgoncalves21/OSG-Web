import "./filosofia.css";
import Libras from "../../assets/image/libras.png"

export default function FiltroFilosofia(){
     const materias = [
    { nome: "Metafísica", icon: "" },
    { nome: "Epistemologia", icon: "" },
    { nome: "Ética", icon: "" },
    { nome: "Idealismo", icon: "" },
    { nome: "Existencialismo", icon: "" },
    { nome: "Empirismo", icon: "" },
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
          Filosofia 🧠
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