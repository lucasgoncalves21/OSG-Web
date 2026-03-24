import React from "react";
import "./Profile.css";
import AvatarImg from "../../assets/image/avatar.png"
import Cover from "../../assets/image/cover.png"
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate()
  return (
    <div className="container">

    <aside className="sidebar">

      <div className="profile-header">

      <h2 className="name">Poker Ghost</h2>
      <span className="username">@poker_ghost321</span>
      </div>
      <div>

        <div className="diamond"></div>
      </div>

      <div className="points-box">
        <span>Pontos:</span>
        <h2>777.777 ↗ 4%</h2>
        <small className="growth"></small>
      </div>

      <div className="stats">
        <div>
          <strong>5 Materias</strong>
          <span></span>
        </div>

        <div>
          <strong>1,921 Ultimos Pontos</strong>
          <span></span>
        </div>

        <div>
          <strong>12 Amigos</strong>
          <span></span>
        </div>
      </div>

      <div className="achievements">
        <p>Conquistas</p>

        <div className="badges">
          <span>🏅</span>
          <span>💎</span>
          <span>💰</span>
          <span>💎</span>
          <span>🏅</span>
        </div>
      </div>

      <div className="plus-box">
        <strong>Obter Plus?</strong>
        <p>Ganhe o dobro de xp e mais recompensas</p>
      </div>

      <div className="profile-card">

    <div className="actions">
      <button className="action-btn" onClick={() => navigate("/Mensagem")}>
        💬Mensagem
      </button>

      <button className="action-btn" onClick={() => navigate("/Ranking")}>
        🏆Ranking
      </button>

      <button className="action-btn">
        ✏️Editar Perfil
      </button>

      <div className="logout">
        <button onClick={() => navigate("/Login")}>👤 Fazer Logout</button>
      </div>

    </div>
    </div>


    </aside>
    </div>
  );
}