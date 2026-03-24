import React from "react";
import ReactDOM from "react-dom/client";
import "./treino.css";
import Logo from "../../assets/image/logo_OSG.png";

export function Treino() {
  return (
    <div className="app">
      {/* Top Bar */}
      <header className="topbar">
        <div className="left">
          <span className="menu">☰ Online study group</span>
          <span className="title"></span>
        </div>

        <div className="right">
          <span className="home">🏠</span>
          <input type="text" className="search" placeholder="Pesquisar" />
          <span className="profile">👤</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="content">
        <div className="back">← Voltar</div>

        <div className="question-card">
          <h2>⚔️ Responda!</h2>
          <p>Liste 3 momentos importantes da era do renascimento</p>
        </div>

      </main>

        <div className="answer-area">
          <div className="life">
            <span className="life-count">5 pontos de vida restantes</span>
          </div>

          <div className="life-bar">
            <span className="life-on" />
            <span className="life-on" />
            <span className="life-on" />
            <span className="life-on" />
            <span className="life-on" />
            <span />
            <span />
            <span />
          </div>

          <div className="input-area">
            <button className="plus">＋</button>
            <input type="text" placeholder="Digite aqui!" />
            <button className="send">➤</button>
          </div>
        </div>
    </div>
  );
}
