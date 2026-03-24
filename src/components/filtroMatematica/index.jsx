import "./matematica.css";
import Libras from "../../assets/image/libras.png"

export default function FiltroMatematica(){
     const materias = [
    { nome: "Aritmética", icon: "" },
    { nome: "Cálculo", icon: "" },
    { nome: "Algébra", icon: "" },
    { nome: "Geometria", icon: "" },
    { nome: "Trigonometria", icon: "" },
    { nome: "Estatística e Probabilidade", icon: "" }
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
          Matemática 🧠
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