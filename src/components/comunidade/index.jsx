import React from "react";
import "./comunidade.css";
import ComunidadeImg from "../../assets/image/comunidade.png";

export function Comunidade() {
  return (
    <div className="comunidade-container">

      {/* HEADER */}
      <header className="comunidade-header">
        <div className="header-left">
          <span className="menu">☰ Online study group</span>
          <span className="title"></span>
        </div>

        <div className="header-center">
          <span className="home-icon">🏠 Home</span>
          <input type="text" placeholder="Pesquisar" />
        </div>

        <div className="header-right">
          <span className="profile">👤</span>
        </div>
      </header>

      {/* CONTEÚDO */}
      <main className="comunidade-main">
        <img
          src={ComunidadeImg}
          alt="Comunidade"
          className="comunidade-img"
        />

        <h1>Comunidade</h1>

        <div className="grupo-box">
          Grupo <strong>OSG</strong>
        </div>

        <div className="duvida-box">
          <input
            type="text"
            placeholder="Envie sua Dúvida"
          />
          <button>➤</button>
        </div>
      </main>

    </div>
  );
}
