import "./sidebar.css";
import Logo from "../../assets/image/logo_OSG.png";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate()
  return (
    <div className="container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="back">← Voltar</div>

        <div className="logo">
          <img src={Logo} alt="Online Study Group" />
        </div>

        <nav className="menu">

          <div className="cards">

          <div className="card exatas" onClick={() => navigate("/MateriasExatas")}>
            Exatas
          </div>

          <div className="card humanas" onClick={() => navigate("/MateriaHumanas")}>
            Humanas
          </div>

          <div className="card extras" onClick={() => navigate("/Extras")}>
            🎓 Extras
          </div>

        </div>

        </nav>

      </aside>

    </div>
  );
}