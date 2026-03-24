import "./informatica.css";
import Libras from "../../assets/image/libras.png"

export default function FiltroInformatica(){
     const materias = [
    { nome: "Desenvolvimento de software", icon: "" },
    { nome: "Administração de redes", icon: "" },
    { nome: "Banco de dados", icon: "" },
    { nome: "Cloud Computing", icon: "" },
    { nome: "IOT", icon: "" },
    { nome: "Blockchain", icon: "" }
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
          Informática 🖥️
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