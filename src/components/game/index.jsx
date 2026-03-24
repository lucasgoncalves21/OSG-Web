import React from "react";
import "./game.css";
import { useNavigate } from "react-router-dom";

export function Game() {
  const navigate = useNavigate();
  return (
    <div className="modo-container">

      {/* HEADER */}
      <header className="modo-header">
        <span className="voltar">← Voltar</span>
        <h1>Escolha o Modo que deseja jogar</h1>
      </header>

      {/* OPÇÕES */}
      <div className="modo-opcoes">

        <button className="modo-card">
          <span className="icon"></span>
          <span onClick={() => navigate("/Treino")}>💡 Quiz diário</span>
        </button>

        <button className="modo-card destaque">
          <span className="icon"></span>
          <span onClick={() => navigate("/EscolhaTema")}>⚔️ Duelo Aleatório</span>
        </button>

        <button className="modo-card">
          <span className="icon"></span>
          <span onClick={() => navigate("/ConviteDuelo")}>👥 Duelo com Amigos</span>
        </button>

        <button className="modo-card">
          <span className="icon"></span>
          <span onClick={() => navigate("/Treino")}>📋 Treino</span>
        </button>

      </div>

    </div>
  );
}