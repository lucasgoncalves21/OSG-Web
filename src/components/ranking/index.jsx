import { useNavigate } from "react-router-dom";
import "./Ranking.css";

export default function Ranking() {
  const navigate = useNavigate()
  const ranking = [
    { materia: "Matemática", pontos: "12.500 PTS", icon: "🧠", top: true },
    { materia: "Sociologia", pontos: "10.500 PTS", icon: "💡" },
    { materia: "Biologia", pontos: "9.300 PTS", icon: "🧬" },
    { materia: "Química Florense", pontos: "7.500 PTS", icon: "🔍" },
    { materia: "Informática", pontos: "6.240 PTS", icon: "💻" },
    { materia: "Algebra", pontos: "5.500 PTS", icon: "📊" },
  ];

  return (
    <div className="ranking-page">

      {/* Navbar */}
      <div className="navbar">
        <div className="menu" onClick={() => navigate("/Sidebar")}>☰ Online study group</div>
        <div className="logo"></div>

        <div className="nav-center" onClick={() => navigate("/Home")}>
          <span>🏠Home</span>
          <input placeholder="Search..." />
        </div>

        <div className="profile" onClick={() => navigate("/Profile")}>👤</div>
      </div>

      {/* Title */}
      <h2 className="ranking-title">Ranking de Matérias</h2>

      {/* Ranking list */}
      <div className="ranking-list">
        {ranking.map((item, index) => (
          <div className="ranking-item" key={index}>

            {item.top && <div className="crown">👑</div>}

            <div className="icon-box">{item.icon}</div>

            <div className="ranking-bar">
              <div className="text">
                <span className="materia" onClick={() => navigate("/RankingUser")}>{item.materia}</span>
                <span className="pts">{item.pontos}</span>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}